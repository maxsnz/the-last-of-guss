import {
  CreateRoundSchema,
  GetRoundSchema,
  GetRoundListSchema,
} from "@/schemas/round.schema";
import { AppFastifyInstance } from "@/types/fastify";

export default async function roundsRoutes(fastify: AppFastifyInstance) {
  fastify.get(
    "",
    {
      schema: GetRoundListSchema,
    },
    async () => {
      const rounds = await fastify.prisma.round.findMany({
        orderBy: { startAt: "desc" },
        select: {
          id: true,
          startAt: true,
          endAt: true,
        },
      });

      return rounds.map(
        (round: { id: string; startAt: Date; endAt: Date }) => ({
          id: round.id,
          startAt: round.startAt.toISOString(),
          endAt: round.endAt.toISOString(),
          status: fastify.roundService.getStatus(round),
        })
      );
    }
  );

  fastify.post(
    "",
    {
      preHandler: [fastify.authenticate],
      schema: CreateRoundSchema,
    },
    async (req, reply) => {
      const userId = req.user.userId;

      const user = await fastify.prisma.user.findUnique({
        where: { id: userId },
      });
      if (user?.role !== "admin") {
        return reply.status(403).send({ error: "Forbidden" });
      }

      try {
        const round = await fastify.roundService.createRound();

        return {
          id: round.id,
          startAt: round.startAt.toISOString(),
          endAt: round.endAt.toISOString(),
        };
      } catch (err) {
        const error = err instanceof Error ? err.message : "Unknown error";
        return reply.status(400).send({ error });
      }
    }
  );

  fastify.get(
    "/:id",
    {
      preHandler: [fastify.authenticate],
      schema: GetRoundSchema,
    },
    async (req, reply) => {
      const { id } = req.params;
      const userId = req.user.userId;

      try {
        const data = await fastify.roundService.getRoundWithStatus(id, userId);
        return data;
      } catch (err) {
        const error = err instanceof Error ? err.message : "Unknown error";
        return reply.status(404).send({ error });
      }
    }
  );
}

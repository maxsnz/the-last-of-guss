import { TapService } from "@/services/tap.service";
import { AppFastifyInstance } from "@/types/fastify";
import { TapSchema } from "@/schemas/tap.schema";

export default async function tapRoutes(fastify: AppFastifyInstance) {
  const tapService = new TapService(fastify);

  fastify.post(
    "/:id/tap",
    {
      preHandler: [fastify.authenticate],
      schema: TapSchema,
    },

    async (req, reply) => {
      const { id: roundId } = req.params;
      const userId = req.user.userId;

      try {
        const result = await tapService.tap(roundId, userId);
        return result;
      } catch (err) {
        const error = err instanceof Error ? err.message : "Unknown error";
        return reply.status(400).send({ error });
      }
    }
  );
}

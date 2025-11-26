import { AppFastifyInstance } from "@/types/fastify";

export class TapService {
  constructor(private fastify: AppFastifyInstance) {}

  async tap(roundId: string, userId: string) {
    const prisma = this.fastify.prisma;

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) throw new Error("User not found");

    if (user.role === "nikita") {
      return { tapCount: 0, score: 0 };
    }

    const result = await prisma.$transaction(async (tx) => {
      const roundRows = await tx.$queryRaw<
        { id: string; startAt: Date; endAt: Date }[]
      >`
        SELECT "id", "startAt", "endAt"
        FROM "Round"
        WHERE "id" = ${roundId}
        FOR SHARE
      `;

      const round = roundRows[0];
      if (!round) throw new Error("Round not found");

      const now = new Date();
      if (now < round.startAt) throw new Error("Round is in cooldown");
      if (now >= round.endAt) throw new Error("Round is finished");

      let scoreRow =
        (
          await tx.$queryRaw<{ tapCount: number; score: number }[]>`
        SELECT "tapCount", "score"
        FROM "UserRoundScore"
        WHERE "userId" = ${userId} AND "roundId" = ${roundId}
        FOR UPDATE
      `
        )[0] ?? null;

      if (!scoreRow) {
        await tx.userRoundScore.create({
          data: { userId, roundId, tapCount: 0, score: 0 },
        });

        scoreRow =
          (
            await tx.$queryRaw<{ tapCount: number; score: number }[]>`
          SELECT "tapCount", "score"
          FROM "UserRoundScore"
          WHERE "userId" = ${userId} AND "roundId" = ${roundId}
          FOR UPDATE
        `
          )[0] ?? null;

        if (!scoreRow) throw new Error("Failed to create score record");
      }

      const nextTap = scoreRow.tapCount + 1;
      const gained = nextTap % 11 === 0 ? 10 : 1;

      const updated = await tx.userRoundScore.update({
        where: { userId_roundId: { userId, roundId } },
        data: {
          tapCount: nextTap,
          score: scoreRow.score + gained,
        },
      });

      return updated;
    });

    return {
      tapCount: result.tapCount,
      score: result.score,
    };
  }
}

import {
  RoundStatus,
  RoundBase,
  FinishedRoundResponse,
  CooldownRoundResponse,
  ActiveRoundResponse,
} from "@/schemas/round.schema";
import { AppFastifyInstance } from "@/types/fastify";
import config from "@/config/env";

export class RoundService {
  constructor(private fastify: AppFastifyInstance) {}

  async createRound() {
    const startAt = new Date(
      new Date().getTime() + 1000 * config.COOLDOWN_DURATION
    );
    const endAt = new Date(
      new Date().getTime() +
        1000 * config.COOLDOWN_DURATION +
        1000 * config.ROUND_DURATION
    );
    if (endAt <= startAt) {
      throw new Error("endAt must be greater than startAt");
    }

    const round = await this.fastify.prisma.round.create({
      data: { startAt, endAt },
    });

    this.fastify.roundScheduler.schedule(round.id, endAt);

    return round;
  }

  getStatus(round: Pick<RoundBase, "startAt" | "endAt">): RoundStatus {
    const now = new Date();
    if (now < round.startAt) return "cooldown";
    if (now >= round.endAt) return "finished";
    return "active";
  }

  async getRoundWithStatus(
    roundId: string,
    userId: string
  ): Promise<
    FinishedRoundResponse | ActiveRoundResponse | CooldownRoundResponse
  > {
    const round = await this.findRound(roundId);
    const status = this.getStatus(round);
    const serverNow = new Date().toISOString();

    if (status === "finished") {
      if (round.totalScore === null) {
        // finish round if ended and not finished
        await this.finishRound(round.id);
      }
      const roundWithScores = await this.findRoundWithScores(roundId);
      const myScore = await this.getScore(roundId, userId);
      const winner = roundWithScores.scores[0];

      const result: FinishedRoundResponse = {
        status: "finished",
        winnerName: winner?.user.username ?? "",
        winnerScore: winner?.score ?? 0,
        myScore,
        serverNow,
        id: roundWithScores.id,
        startAt: roundWithScores.startAt.toISOString(),
        endAt: roundWithScores.endAt.toISOString(),
        totalScore: roundWithScores.totalScore,
      };
      return result;
    } else {
      const result: ActiveRoundResponse | CooldownRoundResponse = {
        status: status,
        id: round.id,
        startAt: round.startAt.toISOString(),
        endAt: round.endAt.toISOString(),
        serverNow,
      };
      return result;
    }
  }

  private async findRound(roundId: string) {
    const round = await this.fastify.prisma.round.findUnique({
      where: { id: roundId },
    });

    if (!round) throw new Error("Round not found");
    return round;
  }

  private async findRoundWithScores(roundId: string) {
    const round = await this.fastify.prisma.round.findUnique({
      where: { id: roundId },
      include: {
        scores: {
          include: { user: true },
          orderBy: { score: "desc" },
        },
      },
    });

    if (!round) throw new Error("Round not found");
    return round;
  }

  private async getScore(roundId: string, userId: string): Promise<number> {
    const prisma = this.fastify.prisma;
    if (userId) {
      const scoreRow = await prisma.userRoundScore.findUnique({
        where: {
          userId_roundId: { userId, roundId },
        },
      });
      if (scoreRow) {
        return scoreRow.score;
      }
    }

    return 0;
  }

  async finishRound(roundId: string) {
    const prisma = this.fastify.prisma;

    return prisma.$transaction(async (tx) => {
      const roundRows = await tx.$queryRaw<
        { id: string; startAt: Date; endAt: Date; totalScore: number | null }[]
      >`
        SELECT "id", "startAt", "endAt", "totalScore"
        FROM "Round"
        WHERE "id" = ${roundId}
        FOR UPDATE
      `;

      const round = roundRows[0];
      if (!round) throw new Error("Round not found");

      if (round.totalScore !== null) {
        return;
      }

      const totalRows = await tx.$queryRaw<{ total: bigint }[]>`
        SELECT COALESCE(SUM("score"), 0) as total
        FROM "UserRoundScore"
        WHERE "roundId" = ${roundId}
      `;

      const totalScore = Number(totalRows[0].total);

      await tx.round.update({
        where: { id: roundId },
        data: { totalScore },
      });
    });
  }
}

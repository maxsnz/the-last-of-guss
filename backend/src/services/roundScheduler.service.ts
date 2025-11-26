import { AppFastifyInstance } from "@/types/fastify";

export class RoundSchedulerService {
  private timers = new Map<string, NodeJS.Timeout>();

  constructor(private fastify: AppFastifyInstance) {}

  async init() {
    await this.restoreFutureRounds();
  }

  private async restoreFutureRounds() {
    const prisma = this.fastify.prisma;
    const now = new Date();

    const unfinished = await prisma.round.findMany({
      where: {
        totalScore: null, // round not finished
        endAt: { gt: now }, // with future end
      },
      select: { id: true, endAt: true },
    });

    for (const round of unfinished) {
      this.schedule(round.id, round.endAt);
    }
  }

  schedule(roundId: string, endAt: Date) {
    const now = Date.now();
    const t = endAt.getTime();

    const delay = t - now;

    if (delay <= 0) {
      void this.finish(roundId);
      return;
    }

    this.clear(roundId);

    const timeout = setTimeout(() => {
      void this.finish(roundId);
      this.timers.delete(roundId);
    }, delay);

    this.timers.set(roundId, timeout);
  }

  private async finish(roundId: string) {
    try {
      const roundService = this.fastify.roundService;
      await roundService.finishRound(roundId);
    } catch (err) {
      this.fastify.log.error(err, `Failed to finish round ${roundId}`);
    }
  }

  clear(roundId: string) {
    const timer = this.timers.get(roundId);
    if (timer) clearTimeout(timer);
    this.timers.delete(roundId);
  }

  async shutdown() {
    for (const [roundId, timer] of this.timers.entries()) {
      clearTimeout(timer);
      this.timers.delete(roundId);
    }
  }
}

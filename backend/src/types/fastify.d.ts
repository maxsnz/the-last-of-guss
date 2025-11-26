import "fastify";
import { PrismaClient } from "../../prisma/generated/client";
import { RoundSchedulerService } from "@/services/roundScheduler.service";
import { RoundService } from "@/services/round.service";
import { FastifyRequest, FastifyReply } from "fastify";

declare module "fastify" {
  interface FastifyInstance {
    prisma: PrismaClient;
    authenticate: (
      request: FastifyRequest,
      reply: FastifyReply
    ) => Promise<void> | void;
    roundScheduler: RoundSchedulerService;
    roundService: RoundService;
  }
}

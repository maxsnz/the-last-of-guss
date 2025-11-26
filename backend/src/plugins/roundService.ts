import fp from "fastify-plugin";
import { RoundService } from "@/services/round.service";

export default fp(async function (fastify) {
  const roundService = new RoundService(fastify);

  fastify.decorate("roundService", roundService);
});

import { FastifyInstance } from "fastify";
import authRoutes from "./auth.routes";
import roundsRoutes from "./rounds.routes";
import tapRoutes from "./tap.routes";
import healthRoutes from "./health.routes";

export default async function routes(fastify: FastifyInstance) {
  fastify.register(healthRoutes, { prefix: "/api/health" });
  fastify.register(authRoutes, { prefix: "/api/auth" });
  fastify.register(roundsRoutes, { prefix: "/api/rounds" });
  fastify.register(tapRoutes, { prefix: "/api/rounds" });
}

import { FastifyInstance } from "fastify";

export default async function healthRoutes(fastify: FastifyInstance) {
  fastify.get("", async (req, reply) => {
    return { status: "ok" };
  });
}

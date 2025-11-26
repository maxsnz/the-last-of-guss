import fp from "fastify-plugin";
import fastifyJwt from "@fastify/jwt";
import cookie from "@fastify/cookie";
import { FastifyReply, FastifyRequest } from "fastify";

export default fp(async (fastify) => {
  fastify.register(cookie);

  fastify.register(fastifyJwt, {
    secret: process.env.JWT_SECRET!,
    cookie: {
      cookieName: "accessToken",
      signed: false,
    },
  });

  fastify.decorate(
    "authenticate",
    async (req: FastifyRequest, reply: FastifyReply) => {
      try {
        await req.jwtVerify();
      } catch (err) {
        return reply.status(401).send({ error: "Unauthorized" });
      }
    }
  );
});

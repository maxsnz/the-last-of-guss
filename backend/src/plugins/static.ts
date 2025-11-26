import fp from "fastify-plugin";
import fastifyStatic from "@fastify/static";
import path from "path";
import { readFileSync } from "fs";

export default fp(async (fastify) => {
  const frontendDistPath = path.join(process.cwd(), "dist", "frontend");
  const indexPath = path.join(frontendDistPath, "index.html");

  await fastify.register(fastifyStatic, {
    root: path.join(frontendDistPath, "assets"),
    prefix: "/assets/",
  });

  fastify.get("/", async (request, reply) => {
    try {
      const content = readFileSync(indexPath, "utf-8");
      return reply.type("text/html").send(content);
    } catch (error) {
      fastify.log.error(error, "Failed to read index.html");
      return reply.status(500).send({ error: "Internal server error" });
    }
  });

  fastify.setNotFoundHandler(async (request, reply) => {
    if (request.url.startsWith("/api/")) {
      return reply.status(404).send({ error: "Not found" });
    }

    if (request.url.startsWith("/assets/")) {
      return reply.status(404).send({ error: "Not found" });
    }

    if (request.url.startsWith("/docs")) {
      return reply.status(404).send({ error: "Not found" });
    }

    try {
      const content = readFileSync(indexPath, "utf-8");
      return reply.type("text/html").send(content);
    } catch (error) {
      fastify.log.error(error, "Failed to read index.html");
      return reply.status(500).send({ error: "Internal server error" });
    }
  });
});

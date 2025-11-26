// backend/src/plugins/swagger.ts
import fp from "fastify-plugin";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import config from "@/config/env";
import { version } from "../../../package.json";

export default fp(async (fastify) => {
  if (config.NODE_ENV === "production") {
    return;
  }
  await fastify.register(swagger, {
    mode: "dynamic",
    openapi: {
      info: {
        title: "The Last Of Guss API",
        version: version,
      },
    },
  });

  await fastify.register(swaggerUI, {
    routePrefix: "/docs",
    uiConfig: {
      docExpansion: "list",
      deepLinking: false,
    },
    staticCSP: true,
  });
});

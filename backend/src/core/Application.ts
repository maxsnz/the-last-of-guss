import Fastify, { FastifyInstance } from "fastify";
import { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import config from "@/config/env";
import prismaPlugin from "@/plugins/prisma";
import routes from "@/routes";
import jwtPlugin from "@/plugins/jwt";
import swagger from "@/plugins/swagger";
import schedulerPlugin from "@/plugins/roundScheduler";
import roundServicePlugin from "@/plugins/roundService";
import staticPlugin from "@/plugins/static";

export class Application {
  private app: FastifyInstance | null = null;

  async start(): Promise<void> {
    this.app = Fastify({
      logger:
        config.NODE_ENV === "production"
          ? { level: "info" }
          : { level: "debug" },
    }).withTypeProvider<TypeBoxTypeProvider>();

    this.app.log.info("Starting server...");

    await this.app.register(swagger);
    await this.app.register(prismaPlugin);
    await this.app.register(jwtPlugin);
    await this.app.register(schedulerPlugin);
    await this.app.register(roundServicePlugin);
    await this.app.register(staticPlugin);

    await this.app.register(routes);

    const port = config.BACKEND_PORT;
    await this.app.listen({ port, host: "0.0.0.0" });

    this.app.log.info(
      `Server started successfully on http://localhost:${port}`
    );
    this.app.log.info(
      `Swagger docs available at http://localhost:${port}/docs`
    );
  }

  async shutdown(): Promise<void> {
    if (!this.app) {
      return;
    }

    const logger = this.app.log;
    logger.info("Starting graceful shutdown...");
    await this.app.close();
    logger.info("Server closed successfully");
  }

  getInstance(): FastifyInstance | null {
    return this.app;
  }
}

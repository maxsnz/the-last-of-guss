import { Application } from "./Application";

export class ServerLifecycle {
  constructor(private application: Application) {}

  setupGracefulShutdown(): void {
    const signals: NodeJS.Signals[] = ["SIGTERM", "SIGINT"];

    signals.forEach((signal) => {
      process.on(signal, () => {
        void this.shutdown(signal);
      });
    });

    process.on("uncaughtException", (err) => {
      console.error("Uncaught exception:", err);
      const app = this.application.getInstance();
      if (app) {
        app.log.error(err, "Uncaught exception");
      }
      void this.shutdown("uncaughtException");
    });

    process.on("unhandledRejection", (reason, promise) => {
      console.error("Unhandled rejection at:", promise, "reason:", reason);
      const app = this.application.getInstance();
      if (app) {
        app.log.error({ promise, reason }, "Unhandled rejection");
      }
      void this.shutdown("unhandledRejection");
    });
  }

  private async shutdown(signal: string): Promise<void> {
    try {
      await this.application.shutdown();
      process.exit(0);
    } catch (err) {
      console.error("Error during shutdown:", err);
      process.exit(1);
    }
  }
}

import { Application } from "./core/Application";
import { ServerLifecycle } from "./core/ServerLifecycle";

async function start() {
  try {
    const application = new Application();
    await application.start();

    const lifecycle = new ServerLifecycle(application);
    lifecycle.setupGracefulShutdown();
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();

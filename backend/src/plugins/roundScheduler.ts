import fp from "fastify-plugin";
import { RoundSchedulerService } from "@/services/roundScheduler.service";

export default fp(async function (fastify) {
  const scheduler = new RoundSchedulerService(fastify);

  fastify.decorate("roundScheduler", scheduler);

  fastify.addHook("onReady", async () => {
    await scheduler.init();
  });

  fastify.addHook("onClose", async () => {
    await scheduler.shutdown();
  });
});

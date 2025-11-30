import { createApp } from "./app";
import { env } from "./config/env";
import { connectMaster } from "./config/db";
import { initRedis } from "./config/redis";

(async () => {
  await connectMaster();
  await initRedis();

  const app = createApp();

  app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
  app.listen(env.port, () => {
    console.log(`API running on port ${env.port}`);
  });
})();

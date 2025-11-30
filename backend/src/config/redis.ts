import { createClient } from "redis";
import { env } from "./env";

export const redisClient = createClient({ url: env.redisUrl });

export const initRedis = async () => {
  redisClient.on("error", (err) => console.error("Redis error", err));
  await redisClient.connect();
  console.log("Connected to Redis");
};

export const tenantKey = (tenantId: string, key: string) =>
  `tenant:${tenantId}:${key}`;

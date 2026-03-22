import { Queue } from "bullmq";

export const assignmentQueue = new Queue("assignmentQueue", {
  connection: {
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
    password: process.env.REDIS_PASSWORD,
    tls: {} // VERY IMPORTANT for Upstash
  },
});
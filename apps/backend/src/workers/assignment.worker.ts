import { Worker } from "bullmq";

const worker = new Worker(
  "assignmentQueue",
  async (job) => {
    console.log("Processing job:", job.data);

    // 👉 Call AI here later
    return { success: true };
  },
  {
    connection: {
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT),
      password: process.env.REDIS_PASSWORD,
      tls: {},
    },
  }
);

worker.on("completed", (job) => {
  console.log("Job completed:", job.id);
});
import { Queue } from "bullmq";
import redisConnection from "../config/redisConnection.js";

const emailQueue = new Queue('email-queue',{connection: redisConnection})

console.log("Email Queue has been created...")
export default emailQueue;
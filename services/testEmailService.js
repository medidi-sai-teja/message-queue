import emailQueue from "../queues/emailQueue.js"

export async function queueTestEmailService(message){
    await emailQueue.add("test-email", {
        message: "Hello User!!",
        userEmail: "123sai3210@gmail.com"
    },
{
    connection: {
        host: process.env.REDIS_HOST || "127.0.0.1",
        port: Number(process.env.REDIS_PORT) || 6379
    }
})
}




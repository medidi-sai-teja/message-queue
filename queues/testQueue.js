import {Queue} from "bullmq";
import  redisConnection  from "bullmq";

const testQueue = new Queue("test-queue", {
    connection: redisConnection
})

try{
    await testQueue.waitUntilReady();
    console.log("BullMQ connected to the REDIS successfully!")

    const job = await testQueue.add("test-job", {
        message: "Hello from nodejs"
    })

    console.log("Job added: ", job.id)
}catch(error){
    console.log("Redis/BullMQ connection failed: ", error)
}finally{
    await testQueue.close();
    console.log("Test queue closed")
}
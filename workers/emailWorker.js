import {Worker} from "bullmq";
import redisConnection from "../config/redisConnection.js";

const emailWorker = new Worker(
    'email-queue',
    async (job)=>{
        console.log("Email worker received a new job: ", job.name)
        console.log('Job data: ', job.data)
    },
    {
        connection: redisConnection
    }
)


emailWorker.on('failed', (job, error)=>{ console.log(`${job.name} processing failed with error: ${error}`)})
emailWorker.on('completed', (job, returnValue)=>{ console.log(`${job.name} processing completed with returnValue: ${returnValue}`)})
emailWorker.on('progress',  (job, progress)=>{ console.log(`${job.name} processing is in progress: ${progress}`)})











































// emailWorker.on('completed', (job, returnValue)=>{ console.log(`Worker processed the Job successfully ${job.name} with return value: `, returnValue)})
// emailWorker.on('failed', (job, error)=>{ console.log(`Error occured at email worker for Job ${job.name}: `, error)})
// emailWorker.on('progress', (job, progress)=>{ console.log(`Job ${job.id} reported progress: `, progress)})


import redisConnection from './config/redisConnection.js';
import emailQueue from './queues/emailQueue.js';

// Add new job to the emailQueue

emailQueue.add('welcome-email', {
    greet: "ehee"
})
console.log("Job added to email queue");
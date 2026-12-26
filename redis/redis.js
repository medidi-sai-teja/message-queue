import {createClient} from "redis";

const redis  = createClient({
    url: 'redis://localhost:6379'
})

redis.on('error', error=>{
    console.log('Redis connection error:', error)
})

await redis.connect();

console.log("Connected to Redis successfully!")

export default redis
import redis from "./redis.js"

const expiryUser = await redis.get("user:100")

console.log("expiryUser=",expiryUser)
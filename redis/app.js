import redis from "./redis.js"

await redis.set("username", 'saiteja')

const user = await redis.get("username")

console.log(user)

await redis.set("user:100", 'raj',{
    EX: 60
})

await redis.del('username')

// const newUser
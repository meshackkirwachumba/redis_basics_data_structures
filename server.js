const redis = require("redis");

const client = redis.createClient({
  host: "localhost",
  port: 6379,
});

//event listener
client.on("error", (error) =>
  console.log("Redis client error occured!", error),
);

async function testRedisConnection() {
  try {
    await client.connect();
    console.log("Connected to redis!");

    await client.set("name", "Meshack");
    await client.set("beverage", "Coffee");

    const extractedValue = await client.get("name");
    console.log(extractedValue);

    const deleteCount = await client.del("beverage");
    console.log(deleteCount);

    await client.set("count", 100);
    const incrementCount = await client.incr("count");
    console.log("incremented count:", incrementCount);
    const decrementCount = await client.decr("count");
    await client.decr("count");
    await client.decr("count");
    await client.decr("count");
    console.log(await client.get("count"));
  } catch (error) {
    console.error(error);
  } finally {
    await client.quit();
  }
}

testRedisConnection();

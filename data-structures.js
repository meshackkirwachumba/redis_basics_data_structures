const redis = require("redis");

const client = redis.createClient({
  host: "localhost",
  port: 6379,
});

//event listener
client.on("error", (error) =>
  console.log("Redis client error occured!", error),
);

async function redisDataStructures() {
  try {
    await client.connect();
    console.log("Connected to redis!");

    //Strings ->SET, GET, MSET,MGET
    await client.set("username", "sangham mukherjee");
    const name = await client.get("username");
    console.log(name);

    await client.mSet([
      "user:email",
      "mesh@gmail.com",
      "user:age",
      "60",
      "user-country",
      "kenya",
    ]);
    const [email, age, country] = await client.mGet([
      "user:email",
      "user:age",
      "user-country",
    ]);
    console.log("MAIL:", email, "AGE:", age, "COUNTRY:", country);

    //lists -> LPUSH, RPUSH, LRANGE, LPOP, RPOP

    // await client.lPush("books", ["book 1", "book 2", "book 3"]);
    // const extractAllBooks = await client.lRange("books", 0, -1);
    // console.log("AllBooks:", extractAllBooks);

    // const firstBook = await client.lPop("books");
    // console.log(firstBook);

    //sets -> SADD, SMEMBERS, SISMEMBER, SREM
    // await client.sAdd("userNicknames", ["John", "Taji", "Kiplel"]);
    // const extractedNickNames = await client.sMembers("userNicknames");
    // console.log(extractedNickNames);

    // const isTajiPresentInNames = await client.sIsMember(
    //   "userNicknames",
    //   "Taji",
    // );
    // console.log("is present:", isTajiPresentInNames);

    // await client.sRem("userNicknames", "Kiplel");
    // await client.sRem("userNicknames", "xyz");
    // await client.sRem("userNicknames", "john");
    // const remainingNickNames = await client.sMembers("userNicknames");
    // console.log(remainingNickNames);

    //SORTED SETS
    //ZADD, ZRANGE, ZRANK, ZREM
    //   await client.zAdd("cart", [
    //     {
    //       score: 100,
    //       value: "cart 1",
    //     },
    //     {
    //       score: 150,
    //       value: "cart 2",
    //     },
    //     {
    //       score: 10,
    //       value: "cart 3",
    //     },
    //   ]);

    //   const getCartItems = await client.zRange("cart", 0, -1);
    //   console.log(getCartItems);
    //   const getCartItemsWithScore = await client.zRangeWithScores("cart", 0, -1);
    //   console.log(getCartItemsWithScore);

    //   const cart2Rank = await client.zRank("cart", "cart 2");
    //   console.log("cart 2 RANK:", cart2Rank);
    // } catch (error) {
    //   console.error(error);

    //HASHES
    //HSET, HGET, HGETALL, HDEL
    await client.hSet("product1", {
      name: "product 1",
      description: "product one description",
      rating: "5",
    });

    const getProductRating = await client.hGet("product1", "rating");
    console.log(getProductRating);
    const getAllProductDetails = await client.hGetAll("product1");
    console.log(getAllProductDetails);

    await client.hDel("product1", "rating");
    const getAllProductDetails2 = await client.hGetAll("product1");
    console.log(getAllProductDetails2);
  } finally {
    await client.quit();
  }
}

redisDataStructures();

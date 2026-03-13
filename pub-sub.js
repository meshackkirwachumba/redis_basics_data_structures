//publisher will send a message to a channel
//subscriber will consume a message

const redis = require("redis");

const client = redis.createClient({
  host: "localhost",
  port: 6379,
});

//event listener
client.on("error", (error) =>
  console.log("Redis client error occured!", error),
);

async function testAdditionalFeatures() {
  try {
    await client.connect();
    console.log("connected to redis db");

    // const subscriber = client.duplicate(); //creates a new client but shares the same connection
    // await subscriber.connect(); //connect to redis server for the subscriber

    // await subscriber.subscribe("dummy-channel", (message, channel) => {
    //   console.log(`Received message from ${channel}:${message}`);
    // });

    // //publish message to the dummy channel
    // await client.publish("dummy-channel", "some dummy data from publisher");
    // await client.publish("dummy-channel", "new message from publisher!!");

    // //wait for 2 seconds b4 unsubscribing
    // await new Promise((resolve) => setTimeout(resolve, 2000));

    // await subscriber.unsubscribe("dummy-channel");
    // await subscriber.quit(); //close the subscriber connection

    //pipelining and transactions
    const multi = client.multi();

    multi.set("key-transaction1", "value1");
    multi.set("key-transaction2", "value2");
    multi.get("key-transaction1");
    multi.get("key-transaction2");

    const results = await multi.exec();
    console.log(results);

    const pipeline = client.multi();
    multi.set("key-pipeline1", "value1");
    multi.set("key-pipeline2", "value2");
    multi.get("key-pipeline1");
    multi.get("key-pipeline2");

    const pipelineresults = await multi.exec();
    console.log(pipelineresults);

    //batch data operations
    const pipelineOne = client.multi();

    for (let i = 0; i < 1000; i++) {
      pipelineOne.set(`USER:${i}:action`, `ACTION ${i}`);
    }
    await pipelineOne.exec();
  } catch (error) {
    console.log(error);
  } finally {
    await client.quit();
  }
}

testAdditionalFeatures();

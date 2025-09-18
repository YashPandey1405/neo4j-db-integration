import "dotenv/config";

import { Memory } from "mem0ai/oss";
import { OpenAI } from "openai";

const client = new OpenAI();

const mem = new Memory({
  version: "v1.1",
  enableGraph: true,
  graphStore: {
    provider: "neo4j",
    config: {
      url: "neo4j://localhost:7687",
      username: "neo4j",
      password: "reform-william-center-vibrate-press-5829",
    },
  },
  vectorStore: {
    provider: "qdrant",
    config: {
      collectionName: "memories",
      embeddingModelDims: 1536,
      host: "localhost",
      port: 6333,
    },
  },
});

async function chat(query = "") {
  console.log("The User Query : ", query);

  const memories = await mem.search(query, { userId: "yash" });
  const memStr = memories.results.map((e) => e.memory).join("\n");

  const SYSTEM_PROMPT = `
    Context About User:
    ${memStr}
  `;

  const response = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: query },
    ],
  });

  console.log(`\n\n\nBot:`, response.choices[0].message.content);
  console.log("Adding to memory...");
  await mem.add(
    [
      { role: "user", content: query },
      { role: "assistant", content: response.choices[0].message.content },
    ],
    { userId: "yash" } // DB
  );
  console.log("Adding to memory done...");
}

await chat("Hello , Myself Yash Pandey , I Am 22 Year Old Delhi Male");
await chat("I Am An Gym Enthusiast & I Love To Code Backend Services");
await chat("I Am A Btech Student At MAIT College In CSE Branch");
await chat("I Can Do Leg Press 2 Times My Body Weight");
await chat("I Can Do Bench Press Equal To My Body Weight");

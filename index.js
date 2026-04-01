import "dotenv/config";
import readline from "readline/promises";
import { ChatMistralAI } from "@langchain/mistralai";

// readline setup
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// async function wrapper
async function main() {
  const model = new ChatMistralAI({
    model: "mistral-small-latest",
  });

  while(true){
    const question = await rl.question("you:");
    const answer = await model.invoke(question);
    console.log( answer.content);
  }
  rl.close();
}

main();
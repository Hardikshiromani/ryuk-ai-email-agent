import "dotenv/config";
// import emailAgent from "./agents/emailAgent.js";
//FIRST RESPONSON
// import { GoogleGenAI } from "@google/genai";
// const ai = new GoogleGenAI({
//      apiKey: process.env.GEMINI_API_KEY
// });

// const interaction = await ai.interactions.create({
//   model: "gemini-4-hydrogen",
//   input: "Explain how AI works in a few words",
//   store: false,
// });
// console.log(interaction.output_text);

//STREAMED RESPONSE
// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({});

// const stream = await ai.interactions.create({
//   model: "gemini-4-hydrogen",
//   input: "Explain how pencil works",
//   stream: true,
//   store: false,
// });

// for await (const event of stream) {
//   if (
//     event.event_type === "step.delta" &&
//     event.delta.type === "text"
//   ) {
//     process.stdout.write(event.delta.text);
//   }
// }

//MULTI TURN CONVERSATION
// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({});

// // Server-side state (recommended)
// const interaction1 = await ai.interactions.create({
//   model: "gemini-3.8-flash",
//   input: "what is javascript?",
// });
// console.log("Response 1:", interaction1.output_text);

// const interaction2 = await ai.interactions.create({
//   model: "gemini-3.8-flash",
//   input: "what are it's advantages?",
//   previous_interaction_id: interaction1.id,
// });
// console.log("Response 2:", interaction2.output_text);
// // for await (const event of stream) {
//   console.log(event);
// }
// import "dotenv/config";
// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({
//   apiKey: process.env.GEMINI_API_KEY,
// });

// const interaction = await ai.interactions.create({
//   model: "gemini-3.8-flash",
//   input: "Explain how AI works in a few words",
//   store: false,
// });

// console.log(interaction.output_text);

// import { GoogleGenAI } from "@google/genai";
// import { createInterface } from "node:readline/promises";
// // import "dotenv/config";

// // const ai = new GoogleGenAI({
// //   apiKey: process.env.GEMINI_API_KEY,
// // });

// const rl = createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// let previousInteractionId = undefined;

// console.log("==========================Gemini Chat Started!==============================");
// console.log("Type /quit to exit.\n");

// while (true) {
//   const result = await emailAgent(prompt);
//   const prompt = await rl.question("You: ");

//   if (prompt.trim().toLowerCase() === "/quit") {
//     console.log("Goodbye!");
//     break;
//   }

//   if (!prompt.trim()) continue;

//   try {
//     const interaction = await ai.interactions.create({
//       model: "gemini-3.8-flash",
//       input: prompt,
//       previous_interaction_id: previousInteractionId,
//       generation_config: {
//         max_output_tokens: 400,
//       },
//     });

//     previousInteractionId = interaction.id;

//     console.log("\nGemini:", interaction.output_text, "\n");
//   } catch (error) {
//     console.error("Error:", error.message);
//   }
// }


// import { createInterface } from "node:readline/promises";
// import "dotenv/config";

// const ai = new GoogleGenAI({
//   apiKey: process.env.GEMINI_API_KEY,
// });

// const rl = createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// let previousInteractionId = undefined;
// console.log("========== Email Agent Started ==========");
// console.log("Type /quit to exit.\n");

// while (true) {
//   const prompt = await rl.question("You: ");

//   if (prompt.trim().toLowerCase() === "/quit") {
//     console.log("Goodbye!");
//     break;
//   }
//   const to = await rl.question("Recipient email: ");
//   // if (!prompt.trim()) continue;

//   if (!to.trim()) {
//     console.log("Recipient email is required.\n");
//     continue;
//   }
//   try {
//     // await emailAgent(prompt);
//     await emailAgent({
//       instruction: prompt,
//       to: to.trim(),
//     });
//   } catch (error) {
//     console.error("Error:", error.message);
//   }
// }
// rl.close();




import { createInterface } from "node:readline/promises";
import emailAgent from "./agents/emailAgent.js";
import sendEmail from "./tools/sendEmail.js";
const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("========== Email Agent Started ==========");
console.log("Type /quit to exit.\n");

while (true) {
  const prompt = await rl.question("You: ");

  if (prompt.trim().toLowerCase() === "/quit") {
    console.log("Goodbye!");
    break;
  }

  if (!prompt.trim()) continue;

  const to = await rl.question("Recipient email: ");

  if (!to.trim()) {
    console.log("Recipient email is required.\n");
    continue;
  }

  try {
    const email= await emailAgent({
      instruction: prompt,
      to: to.trim(),
    });

    console.log("\n========== GENERATED EMAIL ==========");
    console.log("To:", email.to);
    console.log("Subject:", email.subject);
    console.log("Body:", email.body);

    const approval = await rl.question(
      "\nDo you want to send this email? (yes/no): "
    );


     if (approval.trim().toLowerCase() === "yes") {
      const result = await sendEmail({
      to:email.to,
      subject:email.subject,
      body:email.body,
      });

      console.log("\n" + result.message);
        console.log("\nEmail result:", result);

      // console.log("\n", result.message);
    } else {
      console.log("\nEmail sending cancelled.");
    }
  } catch (error) {
    console.error("Error:", error.message);
  }
}

rl.close();

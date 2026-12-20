
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

import sendEmail from "./tools/sendEmail.js";

const rl = readline.createInterface({ input: stdin, output: stdout });

async function testSendEmail() {
  try {
    const to = await rl.question("Dummy Gmail address: ");

    console.log("\nTest email:");
    console.log("To:", to);
    console.log("Subject: RYUK Gmail Integration Test");
    console.log("Body: Hello! This is a test email sent through RYUK.");

    const approval = await rl.question(
      "\nSend this email? (yes/no): "
    );

    if (approval.trim().toLowerCase() !== "yes") {
      console.log("Sending cancelled.");
      return;
    }

    const result = await sendEmail({
      to: to.trim(),
      subject: "RYUK Gmail Integration Test",
      body: "Hello! This is a test email sent through RYUK.",
      account: "primary",
    });

    console.log("\nEmail result:", result);

  } catch (error) {
    console.error("\nEmail sending failed:", error.message);
  } finally {
    rl.close();
  }
}

testSendEmail();

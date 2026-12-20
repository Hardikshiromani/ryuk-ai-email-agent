// async function sendEmail({ to, subject, body }) {
//   console.log("\n--- Sending Email ---");

//   console.log("To:", to);
//   console.log("Subject:", subject);
//   console.log("Body:", body);

//   return {
//     success: true,
//     message: "Email sent successfully (mock).",
//   };
// }

// async function sendEmail({ to, subject, body }) {
//   // Validate required fields
//   if (!to || !subject || !body) {
//     throw new Error("Recipient, subject and body are required.");
//   }

//   // Validate recipient email
//   const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  
//   if (!emailPattern.test(to)) {
//     throw new Error("Invalid recipient email address.");
//   }

//   // Simulate sending
//   console.log("\n========== EMAIL SENDING ==========");
//   console.log("To:", to);
//   console.log("Subject:", subject);
//   console.log("Body:", body);

//   return {
//     success: true,
//     message: "Email sent successfully (mock).",
//   };
// }

// export default sendEmail;

// export default sendEmail;


import { google } from "googleapis";
import gmailAuth from "./gmailAuth.js";

async function sendEmail({
  to,
  subject,
  body,
  account = "primary",
}) {
  // 1. Validate required fields
  if (!to || !subject || !body) {
    throw new Error("Recipient, subject and body are required.");
  }

  // 2. Validate recipient email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(to)) {
    throw new Error("Invalid recipient email address.");
  }

  // 3. Prevent newline injection in email headers
  if (/[\r\n]/.test(to) || /[\r\n]/.test(subject)) {
    throw new Error("Invalid characters in email headers.");
  }

  // 4. Authenticate the selected Gmail account
  const auth = await gmailAuth(account);

  // 5. Create Gmail API client
  const gmail = google.gmail({
    version: "v1",
    auth,
  });

  // 6. Construct MIME email
  const encodedSubject = Buffer
    .from(subject, "utf8")
    .toString("base64");

  const encodedBody = Buffer
    .from(body, "utf8")
    .toString("base64");

  const message = [
    `To: ${to}`,
    `Subject: =?UTF-8?B?${encodedSubject}?=`,
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    encodedBody,
  ].join("\r\n");

  // 7. Encode the complete message using Base64URL
  const rawMessage = Buffer
    .from(message)
    .toString("base64url");

  // 8. Send email through Gmail API
  const response = await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: rawMessage,
    },
  });

  // 9. Return sending result
  return {
    success: true,
    message: "Email sent successfully!",
    messageId: response.data.id,
    threadId: response.data.threadId,
  };
}

export default sendEmail;

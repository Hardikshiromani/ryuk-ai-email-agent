import generateEmail from "../tools/generateEmail.js";
import sendEmail from "../tools/sendEmail.js";

async function emailAgent({instruction, to}) {
  // Step 1: Generate email
  const email = await generateEmail(instruction);

  // console.log("\nGenerated Email:\n");
  // console.log("Recipient:", to);
  //  console.log("Subject:", email.subject);
  // console.log("Body:", email.body);
  // console.log(email);

  // return email;
  return {
    to,
    subject:email.subject,
    body:email.body,
  }
}

export default emailAgent;

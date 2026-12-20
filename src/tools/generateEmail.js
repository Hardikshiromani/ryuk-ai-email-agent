import ai from "../engine/gemini.js";
import EMAIL_SYSTEM_INSTRUCTION from "../prompts/emailSystemPrompt.js";
// async function generateEmail(instruction) {
//   const response = await ai.models.generateContent({
//     // model: "gemini-3.8-flash",
//     model:"gemini-4-hydrogen",
//     contents: `Generate a professional email based on this instruction:

//     ${instruction}

//     Return the subject and email body.`,
//   });

//   return response.text;
// }

// async function generateEmail(instruction) {
//   let attempts = 0;

//   while (attempts < 3) {
//     try {
//       const response = await ai.models.generateContent({
//         model: "gemini-3.8-flash",
//         contents: `
//          Generate a professional email based on this instruction:

// ${instruction}

// Return only valid JSON in this format:

// {
//   "subject": "Email subject",
//   "body": "Email body"
// }
// `,
//       });

//         const email = JSON.parse(response.text);

//   return email;
// }
//     //   return response.text;
//     // }
//      catch (error) {
//       attempts++;

//       const temporaryError =
//         error.status === 503 ||
//         String(error.message).includes("503") ||
//         String(error.message).includes("UNAVAILABLE");

//       if (!temporaryError || attempts >= 3) {
//         throw error;
//       }

//       console.log(`Gemini unavailable. Retrying (${attempts}/3)...`);

//       await new Promise((resolve) => setTimeout(resolve, attempts * 2000));
//     }
//   }
// }

// export default generateEmail;

async function generateEmail(instruction) {
  let attempts = 0;

  while (attempts < 3) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        // contents: `
        //   Generate a professional email based on this instruction:

        //   ${instruction}

        //   Return only valid JSON in this format:

        //   {
        //     "subject": "Email subject",
        //     "body": "Email body"
        //   }
        // `,
        contents: instruction,
        config: {
          systemInstruction: EMAIL_SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
        },
        // config: {
        //   responseMimeType: "application/json",
        // },
      });

      const email = JSON.parse(response.text);

      if (
        typeof email.subject !== "string" ||
        typeof email.body !== "string" ||
        !email.subject.trim() ||
        !email.body.trim()
      ) {
        throw new Error("Invalid email structure returned by Gemini.");
      }

      return email;
    } catch (error) {
      attempts++;

      const temporaryError =
        error.status === 503 ||
        String(error.message).includes("503") ||
        String(error.message).includes("UNAVAILABLE");

      if (!temporaryError || attempts >= 3) {
        throw error;
      }

      console.log(`Gemini unavailable. Retrying (${attempts}/3)...`);

      await new Promise((resolve) => setTimeout(resolve, attempts * 2000));
    }
  }
}

export default generateEmail;

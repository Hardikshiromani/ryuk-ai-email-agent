// import gmailAuth from "./tools/gmailAuth.js";

// async function testAuth() {
//   try {
//     const auth = await gmailAuth();

//     console.log("\nGoogle authentication successful!");
//     console.log(
//       "Access token received:",
//       Boolean(auth.credentials.access_token)
//     );

//   } catch (error) {
//     console.error("Authentication failed:", error.message);
//   }
// }

// testAuth();

import gmailAuth from "./tools/gmailAuth.js";

const account = process.argv[2] || "primary";

console.log("ARGV:", process.argv);
console.log("SELECTED ACCOUNT:", account);

async function testAuth() {
  try {
    const auth = await gmailAuth(account);

    console.log(`\n${account} Gmail authentication successful!`);

    console.log(
      "Access token available:",
      Boolean(auth.credentials.access_token)
    );

  } catch (error) {
    console.error("Authentication failed:", error.message);
  }
}

testAuth();
// import path from "node:path";
// import { authenticate } from "@google-cloud/local-auth";

// const SCOPES = [
//   "https://www.googleapis.com/auth/gmail.send",
// ];

// const CREDENTIALS_PATH = path.join(
//   process.cwd(),
//   "credentials.json"
// );

// async function gmailAuth() {
//   const auth = await authenticate({
//     scopes: SCOPES,
//     keyfilePath: CREDENTIALS_PATH,
//   });

//   return auth;
// }

// export default gmailAuth;

import path from "node:path";
import fs from "node:fs/promises";

import { google } from "googleapis";
import { authenticate } from "@google-cloud/local-auth";

const SCOPES = [
  "https://www.googleapis.com/auth/gmail.send",
];

const CREDENTIALS_PATH = path.join(
  process.cwd(),
  "credentials.json"
);

const TOKEN_DIR = path.join(process.cwd(), "tokens");

const TOKEN_PATHS = {
  primary: path.join(TOKEN_DIR, "primary.json"),
  dummy: path.join(TOKEN_DIR, "dummy.json"),
};

async function gmailAuth(account = "primary") {
  const tokenPath = TOKEN_PATHS[account];

  if (!tokenPath) {
    throw new Error("Unknown Gmail account.");
  }

  await fs.mkdir(TOKEN_DIR, { recursive: true });

  let credentials;

  try {
    credentials = JSON.parse(
      await fs.readFile(tokenPath, "utf8")
    );
  } catch (error) {
    if (error.code !== "ENOENT") throw error;

    console.log(`Authenticating ${account} account...`);

    const auth = await authenticate({
      scopes: SCOPES,
      keyfilePath: CREDENTIALS_PATH,
    });

    credentials = auth.credentials;

    await fs.writeFile(
      tokenPath,
      JSON.stringify(credentials, null, 2),
      { mode: 0o600 }
    );

    return auth;
  }

  const credentialsFile = JSON.parse(
    await fs.readFile(CREDENTIALS_PATH, "utf8")
  );

  const { client_id, client_secret, redirect_uris } =
    credentialsFile.installed;

  const auth = new google.auth.OAuth2(
    client_id,
    client_secret,
    redirect_uris[0]
  );

  auth.setCredentials(credentials);

  auth.on("tokens", async (newTokens) => {
    credentials = { ...credentials, ...newTokens };

    await fs.writeFile(
      tokenPath,
      JSON.stringify(credentials, null, 2),
      { mode: 0o600 }
    );
  });

  return auth;
}

export default gmailAuth;
import { createClient } from "contentful";

const space = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;
const previewToken = process.env.CONTENTFUL_PREVIEW_TOKEN;

// Get angry if we don't have the env vars
if (!space || !accessToken) {
  throw new Error("Missing Contentful env variables");
}

// Set up the client
const client = createClient({ space, accessToken });
export default client;

// Set up a preview client (probably won't use it)
export const previewClient = previewToken
  ? createClient({ space, accessToken: previewToken })
  : null;

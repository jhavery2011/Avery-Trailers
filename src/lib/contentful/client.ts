import { createClient } from "contentful";

const space = process.env.CONTENTFUL_SPACE_ID;
const token = process.env.CONTENTFUL_ACCESS_TOKEN;
const previewToken = process.env.CONTENTFUL_PREVIEW_TOKEN;

if (!space || !token) {
  throw new Error("Missing Contentful env variables");
}

const client = createClient({ space, accessToken: token });

export default client;

export const previewClient = previewToken
  ? createClient({ space, accessToken: previewToken })
  : null;

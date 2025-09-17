import { createClient } from "contentful-management";

const token = process.env.CONTENTFUL_MANAGEMENT_API_KEY;

if (!token) throw new Error("Missing contentful CMA env vars");

const managementClient = createClient(
  { accessToken: process.env.CONTENTFUL_MANAGEMENT_API_KEY! },
  {
    type: "plain",
    defaults: {
      spaceId: process.env.CONTENTFUL_SPACE_ID!,
      environmentId: "master", // or your environment
    },
  }
);

export default managementClient;

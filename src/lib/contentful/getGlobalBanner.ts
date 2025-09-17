import { unstable_cache } from "next/cache";
import client from "./client";

export async function _fetchGlobalBanner(): Promise<{
  message: string;
  linkUrl?: string;
  linkText?: string;
} | null> {
  const res = await client.getEntries({
    content_type: "globalBanner",
    limit: 1,
  });

  const entry = res.items[0]?.fields;

  if (!entry || !entry.isActive) {
    return null;
  }

  const now = new Date();

  const startDate =
    typeof entry.startDate === "string" ? new Date(entry.startDate) : null;
  const endDate =
    typeof entry.endDate === "string" ? new Date(entry.endDate) : null;

  if ((startDate && startDate > now) || (endDate && endDate < now)) {
    return null;
  }

  return {
    message: entry.message as string,
    linkUrl: entry.linkUrl as string | undefined,
    linkText: entry.linkText as string | undefined,
  };
}

// Cached + tagged version
export const getGlobalBanner = unstable_cache(
  _fetchGlobalBanner,
  ["global-banner"], // unique cache key
  { tags: ["global-banner"] } // attach revalidation tag
);

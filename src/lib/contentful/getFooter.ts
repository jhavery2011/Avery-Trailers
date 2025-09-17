import { EntrySkeletonType } from "contentful";
import { unstable_cache } from "next/cache";
import client from "./client";

// Footer Skeleton
export interface FooterSkeleton extends EntrySkeletonType {
  contentTypeId: "footer";
  fields: {
    title: string;
    subtitle: string;
  };
}

// Flattened Footer Data
export interface FooterData {
  title: string;
  subtitle: string;
}

export async function _fetchContentfulFooter(): Promise<FooterData | null> {
  const res = await client.getEntries<FooterSkeleton>({
    content_type: "footer",
    limit: 1,
  });

  const footerEntry = res.items[0];
  if (!footerEntry) return null;

  const { title, subtitle } = footerEntry.fields;
  return { title, subtitle };
}

// Cached version
export const getFooter = unstable_cache(
  _fetchContentfulFooter,
  ["contentful-footer"],
  {
    tags: ["contentful-footer"],
  }
);

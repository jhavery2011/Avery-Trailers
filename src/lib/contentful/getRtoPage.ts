import { Document } from "@contentful/rich-text-types";
import { unstable_cache } from "next/cache";
import client from "./client";

export type RtoPageEntry = {
  title: string;
  heroTitle?: Document;
  heroImage?: string;
  subtitle?: string;
  description?: Document;
  youtubeVideoUrl: string;
  rtoCalculator?: string;
};

// Cached helper for Rent-to-Own Page
async function _fetchContentfulRtoPage(): Promise<RtoPageEntry | null> {
  const res = await client.getEntries({
    content_type: "rentToOwnPage",
    limit: 1,
  });

  if (!res.items.length) return null;

  const page = res.items[0] as any;

  const heroAsset = page.fields.heroImage;
  const heroImage = heroAsset?.fields?.file?.url
    ? `https:${heroAsset.fields.file.url}`
    : undefined;

  return {
    title: page.fields.title ?? "",
    heroTitle: page.fields.heroTitle,
    heroImage: heroImage,
    subtitle: page.fields.subtitle,
    description: page.fields.description,
    youtubeVideoUrl: page.fields.youtubeVideoUrl,
    rtoCalculator: page.fields.rtoCalculator,
  };
}

export const getContentfulRtoPage = unstable_cache(
  _fetchContentfulRtoPage,
  ["contentful-rto-page"],
  { tags: ["contentful-rto-page"] }
);

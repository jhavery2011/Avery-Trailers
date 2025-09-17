import { unstable_cache } from "next/cache";
import client from "./client";

type SEOMetadata = {
  metaTitle: string;
  metaDescription: string;
  ogImageUrl: string;
};

export async function _fetchSiteMetadata(): Promise<SEOMetadata> {
  const entries = await client.getEntries({
    content_type: "seoMetadata",
    limit: 1,
  });

  if (!entries.items.length) {
    throw new Error("No SEO metadata found in Contentful");
  }

  const fields = entries.items[0].fields as any;

  return {
    metaTitle: fields.metaTitle,
    metaDescription: fields.metaDescription,
    ogImageUrl: `https:${fields.ogImage.fields.file.url}`,
  };
}

// Export the cached version
export const getSiteMetadata = unstable_cache(
  _fetchSiteMetadata,
  ["contentful-metadata"], // Cache tag key
  {
    tags: ["contentful-metadata"],
  }
);

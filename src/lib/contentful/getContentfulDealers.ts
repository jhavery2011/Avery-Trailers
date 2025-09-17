import { unstable_cache } from "next/cache";
import client from "./client";
import { Asset } from "contentful";

type ContentfulDealerEntry = {
  dealerId: number;
  dealerName: string;
  dealerShortName: string;
  dealerAddress: string;
  googleMapsLink: string;
  description: string;
  youtubeVideoUrls: string[];
  heroBackground?: string;
  profilePic?: string;
};

async function _fetchContentfulDealers(): Promise<ContentfulDealerEntry[]> {
  const res = await client.getEntries({
    content_type: "dealer",
  });

  return res.items.map((item) => {
    const heroAsset = item.fields.heroBackground as Asset | undefined;
    const profileAsset = item.fields.profilePic as Asset | undefined;

    const heroBackground = heroAsset?.fields?.file?.url
      ? `https:${heroAsset.fields.file.url}`
      : undefined;

    const profilePic = profileAsset?.fields?.file?.url
      ? `https:${profileAsset.fields.file.url}`
      : undefined;

    return {
      dealerId: item.fields.dealerId as number,
      dealerName: item.fields.dealerName as string,
      dealerShortName: item.fields.dealerShortName as string,
      dealerAddress: item.fields.streetAddress as string,
      googleMapsLink: item.fields.googleMapsLink as string,
      description: item.fields.description as string,
      youtubeVideoUrls: (item.fields.youtubeVideoUrls ?? []) as string[],
      heroBackground,
      profilePic,
    };
  });
}

// Export the cached version
export const getContentfulDealers = unstable_cache(
  _fetchContentfulDealers,
  ["contentful-dealers"], // Cache tag key
  {
    tags: ["contentful-dealers"],
  }
);

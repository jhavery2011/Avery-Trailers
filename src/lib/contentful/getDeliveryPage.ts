import { Document } from "@contentful/rich-text-types";
import { unstable_cache } from "next/cache";
import client from "./client";

export type DeliveryPageEntry = {
  title: string;
  heroTitle?: Document;
  subtitle?: string;
  heroImage?: { url: string; title: string };
  galleryImages: { url: string; title: string }[];
  description?: string;
  foundationLayerLogo?: { url: string; title: string };
  featureTitle?: string;
  featureDescription?: string;
  featureImages: { url: string; title: string }[];
  ctaTitle?: string;
  ctaSubtitle?: string;
  youtubeVideoUrls: string[];
};

// Type guard for Contentful Asset
function isAsset(
  obj: any
): obj is { fields: { file: { url: string }; title: string } } {
  return (
    obj && typeof obj === "object" && "fields" in obj && obj.fields.file?.url
  );
}

type RawDeliveryPage = {
  fields: {
    title?: string;
    heroTitle?: Document;
    subtitle?: string;
    heroImage?: any;
    galleryImages?: any[];
    description?: string;
    foundationLayerLogo?: any;
    featureTitle?: string;
    featureDescription?: string;
    featureImages?: any[];
    ctaTitle?: string;
    ctaSubtitle?: string;
    youtubeVideoUrls: string[];
  };
  sys: {
    id: string;
    publishedVersion?: number;
  };
};

async function _fetchContentfulDeliveryPage(): Promise<DeliveryPageEntry | null> {
  const res = await client.getEntries({
    content_type: "deliveryPage",
    limit: 1,
  });

  if (!res.items.length) return null;

  const page = res.items[0] as unknown as RawDeliveryPage;
  const item = page.fields;

  // Helper to resolve array of Assets to { url, title } objects
  const resolveAssets = (arr?: any[]): { url: string; title: string }[] => {
    if (!Array.isArray(arr)) return [];
    return arr
      .map((asset) => {
        const found =
          res.includes?.Asset?.find((a: any) => a.sys.id === asset.sys?.id) ||
          asset; // fallback to the original if not found
        if (!isAsset(found)) return null;
        return {
          url: `https:${found.fields.file.url}`,
          title: found.fields.title,
        };
      })
      .filter(Boolean) as { url: string; title: string }[];
  };

  // Resolve single Asset to { url, title } or undefined
  const resolveSingleAsset = (
    asset: any
  ): { url: string; title: string } | undefined => {
    if (!asset) return undefined;
    const found =
      res.includes?.Asset?.find((a: any) => a.sys.id === asset.sys?.id) ||
      asset;
    if (!isAsset(found)) return undefined;
    return { url: `https:${found.fields.file.url}`, title: found.fields.title };
  };

  return {
    title: item.title ?? "",
    heroTitle: item.heroTitle,
    subtitle: item.subtitle,
    heroImage: resolveSingleAsset(item.heroImage),
    galleryImages: resolveAssets(item.galleryImages),
    description: item.description,
    foundationLayerLogo: resolveSingleAsset(item.foundationLayerLogo),
    featureTitle: item.featureTitle,
    featureDescription: item.featureDescription,
    featureImages: resolveAssets(item.featureImages),
    ctaTitle: item.ctaTitle,
    ctaSubtitle: item.ctaSubtitle,
    youtubeVideoUrls: item.youtubeVideoUrls || [],
  };
}

// Cached version
export const getContentfulDeliveryPage = unstable_cache(
  _fetchContentfulDeliveryPage,
  ["contentful-delivery-page"],
  { tags: ["contentful-delivery-page"] }
);

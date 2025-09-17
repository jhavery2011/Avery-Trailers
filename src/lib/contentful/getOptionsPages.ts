// lib/contentful/getOptionsPages.ts
import { Entry, EntrySkeletonType } from "contentful";
import { unstable_cache } from "next/cache";
import client from "./client";

// ------------------
// Image Asset Skeleton (for typing reference only)
// ------------------
interface ImageAssetSkeleton extends EntrySkeletonType {
  contentTypeId: "asset";
  fields: {
    file: { url: string };
  };
}

// ------------------
// Option skeleton (Contentful shape)
// ------------------
export interface OptionSkeleton extends EntrySkeletonType {
  contentTypeId: "optionsPageOptions";
  fields: {
    title: string;
    images?: Entry<ImageAssetSkeleton>[];
    youtubeVideoUrls?: string[];
    shortDescription?: string;
    featuresList?: string[];
    sizingPricingList?: string[];
  };
}

// ------------------
// Options page skeleton (Contentful shape)
// ------------------
export interface OptionsPageSkeleton extends EntrySkeletonType {
  contentTypeId: "optionsPage";
  fields: {
    title: string;
    heroImage?: Entry<ImageAssetSkeleton>;
    images?: Entry<ImageAssetSkeleton>[];
    youtubeVideoUrls?: string[];
    options?: Entry<OptionSkeleton>[];
    slug: string;
  };
}

// ------------------
// Cleaned types you want to consume in components
// ------------------
export interface OptionPageOption {
  title: string;
  images: string[];
  youtubeVideoUrls: string[];
  shortDescription?: string;
  featuresList: string[];
  sizingPricingList: string[];
}

export interface OptionsPageData {
  title: string;
  heroImageUrl?: string;
  imageUrls: string[];
  youtubeVideoUrls: string[];
  options: OptionPageOption[];
  slug: string;
}

// ------------------
// Small runtime helpers / type guards
// ------------------
function isObject(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null;
}

function hasFields(x: unknown): x is { fields: unknown } {
  return isObject(x) && "fields" in x;
}

function safeString(v: unknown): string {
  return typeof v === "string" ? v : String(v ?? "");
}

function getImageUrlFromUnknown(asset: unknown): string | undefined {
  if (!hasFields(asset)) return undefined;
  const fields = (asset as any).fields;
  const file = fields?.file;
  if (file && typeof file.url === "string") return "https:" + file.url;
  return undefined;
}

function ensureStringArray(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v.map((i) => (typeof i === "string" ? i : String(i))).filter(Boolean);
}

// ------------------
// Fetch + normalize
// ------------------
export async function _fetchOptionsPages(): Promise<OptionsPageData[] | null> {
  const res = await client.getEntries<OptionsPageSkeleton>({
    content_type: "optionsPage",
  });

  if (!res?.items?.length) return null;

  // treat items as unknown[] and normalise carefully
  const rawItems: unknown[] = res.items as unknown[];

  const pages: OptionsPageData[] = rawItems.map((raw): OptionsPageData => {
    const entry = raw as unknown;

    const fields = hasFields(entry) ? (entry as any).fields : {};

    const title = safeString(fields.title ?? "");
    const heroImageUrl = getImageUrlFromUnknown(fields.heroImage) ?? undefined;

    const imageUrls = Array.isArray(fields.images)
      ? ((fields.images as unknown[])
          .map((img) => getImageUrlFromUnknown(img))
          .filter(Boolean) as string[])
      : [];

    const youtubeVideoUrls = ensureStringArray(fields.youtubeVideoUrls);

    // Normalize nested options safely
    const rawOptions = Array.isArray(fields.options)
      ? (fields.options as unknown[])
      : [];

    const cleanOptions: OptionPageOption[] = rawOptions.map(
      (optRaw): OptionPageOption => {
        const optFields = hasFields(optRaw) ? (optRaw as any).fields : {};

        const title = safeString(optFields.title ?? "");
        const images = Array.isArray(optFields.images)
          ? ((optFields.images as unknown[])
              .map((img) => getImageUrlFromUnknown(img))
              .filter(Boolean) as string[])
          : [];
        const youtubeVideoUrls = ensureStringArray(optFields.youtubeVideoUrls);
        const shortDescription =
          typeof optFields.shortDescription === "string"
            ? optFields.shortDescription
            : undefined;
        const featuresList = Array.isArray(optFields.featuresList)
          ? optFields.featuresList.map(String)
          : [];
        const sizingPricingList = Array.isArray(optFields.sizingPricingList)
          ? optFields.sizingPricingList.map(String)
          : [];

        return {
          title,
          images,
          youtubeVideoUrls,
          shortDescription,
          featuresList,
          sizingPricingList,
        };
      }
    );

    return {
      title,
      heroImageUrl,
      imageUrls,
      youtubeVideoUrls,
      options: cleanOptions,
      slug: safeString(fields.slug ?? ""),
    };
  });

  return pages;
}

// ------------------
// Cached wrapper + helper
// ------------------
export const getOptionsPages = unstable_cache(
  _fetchOptionsPages,
  ["contentful-options-pages"],
  {
    tags: ["contentful-options-pages"],
  }
);

export async function getOptionsPageBySlug(
  slug: string
): Promise<OptionsPageData | null> {
  const pages = await getOptionsPages();
  if (!pages) return null;
  return pages.find((p) => p.slug === slug) ?? null;
}

import client from "@/lib/contentful/client";
import { Entry, EntrySkeletonType } from "contentful";
import CTAAnimatedContent from "./CTAAnimatedContent";

interface ImageAssetSkeleton extends EntrySkeletonType {
  fields: {
    file: {
      url: string;
    };
  };
  contentTypeId: "asset";
}

export interface CTASectionSkeleton extends EntrySkeletonType {
  fields: {
    title: string;
    subtitle: string;
    primaryCtaText: string;
    primaryCtaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
    backgroundImage: Entry<ImageAssetSkeleton> | undefined;
  };
  contentTypeId: "ctaSection";
}

export const revalidate = false;

export default async function CTASection() {
  const res = await client.getEntries<CTASectionSkeleton>({
    content_type: "ctaSection",
    limit: 1,
    include: 1,
  });

  const section = res.items[0];
  if (!section) return null;

  const {
    title,
    subtitle,
    primaryCtaText,
    primaryCtaLink,
    secondaryCtaText,
    secondaryCtaLink,
    backgroundImage,
  }: CTASectionSkeleton["fields"] = section.fields;

  // Safely build normalized URL, fallback to empty string if missing
  const image = backgroundImage as Entry<ImageAssetSkeleton> | undefined;

  const normalizedUrl = image?.fields?.file?.url
    ? "https:" + image.fields.file.url
    : "";

  return (
    <CTAAnimatedContent
      title={title}
      subtitle={subtitle}
      primaryCtaText={primaryCtaText}
      primaryCtaLink={primaryCtaLink}
      secondaryCtaText={secondaryCtaText}
      secondaryCtaLink={secondaryCtaLink}
      backgroundImageUrl={normalizedUrl}
    />
  );
}

// lib/utils/metadata.ts
import type { Metadata } from "next";

interface BuildMetadataProps {
  title: string;
  description?: string;
  ogImage?: string;
}

export function buildMetadata({
  title,
  description = "",
  ogImage,
}: BuildMetadataProps): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: ogImage ? [{ url: ogImage }] : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
  };
}

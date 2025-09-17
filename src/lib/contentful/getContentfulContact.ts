import { Entry, EntrySkeletonType } from "contentful";
import { assertHasSysId } from "../utils/utils";
import client from "./client";
import { unstable_cache } from "next/cache";

// Image Asset Skeleton
interface ImageAssetSkeleton extends EntrySkeletonType {
  contentTypeId: "asset";
  fields: {
    file: {
      url: string;
    };
  };
}

// Contact Us Skeleton (updated: contact info fields are now inline)
export interface ContactUsSkeleton extends EntrySkeletonType {
  contentTypeId: "contactUs";
  fields: {
    entryTitle: string;
    title: any; // Rich Text Document
    subtitle: string;
    heroImage?: Entry<ImageAssetSkeleton>;
    businessLegalName: string;
    businessRegularName?: string;
    streetAddress: string;
    googleMapsLink: string;
    phoneNumber: string;
    primaryContactEmail: string;
  };
}

export interface ContactInfoData {
  title: any;
  subtitle: string;
  heroImageUrl: string;
  businessLegalName: string;
  businessRegularName?: string;
  streetAddress: string;
  googleMapsLink: string;
  phoneNumber: string;
  primaryContactEmail: string;
}

export async function _fetchContentfulContact(): Promise<ContactInfoData | null> {
  const res = await client.getEntries<ContactUsSkeleton>({
    content_type: "contactUs",
    limit: 1,
  });

  const contactEntry = res.items[0];
  if (!contactEntry) return null;

  const {
    title,
    subtitle,
    heroImage,
    businessLegalName,
    businessRegularName,
    streetAddress,
    googleMapsLink,
    phoneNumber,
    primaryContactEmail,
  } = contactEntry.fields;

  // Prepare hero image
  let heroImageUrl = "";
  if (heroImage) {
    const imageEntry = heroImage as Entry<ImageAssetSkeleton>;
    assertHasSysId(imageEntry);
    heroImageUrl = imageEntry.fields?.file?.url
      ? "https:" + imageEntry.fields.file.url
      : "";
  }

  return {
    title,
    subtitle,
    heroImageUrl,
    businessLegalName,
    businessRegularName,
    streetAddress,
    googleMapsLink,
    phoneNumber,
    primaryContactEmail,
  };
}

// Export the cached version
export const getContentfulContact = unstable_cache(
  _fetchContentfulContact,
  ["contentful-contact"],
  {
    tags: ["contentful-contact"],
  }
);

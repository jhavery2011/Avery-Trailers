// lib/contentful/getContentfulSheds.ts
import { Entry } from "contentful";
import { unstable_cache } from "next/cache";
import client from "./client"; // delivery API client

export type ContentfulShed = {
  id: string;
  shedId: number;
  shedTitle: string;
  youtubeVideoUrls?: string[];
  addons?: Entry[];
};

type RawShed = {
  fields: {
    shedId: number;
    shedTitle: string;
    youtubeVideoUrls?: string[];
    addons?: Entry[]; // linked modelOption entries
  };
  sys: {
    id: string;
    publishedVersion?: number;
  };
};

async function _fetchContentfulSheds(): Promise<ContentfulShed[]> {
  const res = await client.getEntries({
    content_type: "shed",
    include: 2, // include linked assets if any
    limit: 1000,
  });

  if (!res.items.length) return [];

  return res.items.map((item: Entry<any>) => {
    const shed = item as unknown as RawShed;

    return {
      id: shed.sys.id,
      shedId: shed.fields.shedId,
      shedTitle: shed.fields.shedTitle,
      youtubeVideoUrls: shed.fields.youtubeVideoUrls,
      addons: shed.fields.addons,
    };
  });
}

// Cached version for performance
export const getContentfulSheds = unstable_cache(
  _fetchContentfulSheds,
  ["contentful-sheds"],
  { tags: ["contentful-sheds"] }
);

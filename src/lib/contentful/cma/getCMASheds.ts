import { ModelOption } from "../getContentfulModels";
import managementClient from "./managementClient";

// Shed Entry Skeleton
export type ContentfulShedEntry = {
  id: string;
  shedTitle: string;
  shedId: number;
  youtubeVideoUrls: string[];
  addons?: ModelOption[];
  archived: boolean;
  publishedVersion?: number;
};

type RawCMAShed = {
  sys: {
    id: string;
    archivedAt?: string;
    publishedVersion?: number;
  };
  fields: {
    shedTitle: { "en-US": string };
    shedId: { "en-US": number };
    youtubeVideoUrls?: string[];
    addons?: ModelOption[];
  };
};

export async function getCMASheds(): Promise<ContentfulShedEntry[]> {
  // Fetch all shed entries from Contentful CMA
  const res = await managementClient.entry.getMany({
    query: { content_type: "shed", limit: 1000 },
  });

  if (!res.items.length) return [];

  // Map CMA entries into our typed array
  return res.items.map((entry) => {
    const shed = entry as unknown as RawCMAShed;
    return {
      id: shed.sys.id,
      shedTitle: shed.fields.shedTitle["en-US"],
      shedId: shed.fields.shedId["en-US"],
      youtubeVideoUrls: shed.fields.youtubeVideoUrls || [],
      addons: shed.fields.addons,
      archived: Boolean(shed.sys.archivedAt),
      publishedVersion: shed.sys.publishedVersion,
    };
  });
}

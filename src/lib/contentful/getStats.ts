import { Entry, EntrySkeletonType } from "contentful";
import client from "./client";
import { unstable_cache } from "next/cache";

interface StatsSection {
  title: string;
  subtitle?: string;
  statsItems: Entry<StatItemSkeleton>[];
}

interface StatItemSkeleton extends EntrySkeletonType {
  contentTypeId: "statItem";
  fields: {
    label: string;
    value: string;
    iconName: string;
  };
}

interface HomepageStatsSkeleton extends EntrySkeletonType {
  contentTypeId: "homepageStatsSection";
  fields: {
    title: string;
    subtitle?: string;
    statsItems: Entry<StatItemSkeleton>[]; // wrapped in Entry
  };
}

async function _fetchStatsSection(): Promise<StatsSection | null> {
  const res = await client.getEntries<HomepageStatsSkeleton>({
    content_type: "homepageStatsSection",
  });

  const statsEntry = res.items[0];
  if (!statsEntry) return null;

  const { title, subtitle } = statsEntry.fields;

  const statsItems = statsEntry.fields.statsItems as Entry<StatItemSkeleton>[];

  return {
    title,
    subtitle,
    statsItems,
  };
}

export const getStatsSection = unstable_cache(_fetchStatsSection, ["stats"], {
  tags: ["stats"],
});

import { unstable_cache } from "next/cache";
import { assertHasSysId } from "../utils/utils";
import client from "./client";

export type HeroContent = {
  title: string;
  subtitle?: string;
  backgroundUrl?: string;
};

// Define a helper type for the fields we actually expect
type HeroFields = {
  title: string;
  subtitle?: string;
  backgroundImage?: { sys: { id: string } } | null;
};

async function _fetchHeroContent(
  entryTitle: string
): Promise<HeroContent | null> {
  const res = await client.getEntries({
    content_type: "heroContent",
    "fields.entryTitle": entryTitle,
    limit: 1,
  });

  const hero = res.items[0]?.fields as HeroFields | undefined;
  if (!hero) return null;

  let backgroundUrl: string | undefined = undefined;

  if (hero.backgroundImage) {
    const bgImage = hero.backgroundImage;
    if (bgImage.sys?.id) {
      assertHasSysId(bgImage);
      const bgAsset = res.includes?.Asset?.find(
        (asset) => asset.sys.id === bgImage.sys.id
      );
      backgroundUrl = bgAsset?.fields?.file?.url
        ? "https:" + bgAsset.fields.file.url
        : "";
    }
  }

  return {
    title: hero.title,
    subtitle: hero.subtitle,
    backgroundUrl,
  };
}

// Factory that returns a cached function for a specific entry
export default function getHeroContent(entryTitle: string) {
  const cacheTag = generateCacheTag(entryTitle);

  return unstable_cache(
    () => _fetchHeroContent(entryTitle),
    [entryTitle], // cache key
    { tags: [cacheTag] } // fixed tag for this entry
  );
}

// Generate Cache Tags for the getHeroContent.ts in /contentful
export function generateCacheTag(title: string) {
  return (
    "heroContent:" +
    title
      .replace(/[^a-zA-Z0-9 ]/g, "") // remove special chars
      .split(" ")
      .map((word, index) =>
        index === 0
          ? word.toLowerCase()
          : word.charAt(0).toUpperCase() + word.slice(1).toLocaleLowerCase()
      )
      .join("")
  );
}

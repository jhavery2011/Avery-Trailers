import { unstable_cache } from "next/cache";
import { assertHasSysId } from "../utils/utils";
import client from "./client";
import { Document } from "@contentful/rich-text-types";

export interface HomepageHero {
  title?: Document; // rich text
  subheading?: string;
  backgroundUrl?: string;
  ctaText?: string;
  ctaLink?: string;
  cta2Text?: string;
  cta2Link?: string;
  ourProcessYoutubeVideoUrls?: string[];
}

async function _fetchHomepageHero(): Promise<HomepageHero> {
  const res = await client.getEntries({
    content_type: "homepageHero",
    limit: 1,
  });

  const hero = res.items[0]?.fields;

  let backgroundUrl: string | undefined;
  if (hero.background) {
    assertHasSysId(hero.background);
    const backgroundId = hero.background.sys.id;

    const imageAsset = res.includes?.Asset?.find((asset) => {
      assertHasSysId(asset);
      return asset.sys.id === backgroundId;
    });

    if (imageAsset && imageAsset.fields?.file?.url) {
      backgroundUrl = "https:" + imageAsset.fields.file.url;
    } else {
      backgroundUrl = undefined;
    }
  }

  return {
    title: hero.title as Document,
    subheading: hero.subheading as string,
    backgroundUrl,
    ctaText: hero.ctaText as string,
    ctaLink: hero.ctaLink as string,
    cta2Text: hero.cta2Text as string,
    cta2Link: hero.cta2Link as string,
    ourProcessYoutubeVideoUrls: hero.ourProcessYoutubeVideoUrls as
      | string[]
      | undefined,
  };
}

export const getHomepageHero = unstable_cache(
  _fetchHomepageHero,
  ["homepageHero"],
  {
    tags: ["homepageHero"],
  }
);

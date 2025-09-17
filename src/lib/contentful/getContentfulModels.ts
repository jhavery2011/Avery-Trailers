import { unstable_cache } from "next/cache";
import client from "./client";
import { Asset, Entry } from "contentful";

export type ModelOption = {
  optionTitle: string;
  optionDescription: string;
  optionImages: string[];
};

export type ContentfulModel = {
  modelId: number;
  modelName: string;
  modelImageUrls: string[];
  fullDescription?: string;
  shortDescription?: string;
  features?: string[];
  options: ModelOption[];
  modelYoutubeVideoUrls: string[];
  modelOptionsPageSlug: string;
};

type RawModel = {
  contentTypeId: string;
  fields: {
    modelName: string;
    modelId: number;
    images?: Asset[];
    fullDescription?: string;
    shortDescription?: string;
    features?: string[];
    options?: Entry<any>[];
    youtubeVideoUrls?: string[];
    modelOptionsPage: Entry;
  };
};

function extractAssetUrls(assets: Asset[] = []): string[] {
  return assets
    .map((asset) => {
      const url = asset?.fields?.file?.url;
      return url ? `https:${url}` : null;
    })
    .filter(Boolean) as string[];
}

function resolveOptions(
  optionRefs: Entry<any>[] = [],
  entries: Entry<any>[] = []
): ModelOption[] {
  return optionRefs
    .map((optRef) => entries.find((entry) => entry.sys.id === optRef.sys.id))
    .filter(Boolean)
    .map((optionEntry) => ({
      optionTitle: String(optionEntry!.fields.optionTitle ?? ""), // force string
      optionDescription: String(optionEntry!.fields.optionDescription ?? ""),
      optionImages: extractAssetUrls(
        optionEntry!.fields.optionImages as Asset[]
      ),
    }));
}

async function _fetchContentfulModels() {
  // Fetch the single modelList entry with linked models & assets
  const res = await client.getEntries({
    content_type: "modelList",
    limit: 1,
    include: 3, // Ensures linked models and assets are included
  });

  if (!res.items.length) return [];

  const modelListEntry = res.items[0];
  const orderedModels = (modelListEntry.fields.models || []) as Entry[];

  return orderedModels
    .map((modelRef) => {
      const model = res.includes?.Entry?.find(
        (entry) => entry.sys.id === modelRef.sys.id
      ) as RawModel | undefined;

      if (!model) return null;

      // Extract all image URLs from the images array
      const modelImageUrls = extractAssetUrls(model.fields.images);

      // Resolve linked Model Options (This is NOT the model options PAGE!)
      const resolvedOptions = resolveOptions(
        model.fields.options,
        res.includes?.Entry || []
      );

      // Resolve linked modelOptionsPage slug
      const optionsPageEntry = model.fields.modelOptionsPage
        ? res.includes?.Entry?.find(
            (entry) => entry.sys.id === model.fields.modelOptionsPage?.sys.id
          )
        : undefined;

      return {
        modelId: model.fields.modelId,
        modelName: model.fields.modelName,
        modelImageUrls,
        fullDescription: model.fields.fullDescription,
        shortDescription: model.fields.shortDescription,
        features: model.fields.features,
        options: resolvedOptions,
        modelYoutubeVideoUrls: model.fields.youtubeVideoUrls,
        modelOptionsPageSlug: optionsPageEntry?.fields?.slug?.toString(),
      };
    })
    .filter(Boolean) as ContentfulModel[];
}

// Export the cached version
export const getContentfulModels = unstable_cache(
  _fetchContentfulModels,
  ["contentful-models"], // Cache tag key
  {
    tags: ["contentful-models"],
  }
);

import {
  ContentfulModel,
  getContentfulModels,
} from "../contentful/getContentfulModels";
import { Model } from "../types/models";
import { Shed } from "../types/sheds";
import { getShedSuiteBuildingModels, getShedSuiteSheds } from "./shedsuite";

export type MergedModel = {
  shedSuiteModel: Model;
  contentfulModel: ContentfulModel;
  inStock: boolean;
};

export async function getMergedModels(): Promise<MergedModel[]> {
  const [shedSuiteModels, shedGroups, contentfulModels] = await Promise.all([
    getShedSuiteBuildingModels(),
    getShedSuiteSheds(),
    getContentfulModels(),
  ]);

  // Flatten all sheds into a single list
  const allSheds: Shed[] = shedGroups.flatMap((group) => group.sheds);

  return contentfulModels
    .map((cf) => {
      // Find the corresponding ShedSuite model by ID
      const shedSuiteModel = shedSuiteModels.find(
        (ss) => ss.id === cf?.modelId
      );
      if (!shedSuiteModel) {
        console.warn(
          `No Shed Suite model found for Contentful model: ${cf?.modelName} (Shed Suite ID: ${cf?.modelId})`
        );
        return null;
      }

      // Find all sheds that belong to this model by comparing shed.model string
      const relatedSheds = allSheds.filter(
        (shed) => shed.model.trim() === shedSuiteModel.name.trim()
      );

      return {
        shedSuiteModel,
        contentfulModel: {
          modelId: cf?.modelId,
          modelImageUrls: cf?.modelImageUrls || [],
          fullDescription: cf?.fullDescription,
          shortDescription: cf?.shortDescription,
          features: cf?.features,
          options: cf?.options || [],
          modelYoutubeVideoUrls: cf?.modelYoutubeVideoUrls || [],
          modelOptionsPageSlug: cf?.modelOptionsPageSlug,
        },
        inStock: relatedSheds.length > 0,
      };
    })
    .filter(Boolean) as MergedModel[];
}

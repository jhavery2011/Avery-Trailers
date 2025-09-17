import { getContentfulDealers } from "../contentful/getContentfulDealers";
import {
  ContentfulShed,
  getContentfulSheds,
} from "../contentful/getContentfulSheds";
import { MergedDealer } from "../types/dealers";
import { FlattenedShed } from "../types/sheds";
import { getShedSuiteSheds } from "./shedsuite";

export async function getFlattenedSheds(): Promise<FlattenedShed[]> {
  const [shedsData, contentfulSheds, contentfulDealers] = await Promise.all([
    getShedSuiteSheds(), // already includes modelId & vinName
    getContentfulSheds(),
    getContentfulDealers(),
  ]);

  const publishedShedIds = new Set(contentfulSheds.map((s) => s.shedId));
  const contentfulDealersMap = Object.fromEntries(
    contentfulDealers.map((d) => [d.dealerId, d])
  );
  const contentfulShedsMap = new Map<number, ContentfulShed>();
  contentfulSheds.forEach((cs) => contentfulShedsMap.set(cs.shedId, cs));

  const approvedSheds: FlattenedShed[] = shedsData
    .flatMap((group) =>
      group.sheds.map((shed) => {
        const mergedDealer: MergedDealer = {
          ...group.dealer,
          ...(contentfulDealersMap[group.dealer.dealer_id] && {
            contentfulName:
              contentfulDealersMap[group.dealer.dealer_id].dealerName,
            streetAddress:
              contentfulDealersMap[group.dealer.dealer_id].dealerAddress,
            googleMapsLink:
              contentfulDealersMap[group.dealer.dealer_id].googleMapsLink,
          }),
        };

        const contentful = contentfulShedsMap.get(shed.id);

        return {
          ...shed,
          dealer: mergedDealer,
          youtubeVideoUrls: contentful?.youtubeVideoUrls ?? [],
          addons: contentful?.addons ?? [],
          // modelId & vinName already come from getShedSuiteSheds
        };
      })
    )
    .filter((shed) =>
      // Only keep sheds that exist in Contentful
      publishedShedIds.has(shed.id)
    );

  return approvedSheds;
}

export function filterShedsByModel(
  sheds: FlattenedShed[],
  modelName: string
): FlattenedShed[] {
  return sheds.filter((shed) => shed.model === modelName);
}

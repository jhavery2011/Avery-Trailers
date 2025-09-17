import { getContentfulDealers } from "../contentful/getContentfulDealers";
import { MergedDealer } from "../types/dealers";
import { getShedSuiteDealers } from "./shedsuite";

export async function getDealers(): Promise<MergedDealer[]> {
  // Fetch data from both sources in parallel
  const [shedSuiteDealers, contentfulDealers] = await Promise.all([
    getShedSuiteDealers(),
    getContentfulDealers(),
  ]);

  // Create a lookup map for contentful dealers keyed by dealerId
  const contentfulMap = new Map(contentfulDealers.map((d) => [d.dealerId, d]));

  // Filter & merge contentful data into the ShedSuite dealers
  return shedSuiteDealers
    .filter((dealer) => contentfulMap.has(dealer.dealer_id))
    .map((dealer) => {
      const contentful = contentfulMap.get(dealer.dealer_id);

      return {
        ...dealer,
        contentfulName: contentful?.dealerName,
        streetAddress: contentful?.dealerAddress,
        googleMapsLink: contentful?.googleMapsLink,
        description: contentful?.description,
        youtubeVideoUrls: contentful?.youtubeVideoUrls,
        heroBackground: contentful?.heroBackground,
        profilePic: contentful?.profilePic,
      };
    });
}

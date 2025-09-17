import { unstable_cache } from "next/cache";
import client from "./client";

export type Discount = {
  discountTitle: string;
  discountPercentage: number;
  discountActive: boolean;
};

async function _fetchContentfulDiscount(): Promise<Discount | null> {
  try {
    const res = await client.getEntries({
      content_type: "discount",
      limit: 1,
    });

    if (!res.items.length) return null;

    const discount = res.items[0].fields as Discount;

    // Only return if active
    if (!discount.discountActive) return null;

    return discount;
  } catch (error) {
    console.error("Error fetching discount from Contentful:", error);
    return null;
  }
}

// Export cached version with a tag so we can revalidate via webhook
export const getContentfulDiscount = unstable_cache(
  _fetchContentfulDiscount,
  ["contentful-discount"], // cache key
  {
    tags: ["contentful-discount"], // for revalidation
  }
);

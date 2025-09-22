// components/ShedCard.tsx

import ProductCard from "@/components/ui/ProductCard";
import { Discount } from "@/lib/contentful/types/Discount";
import { Trailer } from "@/lib/contentful/types/Trailer";

import { getRealPrice, parseSizePrice } from "@/lib/utils/utils";
import { Truck } from "lucide-react";

type TrailerCardProps = {
  trailer: Trailer;
  fallbackImageUrl?: string | null;
  isAtHomeDealer?: boolean;
  discount?: Discount | null;
};

export default function TrailerCard({
  trailer,
  fallbackImageUrl,
  isAtHomeDealer = false,
  discount,
}: TrailerCardProps) {
  const imageUrl = trailer.images[0] || fallbackImageUrl;
  const isFallbackImage = imageUrl === fallbackImageUrl;

  // Organize the pricing
  const parsed = parseSizePrice(trailer.sizePrice);
  if (!parsed) return null;

  const { price } = parsed;

  if (price === undefined)
    throw new Error(`Trailer ${trailer.title} is missing price`);

  const realPrice = discount?.discountActive
    ? getRealPrice(price, discount.discountPercent)
    : null;

  return (
    <ProductCard
      title={`#${trailer.vinNumber} - ${trailer.title}`}
      href={`/shop/stock/${trailer.vinNumber}`}
      imageUrl={imageUrl}
      cta={"Details"}
      badge={{
        text: "Ready to Ship!",
        icon: <Truck className="w-4 h-4" />,
        colorClass: "bg-green-600",
      }}
      isFallbackImage={isFallbackImage}
      fallbackTag="Default Photo"
      discount={discount}
      isAtHomeDealer={isAtHomeDealer}
      description={
        <>
          <p>
            Cash Price:{" "}
            {realPrice ? (
              <>
                <span className="line-through decoration-dark-gray text-gray-400 mr-2">
                  ${realPrice.toLocaleString()}
                </span>
                <span className="text-green-600 font-bold">
                  ${Math.ceil(price).toLocaleString()}
                </span>
              </>
            ) : (
              <span>${Math.ceil(price).toLocaleString()}</span>
            )}
            +tax
          </p>
          <p>
            Dealer: {trailer.dealer.dealerShortName}
            <br />
            {trailer.dealer.city}, {trailer.dealer.state}
          </p>

          {/* {shed.min_rto_price > 0 && shed.max_rto_terms > 0 && (
            <p className="mt-2 text-md text-black">
              Starting at{" "}
              <span className="underline-accent-sm">
                ${shed.min_rto_price.toLocaleString()}+tax/month!
              </span>
            </p>
          )} */}
        </>
      }
    />
  );
}

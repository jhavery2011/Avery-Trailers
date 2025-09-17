// components/ShedCard.tsx

import ProductCard from "@/components/ui/ProductCard";
import { Discount } from "@/lib/contentful/getDiscount";
import { FlattenedShed } from "@/lib/types/sheds";
import { getRealPrice } from "@/lib/utils/utils";
import { Truck } from "lucide-react";

type ShedCardProps = {
  shed: FlattenedShed;
  fallbackImageUrl?: string | null;
  isAtHomeDealer?: boolean;
  discount?: Discount | null;
};

export default function ShedCard({
  shed,
  fallbackImageUrl,
  isAtHomeDealer = false,
  discount,
}: ShedCardProps) {
  const imageUrl = shed.images_urls?.[0] || fallbackImageUrl;
  const isFallbackImage = imageUrl === fallbackImageUrl;

  // Organize the pricing
  const price = shed.cash_price;
  const realPrice = discount?.discountActive
    ? getRealPrice(price, discount.discountPercentage)
    : null;

  return (
    <ProductCard
      title={`${shed.vinName}`}
      href={`/shop/stock/${shed.id}`}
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
                  ${Math.ceil(shed.cash_price).toLocaleString()}
                </span>
              </>
            ) : (
              <span>${Math.ceil(shed.cash_price).toLocaleString()}</span>
            )}
            +tax
          </p>
          <p>
            Dealer: {shed.dealer.contentfulName}
            <br />
            {shed.dealer.city}, {shed.dealer.state}
          </p>

          {shed.min_rto_price > 0 && shed.max_rto_terms > 0 && (
            <p className="mt-2 text-md text-black">
              Starting at{" "}
              <span className="underline-accent-sm">
                ${shed.min_rto_price.toLocaleString()}+tax/month!
              </span>
            </p>
          )}
        </>
      }
    />
  );
}

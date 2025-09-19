import { getSingleContentful } from "@/lib/contentful/getContentful";
import { Discount } from "@/lib/contentful/types/Discount";
import { getDiscountedPrice } from "@/lib/utils/utils";
import React from "react";

type Variation = {
  width: number;
  length: number;
  price: number;
  option?: string;
};

type Props = {
  variations: Variation[];
};

const PriceTable: React.FC<Props> = async ({ variations }) => {
  // Fetch discount
  const discount: Discount | null = await getSingleContentful<Discount>(
    "discount"
  );

  // Group variations by width
  const groupedByWidth = variations.reduce<Record<number, Variation[]>>(
    (acc, variation) => {
      if (!acc[variation.width]) acc[variation.width] = [];
      acc[variation.width].push(variation);
      return acc;
    },
    {}
  );

  // Sort widths ascending and lengths ascending per group
  const sortedWidths = Object.keys(groupedByWidth)
    .map(Number)
    .sort((a, b) => a - b);

  sortedWidths.forEach((width) => {
    groupedByWidth[width].sort((a, b) => a.length - b.length);
  });

  return (
    <section className="max-w-full mb-24">
      <div className="flex flex-wrap items-center justify-center mb-6 gap-3">
        <h2 className="text-center text-4xl font-bold">Sizing and Prices</h2>
        {discount?.discountActive && (
          <span className="bg-accent-heavy-yellow font-heading text-black font-semibold px-3 py-1 rounded-full text-sm">
            Ask about {discount.discountPercent}% off!
          </span>
        )}
      </div>

      <div
        className="
          flex flex-wrap justify-center gap-6
        "
        style={{ width: "100%" }}
      >
        {sortedWidths.map((width) => (
          <div
            key={width}
            className="bg-white/15 rounded-md shadow-sm border border-gray-200 flex-col"
            style={{
              flex: "1 1 calc(50% - 0.75rem)",
              minWidth: 140, // ensures some minimum width per card
              maxWidth: 280, // max width so they don't get too wide
            }}
          >
            {/* Width header */}
            <div className="border-b border-gray-300 py-3 px-4 text-center text-2xl font-semibold font-heading bg-light-blue/30 text-dark-gray">
              {width}&apos; wide
            </div>

            {/* Variation rows */}
            <table className="w-full border-collapse table-fixed">
              <tbody>
                {groupedByWidth[width].map(
                  ({ width, length, price, option }, idx) => {
                    const discountedPrice = getDiscountedPrice(
                      price,
                      discount?.discountPercent
                    );
                    return (
                      <tr
                        key={idx}
                        className="
                      even:bg-white/30 
                      hover:bg-light-blue/10
                      transition-colors duration-200
                      cursor-default
                    "
                      >
                        <td className="py-2 px-2 text-center whitespace-nowrap w-1/2">{`${width}' x ${length}' ${
                          option ? ` ${option}` : ""
                        }`}</td>
                        <td className="py-2 px-2 text-center whitespace-nowrap w-1/2">
                          {discountedPrice ? (
                            <span className="flex flex-col items-center">
                              <span className="line-through decoration-dark-gray text-gray-400">
                                ${Math.ceil(price).toLocaleString()}
                              </span>
                              <span className="text-green-600 font-semibold">
                                ${discountedPrice.toLocaleString()}
                              </span>
                            </span>
                          ) : (
                            `$${Math.ceil(price).toLocaleString()}`
                          )}
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PriceTable;

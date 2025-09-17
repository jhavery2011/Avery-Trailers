import ImageCarousel from "@/components/ui/ImageCarousel/ImageCarousel";
import { OptionPageOption } from "@/lib/contentful/getOptionsPages";
import { CircleCheckBig } from "lucide-react";
import OptionPricingTable from "./OptionPricingTable";

export interface OptionBlockProps {
  option: OptionPageOption;
  reverse?: boolean;
}

export default function OptionBlock({
  option,
  reverse = false,
}: OptionBlockProps) {
  const {
    title,
    images = [],
    youtubeVideoUrls = [],
    shortDescription,
    featuresList = [],
    sizingPricingList = [],
  } = option;

  return (
    <section className="pb-16 border-b-1 border-black/10 last:border-b-0">
      <div
        className={`flex flex-col md:flex-row items-start gap-12 ${
          reverse ? "md:flex-row-reverse" : ""
        }`}
      >
        {/* ImageCarousel */}
        <div className="w-full md:w-1/2">
          <ImageCarousel images={images} videos={youtubeVideoUrls} />
        </div>

        {/* Text Content */}
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <h2 className="text-3xl font-bold">{title}</h2>
          {shortDescription && (
            <p className="text-lg text-dark-gray mb-4">{shortDescription}</p>
          )}

          {featuresList.length > 0 && (
            <div className="mb-5">
              <ul className="flex flex-wrap gap-3">
                {featuresList.map((feature: string, i: number) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 bg-light-blue/10 text-dark-gray px-3 py-2 rounded-full"
                  >
                    <CircleCheckBig className="w-4 h-4 text-main-blue" />
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {sizingPricingList.length > 0 && (
            <OptionPricingTable items={sizingPricingList || []} />
          )}
        </div>
      </div>
    </section>
  );
}

// components/ProductCard.tsx
import Card from "@/components/ui/Card";
import { ArrowRightIcon, MapPinHouse } from "lucide-react";
import Image from "next/image";
import { type ReactNode } from "react";
import Logo from "./Logo";
import UnderlineHover from "./text/UnderlineHover";
import { Discount } from "@/lib/contentful/types/Discount";

type ProductCardProps = {
  title: string;
  href: string;
  imageUrl?: string | null;
  cta?: string | null;
  showArrow?: boolean;
  subtitle?: string | null;
  description?: React.ReactNode | null;
  badge?: {
    text: string;
    icon?: ReactNode;
    colorClass?: string; // Tailwind class for background
  };
  isFallbackImage?: boolean;
  fallbackTag?: React.ReactNode;
  discount?: Discount | null;
  isAtHomeDealer?: boolean;
};

export default function ProductCard({
  title,
  href,
  imageUrl,
  cta,
  badge,
  showArrow = true,
  subtitle,
  description,
  isFallbackImage,
  fallbackTag,
  discount,
  isAtHomeDealer,
}: ProductCardProps) {
  return (
    <a href={href}>
      <Card className="cursor-pointer transition hover:shadow-lg ring-2 ring-light-blue hover:ring-main-blue h-full flex flex-col p-0 relative group/cta">
        {badge && (
          <div
            className={`absolute top-4 right-4 z-20 text-white text-xs font-semibold px-2.5 py-1.5 rounded-full shadow-md flex items-center gap-2 ${
              badge.colorClass || "bg-green-600"
            }`}
          >
            {badge.icon}
            {badge.text}
          </div>
        )}

        {imageUrl ? (
          <>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-md">
              <Image
                src={imageUrl}
                alt={title}
                fill
                className={`object-cover transition-opacity ${
                  isFallbackImage ? "opacity-50 grayscale" : ""
                }`}
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              {/* Optional fallback tag */}
              {isFallbackImage && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl font-semibold text-white">
                    {fallbackTag}
                  </span>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-md bg-gray-50">
            <div className="absolute inset-0 flex flex-col items-center justify-center ">
              <Logo className="w-[90%] h-[90%] max-w-full max-h-full opacity-5 text-dark-gray/50" />
              <span className="absolute text-4xl font-bold font-heading text-dark-gray/40">
                No Image
              </span>
            </div>
          </div>
        )}

        <div className="flex flex-col relative justify-between flex-grow p-4 space-y-3">
          {/* Discount tag */}
          {discount?.discountActive && (
            <span className=" bg-accent-heavy-yellow text-black font-heading px-4 py-2 rounded-full inline-flex flex-col items-center justify-center leading-tight mb-2 absolute right-3 sm:right-7 -top-13 shadow-md rotate-15">
              <span className="text-xl font-extrabold">
                {discount.discountPercent}%
              </span>
              <span className="text-[0.7rem] uppercase">off!</span>

              {/* little notch effect */}
              <span className="absolute -bottom-1.5 w-4 h-4 bg-accent-heavy-yellow rotate-45"></span>
            </span>
          )}
          <div>
            <h3 className="text-2xl font-semibold text-dark-gray mb-1">
              {title}
            </h3>
            {subtitle && (
              <div className="text-sm text-gray-600">{subtitle}</div>
            )}
            {description && (
              <div className="mt-2 text-sm text-gray-500 relative">
                {description}
              </div>
            )}
            {isAtHomeDealer && (
              <span
                className="right-3 bottom-3 absolute"
                aria-label="Home Dealer"
                title="Available at your Home Dealer"
              >
                <MapPinHouse className="w-16 h-16 text-main-blue/10" />
              </span>
            )}
          </div>
        </div>

        <div className="bg-light-blue flex items-center gap-1 text-sm font-medium justify-center p-2 text-dark-gray">
          <UnderlineHover className="flex items-center gap-2 group-hover/cta:after:w-full">
            <span>{cta}</span>
            {showArrow && <ArrowRightIcon className="w-4 h-4 inline" />}
          </UnderlineHover>
        </div>
      </Card>
    </a>
  );
}

import Card from "@/components/ui/Card";
import UnderlineHover from "@/components/ui/text/UnderlineHover";
import { Dealer } from "@/lib/contentful/types/Dealer";
import { formatPhoneNumber } from "@/lib/utils/utils";
import {
  ArrowRightIcon,
  MailIcon,
  MapPin,
  MapPinHouse,
  PhoneIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface DealerCardProps {
  dealer: Dealer;
  isClosest?: boolean; // optional prop to show badge
}

export default function DealerCard({
  dealer,
  isClosest = false,
}: DealerCardProps) {
  const initials = dealer.dealerShortName
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  return (
    <Card className="relative h-full flex flex-col group ring-2 ring-light-blue hover:ring-main-blue transition p-0 overflow-visible">
      {/* Background Image */}
      {dealer.heroBackground && (
        <Image
          src={dealer.heroBackground}
          alt={dealer.dealerShortName}
          fill
          className="object-cover absolute inset-0 opacity-2 group-hover:opacity-5 transition grayscale"
        />
      )}

      {isClosest && (
        <div className="absolute -top-4 right-4 z-20 text-black text-xs font-semibold px-2.5 py-1.5 rounded-full group-hover:ring-main-blue transition ring-light-blue ring-2 bg-accent-light-yellow flex items-center gap-2">
          <MapPinHouse className="w-5 h-5" />
          <span>Your Closest Dealer!</span>
        </div>
      )}

      {/* Content overlay */}
      <div className="relative z-10 p-5 flex flex-col flex-grow">
        {/* Avatar + Name */}
        <div className="flex items-center gap-x-4 mb-4">
          <Link
            href={`/dealers/${dealer.slug}`}
            className="flex items-center gap-4 hover:text-main-blue group/pfp"
          >
            {/* Avatar */}
            <div className="w-14 h-14 rounded-full bg-main-blue ring-2 ring-main-blue-dark text-white group-hover/pfp:text-accent-light-yellow flex items-center justify-center text-xl font-bold shrink-0 overflow-hidden">
              {dealer.profilePic ? (
                <Image
                  src={dealer.profilePic}
                  alt={`${dealer.dealerShortName} avatar`}
                  width={56}
                  height={56}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                initials
              )}
            </div>

            {/* Name */}
            <h3 className="text-md sm:text-xl font-semibold leading-tight">
              {dealer.dealerName}
            </h3>
          </Link>
        </div>

        <ul className="mt-3 text-sm text-gray-800 space-y-2">
          {dealer.phoneNumber && (
            <li className="items-center">
              <a
                href={`tel:${dealer.phoneNumber.replace(/\D/g, "")}`}
                className="flex w-fit items-center gap-2 hover:text-main-blue"
              >
                <PhoneIcon className="w-4 h-4 inline" />
                {formatPhoneNumber(dealer.phoneNumber)}
              </a>
            </li>
          )}
          {dealer.email && (
            <li className="flex items-center gap-2">
              <a
                href={`mailto:${dealer.email}`}
                className="flex w-fit items-center gap-2 hover:text-main-blue"
              >
                <MailIcon className="w-4 h-4" />
                {dealer.email}
              </a>
            </li>
          )}
          {dealer.streetAddress && (
            <li>
              <a
                href={dealer.googleMapsLink}
                className="text-sm flex w-fit items-start gap-2 hover:text-main-blue"
              >
                {/* Fixed-width icon column */}
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />

                {/* Flexible text container */}
                <span className="flex flex-wrap items-center gap-2">
                  <span>{dealer.streetAddress}</span>
                  <span className="text-xs">
                    {dealer.city}, {dealer.state}
                  </span>
                </span>
              </a>
            </li>
          )}
        </ul>
      </div>

      {/* Bottom CTA bar */}
      {dealer.slug && (
        <Link
          href={`/shop/stock?dealer=${dealer.slug}`}
          className="bg-light-blue p-2 text-sm font-medium text-dark-gray flex justify-center items-center gap-1 z-10 group/cta"
        >
          <UnderlineHover className=" items-center group-hover/cta:after:w-full">
            <span>View Stock by Dealer</span>
            <ArrowRightIcon className="w-4 h-4" />
          </UnderlineHover>
        </Link>
      )}
    </Card>
  );
}

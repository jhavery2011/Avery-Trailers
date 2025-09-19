// components/ShedAvailability.tsx
"use client";

import { useLocation } from "@/context/LocationContext";
import { Dealer } from "@/lib/contentful/types/Dealer";
import { getHomeDealer } from "@/lib/utils/location";
import { formatPhoneNumber } from "@/lib/utils/utils";
import { MapPinHouse } from "lucide-react";
import Link from "next/link";

interface TrailerAvailabilityProps {
  trailerDealer: Dealer;
  dealers: Dealer[];
}

export default function TrailerAvailability({
  trailerDealer,
  dealers,
}: TrailerAvailabilityProps) {
  const { userLocation, hasPreciseLocation } = useLocation();

  const homeDealer =
    hasPreciseLocation && userLocation
      ? getHomeDealer(dealers, userLocation)
      : null;

  const isHomeDealer = homeDealer?.slug === trailerDealer.slug;

  return (
    <div>
      <h3 className="text-2xl font-semibold mb-4 relative w-fit">
        Availability{" "}
        {isHomeDealer && (
          <span
            aria-label="Home Dealer"
            title="Check it out at your Home Dealer"
            className="absolute -right-1/2 -top-1/4"
          >
            <MapPinHouse className="w-10 h-10 text-light-blue/40" />
          </span>
        )}
      </h3>
      <ul className="space-y-2 text-dark-gray">
        <li>
          This item is at{" "}
          <Link
            href={`/dealers/${trailerDealer.slug}`}
            className="underline decoration-light-blue/50 hover:decoration-light-blue underline-offset-3"
          >
            {trailerDealer.dealerShortName} in {trailerDealer.city},{" "}
            {trailerDealer.state}
          </Link>
        </li>
        {/* Phone number link */}
        {trailerDealer.phoneNumber && (
          <li className="text-lg font-medium mt-4">
            Call:{" "}
            <a
              href={`tel:${formatPhoneNumber(
                trailerDealer.phoneNumber,
                "link"
              )}`}
              className="underline decoration-light-blue/50 hover:decoration-light-blue underline-offset-3 hover:text-main-blue"
            >
              {formatPhoneNumber(trailerDealer.phoneNumber, "display")}
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}

// components/ShedAvailability.tsx
"use client";

import { useLocation } from "@/context/LocationContext";
import { MergedDealer } from "@/lib/types/dealers";
import { getHomeDealer } from "@/lib/utils/location";
import { formatPhoneNumber } from "@/lib/utils/utils";
import { MapPinHouse } from "lucide-react";
import Link from "next/link";

interface ShedAvailabilityProps {
  shedDealer: MergedDealer;
  dealers: MergedDealer[];
}

export default function ShedAvailability({
  shedDealer,
  dealers,
}: ShedAvailabilityProps) {
  const { userLocation, hasPreciseLocation } = useLocation();

  const homeDealer =
    hasPreciseLocation && userLocation
      ? getHomeDealer(dealers, userLocation)
      : null;

  const isHomeDealer = homeDealer?.dealer_id === shedDealer.dealer_id;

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
            href={`/dealers/${shedDealer.dealer_id}`}
            className="underline decoration-light-blue/50 hover:decoration-light-blue underline-offset-3"
          >
            {shedDealer.contentfulName} in {shedDealer.city}, {shedDealer.state}
          </Link>
        </li>
        {/* Phone number link */}
        {shedDealer.phone && (
          <li className="text-lg font-medium mt-4">
            Call:{" "}
            <a
              href={`tel:${formatPhoneNumber(shedDealer.phone, "link")}`}
              className="underline decoration-light-blue/50 hover:decoration-light-blue underline-offset-3 hover:text-main-blue"
            >
              {formatPhoneNumber(shedDealer.phone, "display")}
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}

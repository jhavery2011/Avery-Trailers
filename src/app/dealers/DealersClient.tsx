"use client";

import { useLocation } from "@/context/LocationContext";
import type { MergedDealer } from "@/lib/types/dealers";
import { sortDealersByDistance } from "@/lib/utils/location";
import DealerCard from "./DealerCard";
import LocationButton from "@/components/ui/Button/LocationButton";

interface DealersClientProps {
  dealers: MergedDealer[];
}

export default function DealersClient({ dealers }: DealersClientProps) {
  const { userLocation, hasPreciseLocation } = useLocation();

  const sortedDealers = userLocation
    ? sortDealersByDistance(userLocation, dealers)
    : dealers;

  return (
    <>
      {!hasPreciseLocation && (
        <div className="mb-12 -mt-6">
          <LocationButton />
        </div>
      )}

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {sortedDealers.map((dealer, index) => (
          <DealerCard
            key={dealer.dealer_id}
            dealer={dealer}
            isClosest={index === 0 && !!(userLocation && hasPreciseLocation)}
          />
        ))}
      </div>
    </>
  );
}

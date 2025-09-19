"use client";

import LocationButton from "@/components/ui/Button/LocationButton";
import { useLocation } from "@/context/LocationContext";
import { Dealer } from "@/lib/contentful/types/Dealer";
import { sortDealersByDistance } from "@/lib/utils/location";
import { formatPhoneNumber } from "@/lib/utils/utils";
import { MapPinHouse, MapPinOff, Truck } from "lucide-react";
import Link from "next/link";

interface DealersSectionProps {
  dealers: Dealer[];
}

export default function DealersSection({ dealers }: DealersSectionProps) {
  const { userLocation, hasPreciseLocation, isFallback } = useLocation();

  // Compute nearest dealers dynamically only if ew have precise location
  const nearestDealers =
    hasPreciseLocation && userLocation
      ? sortDealersByDistance(userLocation, dealers)
      : [];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header with interactive title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-4">
              <div
                className="flex items-center gap-4 text-3xl font-bold text-gray-900 md:mb-0"
                title={
                  hasPreciseLocation
                    ? "Showing closest dealers based on your location"
                    : "Precise location not enabled"
                }
              >
                {hasPreciseLocation ? (
                  <MapPinHouse size={32} className="text-accent-heavy-yellow" />
                ) : (
                  <MapPinOff size={32} className="text-gray-400" />
                )}
                Find a Dealer Near You
              </div>
            </div>

            <p className="ml-12 mt-2">
              We have several convenient locations to serve you better.
            </p>
          </div>

          <div className="flex items-center gap-4 justify-center md:justify-start">
            {/* Free Delivery Sticker */}
            <div className="flex items-center gap-2 bg-main-blue shadow-sm rounded-full px-4 py-2">
              <Truck className="w-5 h-5 text-accent-light-yellow" />
              <span className="inline-block text-white font-semibold text-sm whitespace-nowrap">
                Free Delivery Within 50 Miles!
              </span>
            </div>
          </div>
        </div>

        {/* Map + Dealers List */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Map */}
          <div className="h-full w-full min-h-96 rounded-md overflow-hidden shadow">
            <iframe
              src="https://www.google.com/maps/d/embed?mid=1sGkAD5qILZNfR4ycOiflxHgatjQ8Lhw&hl=en_US&ehbc=2E312F"
              className="w-full h-full"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>

          {/* Dealer List */}
          <div>
            <div className="space-y-2">
              {(hasPreciseLocation ? nearestDealers : dealers)
                .slice(0, 4)
                .map((dealer) => (
                  <Link
                    key={dealer.dealerName}
                    href={`/dealers/${dealer.dealerShortName}`}
                    className="block rounded-md p-2 transition-colors hover:border-main-blue border border-transparent"
                  >
                    <div key={dealer.dealerShortName}>
                      <h3 className="font-semibold text-lg text-dark-gray">
                        {dealer.dealerName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {(dealer.phoneNumber &&
                          formatPhoneNumber(dealer.phoneNumber, "display")) ||
                          "Phone not available"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {dealer.city}, {dealer.state}
                      </p>
                      {hasPreciseLocation &&
                        "distance" in dealer &&
                        dealer.distance != null && (
                          <p className="text-xs text-gray-400">
                            {((dealer.distance as number) / 1609).toFixed(1)} mi
                            away
                          </p>
                        )}
                    </div>
                  </Link>
                ))}
              {!hasPreciseLocation && !isFallback && dealers.length === 0 && (
                <p className="text-center text-gray-500 mt-8">
                  Location not detected — showing all dealers.
                </p>
              )}
            </div>

            {/* View all dealers link */}
            <div className="mt-6 ml-2 text-left">
              <Link
                href="/dealers"
                className="text-main-blue font-semibold group"
              >
                <span className="group-hover:underline">
                  View All {dealers.length} Dealers
                </span>{" "}
                &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Closing Message */}
        <div className="mt-10 text-center text-gray-600 text-sm md:text-base">
          Not sure if you&apos;re in our delivery area?{" "}
          <span className="font-medium text-gray-800">
            <Link
              href="/contact"
              className="underline decoration-accent-heavy-yellow hover:decoration-accent-light-yellow underline-offset-3"
            >
              Contact us
            </Link>{" "}
            with any location or delivery questions.
          </span>
        </div>

        {/* Location button */}
        <div className="flex justify-center mt-8">
          {!hasPreciseLocation && <LocationButton className="mx-auto" />}
        </div>
      </div>
    </section>
  );
}

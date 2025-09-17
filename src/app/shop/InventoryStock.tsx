"use client";

import { Button } from "@/components/ui/Button/Button";
import { useLocation } from "@/context/LocationContext";
import { Discount } from "@/lib/contentful/getDiscount";
import { MergedModel } from "@/lib/shedsuite/getModels";
import { MergedDealer } from "@/lib/types/dealers";
import { FlattenedShed } from "@/lib/types/sheds";
import { sortDealersByDistance } from "@/lib/utils/location";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import SearchInput from "./SearchInput";
import ShedCard from "./ShedCard";

type Props = {
  sheds: FlattenedShed[];
  models: MergedModel[];
  dealers: MergedDealer[];
  discount?: Discount | null;
};

type ShedWithDistance = FlattenedShed & {
  distanceToUser: number | null;
  isAtHomeDealer: boolean;
};

export default function InventoryStock({
  sheds,
  models,
  dealers,
  discount,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // State for model & dealer filters
  const [modelFilter, setModelFilter] = useState(
    searchParams.get("model") ?? ""
  );
  const [dealerFilter, setDealerFilter] = useState<string | null>(
    searchParams.get("dealer") ?? null
  );

  // Base filter options
  const modelOptions = useMemo(
    () =>
      models.map((m) => ({
        value: m.shedSuiteModel.name,
        label: m.shedSuiteModel.name,
      })),
    [models]
  );

  const dealerOptions = useMemo(
    () =>
      dealers.map((dealer) => ({
        value: dealer.contentfulName!,
        label: dealer.contentfulName!,
      })),
    [dealers]
  );

  // State for filtered dropdown options
  const [filteredModelOptions, setFilteredModelOptions] =
    useState(modelOptions);
  const [filteredDealerOptions, setFilteredDealerOptions] =
    useState(dealerOptions);

  // State for proximity & price order
  const [sortByProximity, setSortByProximity] = useState(
    searchParams.get("proximity") === "true"
  );
  const [priceSortOrder, setPriceSortOrder] = useState<"asc" | "desc">(
    (searchParams.get("price") as "asc" | "desc") ?? "asc"
  );

  // State for visible count (pagination) and user location
  const [visibleCount, setVisibleCount] = useState(100); // show 100 sheds initially
  const { userLocation, hasPreciseLocation, requestPreciseLocation } =
    useLocation();

  // Sync filtered options when the base options or current filter changes
  useEffect(() => {
    setFilteredModelOptions(
      modelOptions.filter((opt) =>
        opt.label.toLowerCase().includes(modelFilter.toLowerCase())
      )
    );
  }, [modelOptions, modelFilter]);

  useEffect(() => {
    setFilteredDealerOptions(
      dealerOptions.filter((opt) =>
        dealerFilter
          ? opt.label.toLowerCase().includes(dealerFilter.toLowerCase())
          : true
      )
    );
  }, [dealerOptions, dealerFilter]);

  // Whenever filters change, update the URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (modelFilter) params.set("model", modelFilter);
    if (dealerFilter) params.set("dealer", dealerFilter);
    if (sortByProximity) params.set("proximity", "true");
    if (priceSortOrder !== "asc") params.set("price", priceSortOrder);

    router.replace(`${window.location.pathname}?${params.toString()}`, {
      scroll: false,
    });
  }, [modelFilter, dealerFilter, sortByProximity, priceSortOrder, router]);

  // Step 1: Filter by model & dealer queries
  const filteredSheds = useMemo(() => {
    const modelQuery = modelFilter.toLowerCase();
    const dealerQuery = dealerFilter?.toLowerCase() ?? "";

    return sheds.filter((shed) => {
      // Match if model matches OR vinName contains the query
      const matchesModelOrVin =
        shed.model.toLowerCase().includes(modelQuery) ||
        shed.vinName.toLowerCase().includes(modelQuery);

      const dealerName =
        dealers.find((d) => d.dealer_id === shed.dealer.dealer_id)
          ?.contentfulName ?? "";
      const matchesDealer = dealerName.toLowerCase().includes(dealerQuery);

      return matchesModelOrVin && matchesDealer;
    });
  }, [sheds, modelFilter, dealerFilter, dealers]);

  // Step 1a: Compute dealer distances for all sheds if precise location is available
  const shedsWithDistance: ShedWithDistance[] = useMemo(() => {
    if (!hasPreciseLocation || !userLocation) {
      return filteredSheds.map((shed) => ({
        ...shed,
        distanceToUser: null,
        isAtHomeDealer: false,
      }));
    }

    // Compute distances for *all* dealers, not just filtered ones
    const dealerDistances = sortDealersByDistance(userLocation, dealers).reduce(
      (acc, dealer) => {
        acc[dealer.dealer_id] = dealer.distance;
        return acc;
      },
      {} as Record<number, number>
    );

    // Find closest dealer overall = home dealer
    const homeDealerId = Object.entries(dealerDistances).reduce(
      (closestId, [id]) => {
        if (closestId === null) return Number(id);
        return dealerDistances[Number(id)] < dealerDistances[closestId]
          ? Number(id)
          : closestId;
      },
      null as number | null
    );

    // Attach distance + home flag to each shed
    return filteredSheds.map((shed) => ({
      ...shed,
      distanceToUser: dealerDistances[shed.dealer.dealer_id] ?? null,
      isAtHomeDealer: shed.dealer.dealer_id === homeDealerId,
    }));
  }, [filteredSheds, dealers, userLocation, hasPreciseLocation]);

  // Step 2: Multi-level sorting: proximity first, then price
  const sortedSheds = useMemo(() => {
    // Ask for precise location if needed
    if (sortByProximity && !hasPreciseLocation) {
      requestPreciseLocation();
      return shedsWithDistance; // temporarily unsorted until location is available
    }

    return [...shedsWithDistance].sort((a, b) => {
      // Sort by proximity first if enabled
      if (
        sortByProximity &&
        a.distanceToUser != null &&
        b.distanceToUser != null
      ) {
        if (a.distanceToUser !== b.distanceToUser)
          return a.distanceToUser - b.distanceToUser;
      }

      // Then sort by cash price
      const priceA = a.cash_price ?? Infinity;
      const priceB = b.cash_price ?? Infinity;
      if (priceSortOrder === "asc") return priceA - priceB;
      return priceB - priceA;
    });
  }, [
    shedsWithDistance,
    sortByProximity,
    hasPreciseLocation,
    requestPreciseLocation,
    priceSortOrder,
  ]);

  // Step 4: Pagination
  const loadMore = () => setVisibleCount((prev) => prev + 9);

  const visibleSheds = useMemo(() => {
    return sortedSheds.slice(0, visibleCount);
  }, [sortedSheds, visibleCount]);

  return (
    <div className="space-y-6 mb-24">
      <div className="flex flex-wrap gap-4">
        {/* Filters row */}
        <div className="flex flex-wrap gap-4 w-full">
          <div className="flex-1 min-w-[260px]">
            <SearchInput
              value={modelFilter}
              options={filteredModelOptions}
              onChange={setModelFilter}
              onFilterChange={(filtered) => setFilteredModelOptions(filtered)}
              placeholder="Filter by Model..."
            />
          </div>
          <div className="flex-1 min-w-[260px]">
            <SearchInput
              value={dealerFilter ?? ""}
              options={filteredDealerOptions}
              onChange={(val) => setDealerFilter(val)}
              onFilterChange={(filtered) => setFilteredDealerOptions(filtered)}
              placeholder="Filter by Dealer..."
            />
          </div>
        </div>

        {/* Sorting row */}
        <div className="flex flex-wrap gap-4">
          {/* Sort by Proximity */}
          {hasPreciseLocation && (
            <label className="inline-flex items-center gap-2 cursor-pointer border border-main-blue rounded px-4 py-2 min-w-fit max-w-[100%] flex-grow w-auto">
              <input
                type="checkbox"
                checked={sortByProximity}
                onChange={(e) => setSortByProximity(e.target.checked)}
                className="h-4 w-4 accent-main-blue cursor-pointer"
              />
              Sort by closest dealer
            </label>
          )}

          {/* Sort by Price */}
          <label className="inline-flex items-center gap-2 cursor-pointer border border-main-blue rounded px-4 py-1 min-w-fit max-w-[100%] flex-grow w-auto">
            <span>Sort by price</span>
            <select
              className="border rounded px-2 py-1"
              value={priceSortOrder}
              onChange={(e) =>
                setPriceSortOrder(e.target.value as "asc" | "desc")
              }
            >
              <option value="asc">Low to High</option>
              <option value="desc">High to Low</option>
            </select>
          </label>
        </div>
      </div>

      {/* Optional location feedback */}
      {sortByProximity && !hasPreciseLocation && (
        <span className="text-sm text-gray-500">Requesting location…</span>
      )}

      {visibleSheds.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleSheds.map((shed) => {
            // Try to find a matching model to grab backup image
            const matchingModel = models.find(
              (m) =>
                m.shedSuiteModel.name.trim().toLowerCase() ===
                shed.model.trim().toLowerCase()
            );

            const primaryImageUrl = shed.images_urls?.[0];
            const modelImageUrl =
              matchingModel?.contentfulModel.modelImageUrls?.[0];

            const fallbackImageUrl = primaryImageUrl
              ? undefined
              : modelImageUrl;

            return (
              <ShedCard
                key={shed.id}
                shed={shed}
                fallbackImageUrl={fallbackImageUrl}
                isAtHomeDealer={shed.isAtHomeDealer}
                discount={discount}
              />
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center text-gray-500">
          <p className="mb-4 text-lg">
            No ready-to-ship sheds found matching your search.
          </p>
          <Button
            className="px-4 py-2 rounded border bg-gray-200 hover:bg-gray-300"
            onClick={() => {
              setModelFilter("");
              setDealerFilter("");
            }}
            theme="light"
            variant="secondary"
          >
            Clear Search
          </Button>
        </div>
      )}
      {/* Show "View More" only if there are more items */}
      {sortedSheds.length > 0 && (
        <div className="flex flex-col items-center gap-6 mt-16">
          {visibleCount < sortedSheds.length && (
            <Button theme="light" variant="secondary" onClick={loadMore}>
              View More
            </Button>
          )}
          <p className="text-sm text-dark-gray">
            Showing {Math.min(visibleCount, sortedSheds.length)} of{" "}
            {sortedSheds.length} total
          </p>
        </div>
      )}
    </div>
  );
}

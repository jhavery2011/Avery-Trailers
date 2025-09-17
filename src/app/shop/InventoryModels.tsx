"use client";

import { Button } from "@/components/ui/Button/Button";
import { MergedModel } from "@/lib/shedsuite/getModels";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import ModelCard from "./ModelCard";
import SearchInput from "./SearchInput";

type Props = {
  models: MergedModel[];
};

export default function InventoryModels({ models }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("model") ?? "");
  const [visibleCount, setVisibleCount] = useState(100); // show 100 sheds initially

  // Keep URL in sync
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("model", query);
    router.replace(`${window.location.pathname}?${params.toString()}`, {
      scroll: false,
    });
  }, [query, router]);

  // Filter models directly by query
  const filteredModels = useMemo(() => {
    if (!query) return models;
    return models.filter((model) =>
      model.shedSuiteModel.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [models, query]);

  // Pagination
  const loadMore = () => setVisibleCount((prev) => prev + 9);
  const visibleModels = useMemo(
    () => filteredModels.slice(0, visibleCount),
    [filteredModels, visibleCount]
  );

  // Options for search input
  const modelOptions = useMemo(
    () =>
      models.map((m) => ({
        value: m.shedSuiteModel.name,
        label: m.shedSuiteModel.name,
      })),
    [models]
  );

  return (
    <div className="space-y-6 mb-24">
      {/* Search Input */}
      <div className="max-w-[600px]">
        <SearchInput
          value={query}
          options={modelOptions}
          onChange={setQuery}
          placeholder="Filter by Model..."
        />
      </div>

      {/* Model Grid */}
      {visibleModels.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleModels.map((model) => (
            <ModelCard key={model.shedSuiteModel.id} model={model} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center text-gray-500">
          <p className="mb-4 text-lg">
            No buildings found matching your search.
          </p>
          <button
            className="px-4 py-2 rounded border bg-gray-200 hover:bg-gray-300"
            onClick={() => setQuery("")}
          >
            Clear Search
          </button>
        </div>
      )}
      {/* Show "View More" only if there are more items */}
      {visibleModels.length > 0 && (
        <div className="flex flex-col items-center gap-6 mt-16">
          {visibleCount < filteredModels.length && (
            <Button theme="light" variant="secondary" onClick={loadMore}>
              View More
            </Button>
          )}
          <p className="text-sm text-dark-gray">
            Showing {Math.min(visibleCount, visibleModels.length)} of{" "}
            {visibleModels.length} total
          </p>
        </div>
      )}
    </div>
  );
}

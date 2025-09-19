"use client";

import LocationButton from "@/components/ui/Button/LocationButton";
import { useLocation } from "@/context/LocationContext";
import { Dealer } from "@/lib/contentful/types/Dealer";
import { Model } from "@/lib/contentful/types/Model";
import { Trailer } from "@/lib/contentful/types/Trailer";
import { usePathname, useRouter } from "next/navigation";
import InventoryModels from "./InventoryModels";
import InventoryStock from "./InventoryStock";
import { Discount } from "@/lib/contentful/types/Discount";

interface InventoryClientProps {
  models: Model[];
  trailers: Trailer[];
  dealers: Dealer[];
  discount?: Discount | null;
}

export default function InventoryClient({
  models,
  trailers,
  dealers,
  discount,
}: InventoryClientProps) {
  const router = useRouter();
  const pathname = usePathname(); // e.g., "/shop/models" or "/shop/stock"
  const view: "models" | "stock" = pathname.includes("stock")
    ? "stock"
    : "models";

  const tabs = [
    { key: "models", label: "Models", href: "/shop/models" },
    { key: "stock", label: "In-Stock", href: "/shop/stock" },
  ];

  const { hasPreciseLocation } = useLocation();

  return (
    <div>
      <div className="flex flex-wrap justify-between items-stretch gap-4 mb-4">
        {/* Tabs */}
        <div className="inline-flex rounded-md border border-light-blue bg-light-blue/10">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`
          px-4 py-2 text-md font-medium
          first:rounded-l-sm last:rounded-r-sm
          transition-all duration-150
          ${
            view === tab.key
              ? "bg-light-blue/80 text-dark-blue/80 shadow-sm border-b-2 border-dark-blue"
              : "bg-white/20 text-main-blue-dark hover:bg-light-blue/30 hover:text-dark-blue cursor-pointer"
          } 
        `}
              onClick={() => router.push(tab.href, { scroll: false })}
              disabled={view === tab.key}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Location Button */}
        {!hasPreciseLocation && (
          <div className="flex items-stretch">
            <LocationButton className="h-full" />
          </div>
        )}
      </div>

      {/* Render views */}
      {view === "models" ? (
        <InventoryModels models={models} />
      ) : (
        <InventoryStock
          trailers={trailers}
          models={models}
          dealers={dealers}
          discount={discount}
        />
      )}
    </div>
  );
}

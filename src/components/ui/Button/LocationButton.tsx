// components/ui/LocationButton.tsx
"use client";

import { useLocation } from "@/context/LocationContext";
import { MapPin, MapPinOff } from "lucide-react";
import { Button } from "./Button";

interface LocationButtonProps {
  className?: string;
}

export default function LocationButton({ className }: LocationButtonProps) {
  const { hasPreciseLocation, loading, requestPreciseLocation } = useLocation();

  const handleClick = () => {
    if (!loading) requestPreciseLocation();
  };

  let buttonText = "Enable Location Access";
  if (loading) buttonText = "Locating...";
  else if (hasPreciseLocation) buttonText = "Showing Nearest Dealers";

  return (
    <Button
      onClick={handleClick}
      disabled={loading || hasPreciseLocation}
      className={`flex items-center gap-3 ${
        hasPreciseLocation
          ? "bg-main-blue cursor-default"
          : "bg-main-blue hover:bg-main-blue/80 focus:ring-2 focus:ring-main-blue"
      } ${className}`}
      title={hasPreciseLocation ? "Location enabled" : "Enable location access"}
      variant="primary"
      theme="light"
    >
      {hasPreciseLocation ? (
        <MapPin size={24} className="text-white" />
      ) : (
        <MapPinOff size={24} className="text-white" />
      )}
      <span>{buttonText}</span>
    </Button>
  );
}

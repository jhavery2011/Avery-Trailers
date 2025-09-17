"use client";

import { useLocation } from "@/context/LocationContext";
import { useEffect } from "react";

export default function LocationInitializer() {
  const { requestPreciseLocation, hasPreciseLocation, loading } = useLocation();

  useEffect(() => {
    if (!hasPreciseLocation && !loading) {
      requestPreciseLocation();
    }
  }, [hasPreciseLocation, loading, requestPreciseLocation]);

  return null;
}

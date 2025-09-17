// context/LocationContext.tsx
"use client";

import {
  getApproxLocationFromIp,
  getUserGeolocation,
  LatLon,
} from "@/lib/utils/location";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface LocationContextType {
  userLocation: LatLon | null;
  loading: boolean;
  error: string | null;
  requestPreciseLocation: () => Promise<void>;
  needsLocationUpdate: boolean;
  hasPreciseLocation: boolean;
  isFallback: boolean;
}

const LocationContext = createContext<LocationContextType | undefined>(
  undefined
);

interface LocationProviderProps {
  children: ReactNode;
}

const LOCATION_CACHE_KEY = "userLocationCache";
const CACHE_EXPIRY_MS = 24 * 60 * 60 * 1000; // 24 hours

const MAIN_DEALER_COORDS: LatLon = {
  latitude: 41.94141,
  longitude: -85.34086,
};

export function LocationProvider({ children }: LocationProviderProps) {
  const [userLocation, setUserLocation] = useState<LatLon | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [needsLocationUpdate, setNeedsLocationUpdate] =
    useState<boolean>(false);
  const [hasPreciseLocation, setHasPreciseLocation] = useState<boolean>(false);
  const [isFallback, setIsFallback] = useState<boolean>(false);

  const persistLocation = useCallback((location: LatLon, precise: boolean) => {
    localStorage.setItem(
      LOCATION_CACHE_KEY,
      JSON.stringify({
        location,
        timestamp: Date.now(),
        hasPreciseLocation: precise,
      })
    );
  }, []);

  const updateLocation = useCallback(
    (location: LatLon, precise: boolean) => {
      setUserLocation(location);
      setHasPreciseLocation(precise);
      setIsFallback(false);
      persistLocation(location, precise);
    },
    [persistLocation]
  );

  const applyFallback = useCallback(() => {
    setUserLocation(MAIN_DEALER_COORDS);
    setHasPreciseLocation(false);
    setIsFallback(true);
    setLoading(false);
  }, []);

  const attemptApproxLocation = useCallback(async () => {
    try {
      const approxLocation = await getApproxLocationFromIp();
      if (approxLocation) {
        updateLocation(approxLocation, false);
        setNeedsLocationUpdate(true);
      } else {
        applyFallback();
      }
    } catch {
      applyFallback();
    } finally {
      setLoading(false);
    }
  }, [updateLocation, applyFallback]);

  // On mount, check local storage and get approx location
  useEffect(() => {
    async function initializeLocation() {
      const cachedData = localStorage.getItem(LOCATION_CACHE_KEY);

      if (cachedData) {
        const {
          location,
          timestamp,
          hasPreciseLocation: cachedHasPrecise,
        } = JSON.parse(cachedData);
        const isExpired = Date.now() - timestamp > CACHE_EXPIRY_MS;

        setUserLocation(location);
        setHasPreciseLocation(cachedHasPrecise ?? false);
        setNeedsLocationUpdate(isExpired);
        setLoading(false);

        if (isExpired) {
          await attemptApproxLocation();
        }
      } else {
        await attemptApproxLocation();
      }
    }

    initializeLocation();
  }, [attemptApproxLocation]);

  const isRequestingRef = useRef(false);

  async function requestPreciseLocation() {
    if (isRequestingRef.current) return; // already in progress
    isRequestingRef.current = true;

    setLoading(true);
    setError(null);

    try {
      const preciseLocation = await getUserGeolocation();
      if (preciseLocation) {
        updateLocation(preciseLocation, true);
        setNeedsLocationUpdate(false);
      } else {
        setError("Permission denied or unable to get precise location.");
      }
    } catch {
      setError("Error fetching precise location.");
    } finally {
      setLoading(false);
      isRequestingRef.current = false;
    }
  }

  return (
    <LocationContext.Provider
      value={{
        userLocation,
        loading,
        error,
        requestPreciseLocation,
        needsLocationUpdate,
        hasPreciseLocation,
        isFallback,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

// Hook to consume LocationContext
export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error("useLocation must be used within a LocationProvider");
  }
  return context;
}

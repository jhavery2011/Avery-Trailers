import { getDistance } from "geolib";

import { Dealer, MergedDealer } from "../types/dealers";

export type LatLon = {
  latitude: number;
  longitude: number;
};

// Get precide location from the browser
export async function getUserGeolocation(): Promise<LatLon | null> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) return resolve(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        resolve({ latitude, longitude });
      },
      () => resolve(null),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

// Get rouge location via IP (using ipapi.co)
export async function getApproxLocationFromIp(): Promise<LatLon | null> {
  try {
    const res = await fetch("https://ipapi.co/json/");
    const data = await res.json();
    if (data.latitude && data.longitude) {
      return {
        latitude: data.latitude,
        longitude: data.longitude,
      };
    }
  } catch (e) {
    console.error("IP location fetch failed:", e);
  }
  return null;
}

// Sort dealers by distance to user
export function sortDealersByDistance(
  userLocation: LatLon,
  dealers: MergedDealer[]
) {
  return dealers
    .filter(
      (dealer) =>
        dealer.latitude !== undefined && dealer.longitude !== undefined
    )
    .map((dealer) => ({
      ...dealer,
      distance: getDistance(
        toLatLng(userLocation),
        toLatLng(dealer as Required<Pick<Dealer, "latitude" | "longitude">>)
      ),
    }))
    .sort((a, b) => a.distance - b.distance);
}

// Return the user's home dealer
export function getHomeDealer(
  dealers: Dealer[],
  userLocation?: { latitude: number; longitude: number }
): Dealer | null {
  if (!userLocation || dealers.length === 0) return null;

  const nearestDealers = sortDealersByDistance(userLocation, dealers);
  return nearestDealers.length > 0 ? nearestDealers[0] : null;
}

function toLatLng(coord: { latitude: number; longitude: number }) {
  return { lat: coord.latitude, lng: coord.longitude };
}

export function formatDistance(
  meters: number,
  unit: "km" | "mi" = "km"
): string {
  if (unit === "km") {
    const km = meters / 1000;
    return km < 1 ? `${Math.round(meters)} m` : `${km.toFixed(1)} km`;
  } else if (unit === "mi") {
    const miles = meters / 1609.34;
    return miles < 0.1
      ? `${Math.round(meters * 3.28084)} ft`
      : `${miles.toFixed(1)} mi`;
  }

  return `${Math.round(meters)} m`;
}

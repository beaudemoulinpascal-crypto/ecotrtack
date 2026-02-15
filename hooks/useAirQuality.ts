"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchAirQuality,
  fetchMultipleCitiesAirQuality,
  isUsingMockAirQuality,
} from "@/lib/api/air-quality";
import { AirQualityData, AQIReading } from "@/types";
import { REFRESH_INTERVALS } from "@/lib/constants";

/**
 * Hook to fetch air quality data for a single city
 */
export function useAirQuality(city: string) {
  return useQuery<AirQualityData, Error>({
    queryKey: ["air-quality", city],
    queryFn: () => fetchAirQuality(city),
    staleTime: REFRESH_INTERVALS.AIR_QUALITY,
    refetchInterval: REFRESH_INTERVALS.AIR_QUALITY,
    meta: {
      isMockData: isUsingMockAirQuality(),
    },
  });
}

/**
 * Hook to fetch air quality data for multiple cities
 */
export function useMultipleCitiesAirQuality(cities: string[]) {
  return useQuery<AQIReading[], Error>({
    queryKey: ["air-quality", "multiple", cities],
    queryFn: () => fetchMultipleCitiesAirQuality(cities),
    staleTime: REFRESH_INTERVALS.AIR_QUALITY,
    refetchInterval: REFRESH_INTERVALS.AIR_QUALITY,
    enabled: cities.length > 0,
    meta: {
      isMockData: isUsingMockAirQuality(),
    },
  });
}

/**
 * Check if using mock data
 */
export function useIsAirQualityMock(): boolean {
  return isUsingMockAirQuality();
}

"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchCarbonIntensity,
  fetchMultipleZonesCarbonIntensity,
  isUsingMockCarbon,
} from "@/lib/api/carbon";
import { CarbonIntensityData, CarbonIntensityZone } from "@/types";
import { REFRESH_INTERVALS } from "@/lib/constants";

/**
 * Hook to fetch carbon intensity data for a single zone
 */
export function useCarbonIntensity(zone: string) {
  return useQuery<CarbonIntensityData, Error>({
    queryKey: ["carbon-intensity", zone],
    queryFn: () => fetchCarbonIntensity(zone),
    staleTime: REFRESH_INTERVALS.CARBON_INTENSITY,
    refetchInterval: REFRESH_INTERVALS.CARBON_INTENSITY,
    meta: {
      isMockData: isUsingMockCarbon(),
    },
  });
}

/**
 * Hook to fetch carbon intensity for multiple zones
 */
export function useMultipleZonesCarbonIntensity(zones: string[]) {
  return useQuery<CarbonIntensityZone[], Error>({
    queryKey: ["carbon-intensity", "multiple", zones],
    queryFn: () => fetchMultipleZonesCarbonIntensity(zones),
    staleTime: REFRESH_INTERVALS.CARBON_INTENSITY,
    refetchInterval: REFRESH_INTERVALS.CARBON_INTENSITY,
    enabled: zones.length > 0,
    meta: {
      isMockData: isUsingMockCarbon(),
    },
  });
}

/**
 * Check if using mock data
 */
export function useIsCarbonMock(): boolean {
  return isUsingMockCarbon();
}

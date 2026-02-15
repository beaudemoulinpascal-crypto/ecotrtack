"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchWildfires,
  getWildfireStats,
  isUsingMockWildfires,
} from "@/lib/api/wildfires";
import { Wildfire } from "@/types";
import { REFRESH_INTERVALS } from "@/lib/constants";

/**
 * Hook to fetch active wildfires
 */
export function useWildfires(area?: string, dayRange?: number) {
  return useQuery<Wildfire[], Error>({
    queryKey: ["wildfires", area, dayRange],
    queryFn: () => fetchWildfires(area, dayRange),
    staleTime: REFRESH_INTERVALS.WILDFIRES,
    refetchInterval: REFRESH_INTERVALS.WILDFIRES,
    meta: {
      isMockData: isUsingMockWildfires(),
    },
  });
}

/**
 * Hook to fetch wildfire statistics
 */
export function useWildfireStats() {
  return useQuery<
    {
      total: number;
      highConfidence: number;
      averageBrightness: number;
      averageFRP: number;
    },
    Error
  >({
    queryKey: ["wildfires", "stats"],
    queryFn: () => getWildfireStats(),
    staleTime: REFRESH_INTERVALS.WILDFIRES,
    refetchInterval: REFRESH_INTERVALS.WILDFIRES,
    meta: {
      isMockData: isUsingMockWildfires(),
    },
  });
}

/**
 * Check if using mock data
 */
export function useIsWildfiresMock(): boolean {
  return isUsingMockWildfires();
}

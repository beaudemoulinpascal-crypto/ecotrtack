"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchBiodiversity,
  fetchRecentObservations,
  getSpeciesStats,
  isUsingMockBiodiversity,
  BiodiversityParams,
} from "@/lib/api/biodiversity";
import { BiodiversityResponse, BiodiversityObservation } from "@/types";
import { REFRESH_INTERVALS } from "@/lib/constants";

/**
 * Hook to fetch biodiversity observations
 */
export function useBiodiversity(params: BiodiversityParams = {}) {
  return useQuery<BiodiversityResponse, Error>({
    queryKey: ["biodiversity", params],
    queryFn: () => fetchBiodiversity(params),
    staleTime: REFRESH_INTERVALS.BIODIVERSITY,
    refetchInterval: REFRESH_INTERVALS.BIODIVERSITY,
    meta: {
      isMockData: isUsingMockBiodiversity(),
    },
  });
}

/**
 * Hook to fetch recent biodiversity observations
 */
export function useRecentObservations(params: Partial<BiodiversityParams> = {}) {
  return useQuery<BiodiversityObservation[], Error>({
    queryKey: ["biodiversity", "recent", params],
    queryFn: () => fetchRecentObservations(params),
    staleTime: REFRESH_INTERVALS.BIODIVERSITY,
    refetchInterval: REFRESH_INTERVALS.BIODIVERSITY,
    meta: {
      isMockData: isUsingMockBiodiversity(),
    },
  });
}

/**
 * Hook to fetch species statistics
 */
export function useSpeciesStats() {
  return useQuery<
    {
      totalObservations: number;
      uniqueSpecies: number;
      topTaxa: Record<string, number>;
    },
    Error
  >({
    queryKey: ["biodiversity", "stats"],
    queryFn: () => getSpeciesStats(),
    staleTime: REFRESH_INTERVALS.BIODIVERSITY,
    refetchInterval: REFRESH_INTERVALS.BIODIVERSITY,
    meta: {
      isMockData: isUsingMockBiodiversity(),
    },
  });
}

/**
 * Check if using mock data
 */
export function useIsBiodiversityMock(): boolean {
  return isUsingMockBiodiversity();
}

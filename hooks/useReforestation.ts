"use client";

import { useQuery } from "@tanstack/react-query";
import { ReforestationMetrics, ReforestationProject } from "@/types";
import {
  mockReforestationMetrics,
  mockReforestationProjects,
} from "@/lib/mock-data/reforestation.mock";

/**
 * Hook to fetch reforestation metrics (always mock data)
 */
export function useReforestationMetrics() {
  return useQuery<ReforestationMetrics[], Error>({
    queryKey: ["reforestation", "metrics"],
    queryFn: async () => {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      return mockReforestationMetrics;
    },
    staleTime: Infinity, // Static mock data, no need to refetch
    meta: {
      isMockData: true,
    },
  });
}

/**
 * Hook to fetch reforestation projects (always mock data)
 */
export function useReforestationProjects() {
  return useQuery<ReforestationProject[], Error>({
    queryKey: ["reforestation", "projects"],
    queryFn: async () => {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      return mockReforestationProjects;
    },
    staleTime: Infinity, // Static mock data, no need to refetch
    meta: {
      isMockData: true,
    },
  });
}

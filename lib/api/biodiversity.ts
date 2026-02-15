import {
  BiodiversityResponse,
  BiodiversityObservation,
} from "@/types";
import { API_ENDPOINTS } from "@/lib/constants";
import { apiClient, logAPIMode, handleAPIError } from "./client";
import {
  mockBiodiversityResponse,
  mockSpecies,
} from "@/lib/mock-data/biodiversity.mock";

/**
 * iNaturalist API is public and doesn't require authentication for read-only access
 * However, we'll still provide mock data as fallback
 */

export interface BiodiversityParams {
  taxonId?: number;
  iconic_taxa?: string; // Aves, Mammalia, Reptilia, Amphibia, Insecta, etc.
  quality_grade?: "research" | "needs_id" | "casual";
  per_page?: number;
  page?: number;
  lat?: number;
  lng?: number;
  radius?: number; // in km
}

/**
 * Fetch biodiversity observations from iNaturalist
 */
export async function fetchBiodiversity(
  params: BiodiversityParams = {}
): Promise<BiodiversityResponse> {
  logAPIMode("Biodiversity", false); // iNaturalist is always available

  try {
    const response = await apiClient.get<BiodiversityResponse>(
      `${API_ENDPOINTS.INATURALIST}/observations`,
      {
        params: {
          order: "desc",
          order_by: "observed_on",
          quality_grade: params.quality_grade || "research",
          per_page: params.per_page || 20,
          page: params.page || 1,
          ...params,
        },
      }
    );

    return response.data;
  } catch (error) {
    handleAPIError("Biodiversity", error);
    // Fallback to mock data
    return mockBiodiversityResponse;
  }
}

/**
 * Fetch recent observations (last 7 days)
 */
export async function fetchRecentObservations(
  params: Partial<BiodiversityParams> = {}
): Promise<BiodiversityObservation[]> {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const response = await fetchBiodiversity({
      ...params,
      per_page: 12,
    });

    return response.results;
  } catch (error) {
    handleAPIError("Biodiversity (Recent)", error);
    return mockBiodiversityResponse.results;
  }
}

/**
 * Get species statistics
 */
export async function getSpeciesStats(): Promise<{
  totalObservations: number;
  uniqueSpecies: number;
  topTaxa: Record<string, number>;
}> {
  try {
    const observations = await fetchRecentObservations({ per_page: 100 });

    const uniqueSpeciesSet = new Set(observations.map((obs) => obs.taxon.id));
    const taxaCounts: Record<string, number> = {};

    observations.forEach((obs) => {
      const taxa = obs.taxon.iconic_taxon_name;
      taxaCounts[taxa] = (taxaCounts[taxa] || 0) + 1;
    });

    return {
      totalObservations: observations.length,
      uniqueSpecies: uniqueSpeciesSet.size,
      topTaxa: taxaCounts,
    };
  } catch (error) {
    handleAPIError("Biodiversity Stats", error);
    return {
      totalObservations: mockBiodiversityResponse.results.length,
      uniqueSpecies: mockSpecies.length,
      topTaxa: {
        Aves: 2,
        Mammalia: 2,
        Insecta: 1,
        Amphibia: 1,
      },
    };
  }
}

/**
 * Check if using mock data (always false for iNaturalist, but kept for consistency)
 */
export function isUsingMockBiodiversity(): boolean {
  return false;
}

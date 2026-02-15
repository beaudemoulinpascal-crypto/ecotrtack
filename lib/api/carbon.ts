import { CarbonIntensityData, CarbonIntensityZone } from "@/types";
import { API_ENDPOINTS } from "@/lib/constants";
import { apiClient, hasAPIKey, logAPIMode, handleAPIError } from "./client";
import {
  mockCarbonData,
  mockCarbonZones,
} from "@/lib/mock-data/carbon.mock";

const API_KEY_NAME = "NEXT_PUBLIC_CO2_SIGNAL_API_KEY";

/**
 * Fetch carbon intensity data for a specific zone
 */
export async function fetchCarbonIntensity(
  zone: string
): Promise<CarbonIntensityData> {
  const hasKey = hasAPIKey(API_KEY_NAME);
  logAPIMode("Carbon Intensity", !hasKey);

  // Use mock data if no API key
  if (!hasKey) {
    return (
      mockCarbonData[zone] ||
      mockCarbonData["FR"] ||
      Object.values(mockCarbonData)[0]
    );
  }

  try {
    const apiKey = process.env[API_KEY_NAME];
    const response = await apiClient.get<CarbonIntensityData>(
      `${API_ENDPOINTS.CO2_SIGNAL}/latest`,
      {
        params: { countryCode: zone },
        headers: {
          "auth-token": apiKey,
        },
      }
    );

    if (response.data.status !== "ok") {
      throw new Error("Invalid API response");
    }

    return response.data;
  } catch (error) {
    handleAPIError("Carbon Intensity", error);
    // Fallback to mock data
    return (
      mockCarbonData[zone] ||
      mockCarbonData["FR"] ||
      Object.values(mockCarbonData)[0]
    );
  }
}

/**
 * Fetch carbon intensity for multiple zones
 */
export async function fetchMultipleZonesCarbonIntensity(
  zones: string[]
): Promise<CarbonIntensityZone[]> {
  const hasKey = hasAPIKey(API_KEY_NAME);
  logAPIMode("Carbon Intensity (Multiple)", !hasKey);

  // Use mock data if no API key
  if (!hasKey) {
    return mockCarbonZones.filter((zone) => zones.includes(zone.zone));
  }

  try {
    const promises = zones.map((zone) => fetchCarbonIntensity(zone));
    const results = await Promise.all(promises);

    return results.map((data) => ({
      zone: data.countryCode,
      carbonIntensity: data.data.carbonIntensity,
      fossilFuelPercentage: data.data.fossilFuelPercentage,
      timestamp: data.data.datetime,
    }));
  } catch (error) {
    handleAPIError("Carbon Intensity (Multiple)", error);
    // Fallback to mock data
    return mockCarbonZones.filter((zone) => zones.includes(zone.zone));
  }
}

/**
 * Check if using mock data
 */
export function isUsingMockCarbon(): boolean {
  return !hasAPIKey(API_KEY_NAME);
}

import { WildfireData, Wildfire } from "@/types";
import { API_ENDPOINTS } from "@/lib/constants";
import { apiClient, hasAPIKey, logAPIMode, handleAPIError } from "./client";
import { mockWildfires } from "@/lib/mock-data/wildfires.mock";

const API_KEY_NAME = "NEXT_PUBLIC_NASA_FIRMS_API_KEY";

/**
 * Fetch active wildfires from NASA FIRMS
 * @param area - Area code (e.g., 'VIIRS_SNPP_NRT' for global)
 * @param dayRange - Number of days to look back (1, 7, or 10)
 */
export async function fetchWildfires(
  area: string = "VIIRS_SNPP_NRT",
  dayRange: number = 1
): Promise<Wildfire[]> {
  const hasKey = hasAPIKey(API_KEY_NAME);
  logAPIMode("Wildfires", !hasKey);

  // Use mock data if no API key
  if (!hasKey) {
    return mockWildfires;
  }

  try {
    const apiKey = process.env[API_KEY_NAME];
    const response = await apiClient.get<WildfireData[]>(
      `${API_ENDPOINTS.NASA_FIRMS}/area/csv/${apiKey}/${area}/${dayRange}`
    );

    // Transform API data to Wildfire format
    const wildfires: Wildfire[] = response.data.map((fire, index) => ({
      id: `fire-${index}-${fire.latitude}-${fire.longitude}`,
      latitude: fire.latitude,
      longitude: fire.longitude,
      brightness: fire.brightness,
      confidence: fire.confidence,
      acquisitionDate: fire.acq_date,
      acquisitionTime: fire.acq_time,
      satellite: fire.satellite,
      frp: fire.frp,
    }));

    return wildfires;
  } catch (error) {
    handleAPIError("Wildfires", error);
    // Fallback to mock data
    return mockWildfires;
  }
}

/**
 * Get wildfire statistics
 */
export async function getWildfireStats(): Promise<{
  total: number;
  highConfidence: number;
  averageBrightness: number;
  averageFRP: number;
}> {
  const wildfires = await fetchWildfires();

  const highConfidence = wildfires.filter((fire) => {
    const conf = typeof fire.confidence === "number" ? fire.confidence : 0;
    return conf >= 80;
  }).length;

  const totalBrightness = wildfires.reduce(
    (sum, fire) => sum + fire.brightness,
    0
  );
  const totalFRP = wildfires.reduce((sum, fire) => sum + fire.frp, 0);

  return {
    total: wildfires.length,
    highConfidence,
    averageBrightness: wildfires.length > 0 ? totalBrightness / wildfires.length : 0,
    averageFRP: wildfires.length > 0 ? totalFRP / wildfires.length : 0,
  };
}

/**
 * Check if using mock data
 */
export function isUsingMockWildfires(): boolean {
  return !hasAPIKey(API_KEY_NAME);
}

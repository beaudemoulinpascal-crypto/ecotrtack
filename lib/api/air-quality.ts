import { AirQualityData, AQIReading } from "@/types";
import { API_ENDPOINTS } from "@/lib/constants";
import { apiClient, hasAPIKey, logAPIMode, handleAPIError } from "./client";
import {
  mockAirQualityData,
  mockAQIReadings,
} from "@/lib/mock-data/air-quality.mock";

const API_KEY_NAME = "NEXT_PUBLIC_WAQI_API_KEY";

/**
 * Fetch air quality data for a specific city
 */
export async function fetchAirQuality(city: string): Promise<AirQualityData> {
  const hasKey = hasAPIKey(API_KEY_NAME);
  logAPIMode("Air Quality", !hasKey);

  // Use mock data if no API key
  if (!hasKey) {
    return (
      mockAirQualityData[city] ||
      mockAirQualityData["Paris"] ||
      Object.values(mockAirQualityData)[0]
    );
  }

  try {
    const apiKey = process.env[API_KEY_NAME];
    const response = await apiClient.get<AirQualityData>(
      `${API_ENDPOINTS.WAQI}/feed/${city}/?token=${apiKey}`
    );

    if (response.data.status !== "ok") {
      throw new Error("Invalid API response");
    }

    return response.data;
  } catch (error) {
    handleAPIError("Air Quality", error);
    // Fallback to mock data on error
    return (
      mockAirQualityData[city] ||
      mockAirQualityData["Paris"] ||
      Object.values(mockAirQualityData)[0]
    );
  }
}

/**
 * Fetch air quality data for multiple cities
 */
export async function fetchMultipleCitiesAirQuality(
  cities: string[]
): Promise<AQIReading[]> {
  const hasKey = hasAPIKey(API_KEY_NAME);
  logAPIMode("Air Quality (Multiple)", !hasKey);

  // Use mock data if no API key
  if (!hasKey) {
    return mockAQIReadings.filter((reading) => cities.includes(reading.city));
  }

  try {
    const promises = cities.map((city) => fetchAirQuality(city));
    const results = await Promise.all(promises);

    return results.map((data) => ({
      city: data.data.city.name,
      aqi: data.data.aqi,
      dominantPollutant: data.data.dominentpol,
      timestamp: data.data.time.iso,
      coordinates: data.data.city.geo,
    }));
  } catch (error) {
    handleAPIError("Air Quality (Multiple)", error);
    // Fallback to mock data
    return mockAQIReadings.filter((reading) => cities.includes(reading.city));
  }
}

/**
 * Check if using mock data
 */
export function isUsingMockAirQuality(): boolean {
  return !hasAPIKey(API_KEY_NAME);
}

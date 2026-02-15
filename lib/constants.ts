/**
 * API Endpoints and Configuration
 */

export const API_ENDPOINTS = {
  WAQI: "https://api.waqi.info",
  CO2_SIGNAL: "https://api.co2signal.com/v1",
  NASA_FIRMS: "https://firms.modaps.eosdis.nasa.gov/api",
  INATURALIST: "https://api.inaturalist.org/v1",
} as const;

export const DEFAULT_CITIES = [
  "Paris",
  "London",
  "New York",
  "Tokyo",
  "Sydney",
  "Mumbai",
] as const;

export const DEFAULT_ZONES = [
  "FR", // France
  "GB", // United Kingdom
  "US-CA", // California, USA
  "DE", // Germany
] as const;

/**
 * AQI Thresholds and Colors
 */
export const AQI_THRESHOLDS = {
  GOOD: 50,
  MODERATE: 100,
  UNHEALTHY_SENSITIVE: 150,
  UNHEALTHY: 200,
  VERY_UNHEALTHY: 300,
} as const;

export const AQI_COLORS = {
  GOOD: "#10b981", // green-500
  MODERATE: "#eab308", // yellow-500
  UNHEALTHY_SENSITIVE: "#f97316", // orange-500
  UNHEALTHY: "#ef4444", // red-500
  VERY_UNHEALTHY: "#a855f7", // purple-500
  HAZARDOUS: "#ec4899", // pink-600
} as const;

/**
 * Carbon Intensity Thresholds (gCO2/kWh)
 */
export const CARBON_INTENSITY_THRESHOLDS = {
  VERY_LOW: 50,
  LOW: 100,
  MODERATE: 200,
  HIGH: 400,
  VERY_HIGH: 600,
} as const;

/**
 * Refresh Intervals (in milliseconds)
 */
export const REFRESH_INTERVALS = {
  AIR_QUALITY: 5 * 60 * 1000, // 5 minutes
  CARBON_INTENSITY: 30 * 60 * 1000, // 30 minutes
  WILDFIRES: 60 * 60 * 1000, // 1 hour
  BIODIVERSITY: 60 * 60 * 1000, // 1 hour
} as const;

/**
 * Demo mode configuration
 */
export const DEMO_MODE = {
  ENABLED: true,
  MESSAGE: "Running in DEMO mode with mock data. Add API keys to .env.local for real data.",
} as const;

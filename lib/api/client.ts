import axios from "axios";

/**
 * HTTP client configuration
 */
export const apiClient = axios.create({
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Check if API key is available
 */
export function hasAPIKey(keyName: string): boolean {
  const key = process.env[keyName];
  return !!key && key !== "" && !key.includes("your_") && !key.includes("_here");
}

/**
 * Log API mode (real or mock)
 */
export function logAPIMode(apiName: string, isUsingMock: boolean): void {
  if (isUsingMock) {
    console.log(
      `[${apiName}] 🎭 Running in DEMO mode - using mock data. Add API key to .env.local for real data.`
    );
  } else {
    console.log(`[${apiName}] ✅ Using real API data`);
  }
}

/**
 * Handle API errors with fallback
 */
export function handleAPIError(apiName: string, error: unknown): Error {
  if (axios.isAxiosError(error)) {
    console.error(`[${apiName}] API Error:`, error.response?.data || error.message);
    return new Error(
      `${apiName} API Error: ${error.response?.data?.message || error.message}`
    );
  }
  console.error(`[${apiName}] Unknown Error:`, error);
  return new Error(`${apiName} Unknown Error: ${String(error)}`);
}

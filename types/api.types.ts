/**
 * Air Quality API Types (WAQI)
 */
export interface AirQualityStation {
  uid: number;
  aqi: number;
  time: {
    s: string;
    tz: string;
    v: number;
  };
  station: {
    name: string;
    geo: [number, number]; // [latitude, longitude]
  };
}

export interface AirQualityData {
  status: string;
  data: {
    aqi: number;
    idx: number;
    city: {
      name: string;
      geo: [number, number];
      url: string;
    };
    dominentpol?: string;
    iaqi: {
      [key: string]: {
        v: number;
      };
    };
    time: {
      s: string;
      tz: string;
      v: number;
      iso: string;
    };
    forecast?: {
      daily: {
        o3?: Array<{ avg: number; day: string; max: number; min: number }>;
        pm10?: Array<{ avg: number; day: string; max: number; min: number }>;
        pm25?: Array<{ avg: number; day: string; max: number; min: number }>;
      };
    };
    debug?: {
      sync: string;
    };
  };
}

export interface AQIReading {
  city: string;
  aqi: number;
  dominantPollutant?: string;
  timestamp: string;
  coordinates: [number, number];
}

/**
 * Carbon Intensity API Types (CO2 Signal)
 */
export interface CarbonIntensityData {
  status: string;
  countryCode: string;
  data: {
    carbonIntensity: number;
    fossilFuelPercentage: number;
    datetime: string;
  };
  units: {
    carbonIntensity: string;
  };
}

export interface CarbonIntensityZone {
  zone: string;
  carbonIntensity: number;
  fossilFuelPercentage: number;
  timestamp: string;
}

/**
 * Wildfires API Types (NASA FIRMS)
 */
export interface WildfireData {
  latitude: number;
  longitude: number;
  brightness: number;
  scan: number;
  track: number;
  acq_date: string;
  acq_time: string;
  satellite: string;
  confidence: number | string;
  version: string;
  bright_t31: number;
  frp: number;
  daynight: "D" | "N";
}

export interface Wildfire {
  id: string;
  latitude: number;
  longitude: number;
  brightness: number;
  confidence: number | string;
  acquisitionDate: string;
  acquisitionTime: string;
  satellite: string;
  frp: number; // Fire Radiative Power
}

/**
 * Biodiversity API Types (iNaturalist)
 */
export interface BiodiversityObservation {
  id: number;
  quality_grade: "research" | "needs_id" | "casual";
  time_observed_at: string;
  taxon: {
    id: number;
    name: string;
    rank: string;
    common_name?: {
      name: string;
    };
    default_photo?: {
      square_url: string;
      medium_url: string;
    };
    preferred_common_name?: string;
    iconic_taxon_name: string;
  };
  geojson: {
    type: string;
    coordinates: [number, number];
  };
  place_guess?: string;
  user: {
    login: string;
  };
  photos?: Array<{
    id: number;
    url: string;
    attribution: string;
  }>;
}

export interface BiodiversityResponse {
  total_results: number;
  page: number;
  per_page: number;
  results: BiodiversityObservation[];
}

export interface Species {
  id: number;
  name: string;
  commonName?: string;
  rank: string;
  photoUrl?: string;
  observationCount: number;
  iconicTaxon: string;
}

/**
 * Reforestation Mock Data Types
 */
export interface ReforestationMetrics {
  month: string;
  treesPlanted: number;
  carbonOffset: number; // in kg CO2
  areaReforested: number; // in hectares
  volunteers: number;
}

export interface ReforestationProject {
  name: string;
  location: string;
  startDate: string;
  totalTrees: number;
  targetTrees: number;
  status: "active" | "completed" | "planned";
  progress: number; // percentage
}

/**
 * Dashboard Stats Types
 */
export interface DashboardStats {
  averageAQI: number;
  totalObservations: number;
  activeWildfires: number;
  carbonIntensity: number;
}

/**
 * Common API Response Types
 */
export interface APIError {
  message: string;
  code?: string;
  status?: number;
}

export interface APIResponse<T> {
  data?: T;
  error?: APIError;
  isLoading: boolean;
  isMockData: boolean;
}

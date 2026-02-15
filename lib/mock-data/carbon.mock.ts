import { CarbonIntensityData, CarbonIntensityZone } from "@/types";

export const mockCarbonData: Record<string, CarbonIntensityData> = {
  FR: {
    status: "ok",
    countryCode: "FR",
    data: {
      carbonIntensity: 85,
      fossilFuelPercentage: 12.5,
      datetime: "2024-01-15T14:00:00.000Z",
    },
    units: {
      carbonIntensity: "gCO2eq/kWh",
    },
  },
  GB: {
    status: "ok",
    countryCode: "GB",
    data: {
      carbonIntensity: 142,
      fossilFuelPercentage: 35.8,
      datetime: "2024-01-15T13:00:00.000Z",
    },
    units: {
      carbonIntensity: "gCO2eq/kWh",
    },
  },
  "US-CA": {
    status: "ok",
    countryCode: "US-CA",
    data: {
      carbonIntensity: 198,
      fossilFuelPercentage: 42.3,
      datetime: "2024-01-15T08:00:00.000Z",
    },
    units: {
      carbonIntensity: "gCO2eq/kWh",
    },
  },
  DE: {
    status: "ok",
    countryCode: "DE",
    data: {
      carbonIntensity: 325,
      fossilFuelPercentage: 58.2,
      datetime: "2024-01-15T14:00:00.000Z",
    },
    units: {
      carbonIntensity: "gCO2eq/kWh",
    },
  },
};

export const mockCarbonZones: CarbonIntensityZone[] = Object.values(
  mockCarbonData
).map((data) => ({
  zone: data.countryCode,
  carbonIntensity: data.data.carbonIntensity,
  fossilFuelPercentage: data.data.fossilFuelPercentage,
  timestamp: data.data.datetime,
}));

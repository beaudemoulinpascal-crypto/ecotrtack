import { AirQualityData, AQIReading } from "@/types";

export const mockAirQualityData: Record<string, AirQualityData> = {
  Paris: {
    status: "ok",
    data: {
      aqi: 42,
      idx: 5724,
      city: {
        name: "Paris",
        geo: [48.8566, 2.3522],
        url: "https://aqicn.org/city/paris",
      },
      dominentpol: "pm25",
      iaqi: {
        pm25: { v: 42 },
        pm10: { v: 35 },
        o3: { v: 28 },
        no2: { v: 18 },
      },
      time: {
        s: "2024-01-15 14:00:00",
        tz: "+01:00",
        v: 1705327200,
        iso: "2024-01-15T14:00:00+01:00",
      },
      forecast: {
        daily: {
          pm25: [
            { avg: 40, day: "2024-01-15", max: 55, min: 28 },
            { avg: 38, day: "2024-01-16", max: 52, min: 25 },
            { avg: 45, day: "2024-01-17", max: 60, min: 32 },
          ],
        },
      },
    },
  },
  London: {
    status: "ok",
    data: {
      aqi: 38,
      idx: 5676,
      city: {
        name: "London",
        geo: [51.5074, -0.1278],
        url: "https://aqicn.org/city/london",
      },
      dominentpol: "pm10",
      iaqi: {
        pm25: { v: 32 },
        pm10: { v: 38 },
        o3: { v: 22 },
        no2: { v: 24 },
      },
      time: {
        s: "2024-01-15 13:00:00",
        tz: "+00:00",
        v: 1705323600,
        iso: "2024-01-15T13:00:00+00:00",
      },
    },
  },
  "New York": {
    status: "ok",
    data: {
      aqi: 55,
      idx: 5842,
      city: {
        name: "New York",
        geo: [40.7128, -74.006],
        url: "https://aqicn.org/city/newyork",
      },
      dominentpol: "pm25",
      iaqi: {
        pm25: { v: 55 },
        pm10: { v: 48 },
        o3: { v: 35 },
        no2: { v: 42 },
      },
      time: {
        s: "2024-01-15 08:00:00",
        tz: "-05:00",
        v: 1705305600,
        iso: "2024-01-15T08:00:00-05:00",
      },
    },
  },
  Tokyo: {
    status: "ok",
    data: {
      aqi: 28,
      idx: 5912,
      city: {
        name: "Tokyo",
        geo: [35.6762, 139.6503],
        url: "https://aqicn.org/city/tokyo",
      },
      dominentpol: "pm25",
      iaqi: {
        pm25: { v: 28 },
        pm10: { v: 22 },
        o3: { v: 18 },
        no2: { v: 15 },
      },
      time: {
        s: "2024-01-15 22:00:00",
        tz: "+09:00",
        v: 1705338000,
        iso: "2024-01-15T22:00:00+09:00",
      },
    },
  },
  Sydney: {
    status: "ok",
    data: {
      aqi: 32,
      idx: 6104,
      city: {
        name: "Sydney",
        geo: [-33.8688, 151.2093],
        url: "https://aqicn.org/city/sydney",
      },
      dominentpol: "pm10",
      iaqi: {
        pm25: { v: 28 },
        pm10: { v: 32 },
        o3: { v: 25 },
        no2: { v: 12 },
      },
      time: {
        s: "2024-01-15 23:00:00",
        tz: "+11:00",
        v: 1705341600,
        iso: "2024-01-15T23:00:00+11:00",
      },
    },
  },
  Mumbai: {
    status: "ok",
    data: {
      aqi: 168,
      idx: 5986,
      city: {
        name: "Mumbai",
        geo: [19.076, 72.8777],
        url: "https://aqicn.org/city/mumbai",
      },
      dominentpol: "pm25",
      iaqi: {
        pm25: { v: 168 },
        pm10: { v: 142 },
        o3: { v: 48 },
        no2: { v: 65 },
      },
      time: {
        s: "2024-01-15 18:30:00",
        tz: "+05:30",
        v: 1705334400,
        iso: "2024-01-15T18:30:00+05:30",
      },
    },
  },
};

export const mockAQIReadings: AQIReading[] = Object.values(
  mockAirQualityData
).map((data) => ({
  city: data.data.city.name,
  aqi: data.data.aqi,
  dominantPollutant: data.data.dominentpol,
  timestamp: data.data.time.iso,
  coordinates: data.data.city.geo,
}));

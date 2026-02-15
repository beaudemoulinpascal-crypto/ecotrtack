"use client";

import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { AirQualityCard } from "@/components/dashboard/AirQualityCard";
import { CarbonIntensityCard } from "@/components/dashboard/CarbonIntensityCard";
import { WildfiresMap } from "@/components/dashboard/WildfiresMap";
import { BiodiversitySection } from "@/components/dashboard/BiodiversitySection";
import { ReforestationChart } from "@/components/dashboard/ReforestationChart";
import {
  useMultipleCitiesAirQuality,
  useIsAirQualityMock,
} from "@/hooks/useAirQuality";
import { useMultipleZonesCarbonIntensity } from "@/hooks/useCarbonIntensity";
import { useWildfires } from "@/hooks/useWildfires";
import { useRecentObservations } from "@/hooks/useBiodiversity";
import { DEFAULT_CITIES, DEFAULT_ZONES } from "@/lib/constants";
import { useMemo } from "react";
import { Info } from "lucide-react";

export default function Home() {
  // Fetch all data for stats
  const { data: airQualityData, isLoading: airQualityLoading } =
    useMultipleCitiesAirQuality([...DEFAULT_CITIES]);
  const { data: carbonData, isLoading: carbonLoading } =
    useMultipleZonesCarbonIntensity([...DEFAULT_ZONES]);
  const { data: wildfiresData, isLoading: wildfiresLoading } = useWildfires();
  const { data: biodiversityData, isLoading: biodiversityLoading } =
    useRecentObservations();

  const isAirQualityMock = useIsAirQualityMock();

  // Calculate stats
  const stats = useMemo(() => {
    const averageAQI = airQualityData
      ? Math.round(
          airQualityData.reduce((sum, reading) => sum + reading.aqi, 0) /
            airQualityData.length
        )
      : undefined;

    const avgCarbonIntensity = carbonData
      ? Math.round(
          carbonData.reduce((sum, zone) => sum + zone.carbonIntensity, 0) /
            carbonData.length
        )
      : undefined;

    const activeWildfires = wildfiresData?.length;
    const totalObservations = biodiversityData?.length;

    return {
      averageAQI,
      carbonIntensity: avgCarbonIntensity,
      activeWildfires,
      totalObservations,
    };
  }, [airQualityData, carbonData, wildfiresData, biodiversityData]);

  const isLoading =
    airQualityLoading ||
    carbonLoading ||
    wildfiresLoading ||
    biodiversityLoading;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Demo Mode Banner */}
        {isAirQualityMock && (
          <div className="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <h3 className="font-semibold text-primary mb-1">Mode Démo Actif</h3>
                <p className="text-sm text-muted-foreground">
                  Vous visualisez des données simulées. To see real-time environmental data, add
                  your API keys to the <code className="text-xs bg-muted px-1 py-0.5 rounded">.env.local</code> file.
                  Consultez le fichier <code className="text-xs bg-muted px-1 py-0.5 rounded">.env.example</code> file for
                  instructions.
                </p>
              </div>
            </div>
          </div>
        )}

        <DashboardHeader />

        {/* Stats Grid */}
        <StatsGrid
          averageAQI={stats.averageAQI}
          carbonIntensity={stats.carbonIntensity}
          activeWildfires={stats.activeWildfires}
          totalObservations={stats.totalObservations}
          isLoading={isLoading}
        />

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <AirQualityCard />
          <CarbonIntensityCard />
        </div>

        <div className="mb-6">
          <WildfiresMap />
        </div>

        <div className="mb-6">
          <BiodiversitySection />
        </div>

        <div className="mb-6">
          <ReforestationChart />
        </div>
      </main>

      <Footer />
    </div>
  );
}

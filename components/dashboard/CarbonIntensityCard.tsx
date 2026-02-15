"use client";

import { Zap, AlertCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { RadialChart } from "@/components/charts/RadialChart";
import { useMultipleZonesCarbonIntensity } from "@/hooks/useCarbonIntensity";
import { DEFAULT_ZONES, CARBON_INTENSITY_THRESHOLDS } from "@/lib/constants";

function getCarbonIntensityLevel(value: number): {
  level: string;
  color: string;
} {
  if (value < CARBON_INTENSITY_THRESHOLDS.VERY_LOW) {
    return { level: "Très Faible", color: "#10b981" };
  } else if (value < CARBON_INTENSITY_THRESHOLDS.LOW) {
    return { level: "Faible", color: "#3b82f6" };
  } else if (value < CARBON_INTENSITY_THRESHOLDS.MODERATE) {
    return { level: "Modéré", color: "#eab308" };
  } else if (value < CARBON_INTENSITY_THRESHOLDS.HIGH) {
    return { level: "Élevé", color: "#f97316" };
  } else {
    return { level: "Très Élevé", color: "#ef4444" };
  }
}

export function CarbonIntensityCard() {
  const { data, isLoading, error } = useMultipleZonesCarbonIntensity([
    ...DEFAULT_ZONES,
  ]);

  if (error) {
    return (
      <Card className="glass-effect">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Carbon Intensity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-4 w-4" />
            <p className="text-sm">Échec du chargement des données d&apos;intensité carbone</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-effect">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5" />
          Intensité Carbone
        </CardTitle>
        <CardDescription>
          Intensité carbone en temps réel par région (gCO₂/kWh)
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-32 w-full" />
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {data && data.length > 0 && (
              <div className="flex justify-center mb-4">
                <RadialChart
                  value={data[0].carbonIntensity}
                  maxValue={600}
                  color={getCarbonIntensityLevel(data[0].carbonIntensity).color}
                  size={150}
                  thickness={15}
                  label={data[0].zone}
                />
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data?.map((zone) => {
                const levelInfo = getCarbonIntensityLevel(zone.carbonIntensity);
                return (
                  <div
                    key={zone.zone}
                    className="p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-foreground">
                        {zone.zone}
                      </span>
                      <Badge
                        variant="outline"
                        style={{ color: levelInfo.color, borderColor: levelInfo.color }}
                      >
                        {levelInfo.level}
                      </Badge>
                    </div>
                    <p className="text-2xl font-bold text-foreground">
                      {Math.round(zone.carbonIntensity)}
                      <span className="text-sm text-muted-foreground ml-1">
                        gCO₂/kWh
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {Math.round(zone.fossilFuelPercentage)}% énergies fossiles
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

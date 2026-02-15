"use client";

import { Wind, MapPin, AlertCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useMultipleCitiesAirQuality } from "@/hooks/useAirQuality";
import { DEFAULT_CITIES } from "@/lib/constants";
import { getAQICategory, cn } from "@/lib/utils";

export function AirQualityCard() {
  const { data, isLoading, error } = useMultipleCitiesAirQuality([...DEFAULT_CITIES]);

  if (error) {
    return (
      <Card className="glass-effect">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wind className="h-5 w-5" />
            Air Quality Index
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-4 w-4" />
            <p className="text-sm">Échec du chargement des données de qualité de l&apos;air</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-effect">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wind className="h-5 w-5" />
          Indice de Qualité de l&apos;Air
        </CardTitle>
        <CardDescription>Mesures IQA en temps réel des grandes villes</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {data?.map((reading) => {
              const aqiInfo = getAQICategory(reading.aqi);
              return (
                <div
                  key={reading.city}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-foreground">
                        {reading.city}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {reading.dominantPollutant?.toUpperCase() || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="outline"
                      className={cn(
                        "font-semibold",
                        aqiInfo.colorClass
                      )}
                    >
                      {reading.aqi} AQI
                    </Badge>
                    <div className="text-right hidden sm:block">
                      <p className="text-xs text-muted-foreground">
                        {aqiInfo.category}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

"use client";

import { Flame, AlertCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useWildfires } from "@/hooks/useWildfires";
import dynamic from "next/dynamic";
import { useMemo } from "react";

// Dynamically import map to avoid SSR issues
const MapComponent = dynamic(() => import("./WildfiresMapClient"), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] w-full rounded-lg bg-muted animate-pulse flex items-center justify-center">
      <p className="text-sm text-muted-foreground">Loading map...</p>
    </div>
  ),
});

export function WildfiresMap() {
  const { data, isLoading, error } = useWildfires();

  const stats = useMemo(() => {
    if (!data) return { total: 0, highConfidence: 0, avgBrightness: 0 };

    const highConf = data.filter((fire) => {
      const conf = typeof fire.confidence === "number" ? fire.confidence : 0;
      return conf >= 80;
    }).length;

    const avgBright =
      data.reduce((sum, fire) => sum + fire.brightness, 0) / data.length;

    return {
      total: data.length,
      highConfidence: highConf,
      avgBrightness: Math.round(avgBright),
    };
  }, [data]);

  if (error) {
    return (
      <Card className="glass-effect">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-5 w-5" />
            Feux de Forêt Actifs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-4 w-4" />
            <p className="text-sm">Échec du chargement des données des feux de forêt</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-effect">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Flame className="h-5 w-5" />
              Feux de Forêt Actifs
            </CardTitle>
            <CardDescription>Détection de feux de forêt en temps réel par NASA</CardDescription>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="text-orange-500 border-orange-500">
              {stats.total} Actifs
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-[400px] w-full" />
            <div className="grid grid-cols-3 gap-3">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-orange-500/10">
                <p className="text-xs text-muted-foreground mb-1">Total Feux</p>
                <p className="text-2xl font-bold text-orange-500">{stats.total}</p>
              </div>
              <div className="p-3 rounded-lg bg-red-500/10">
                <p className="text-xs text-muted-foreground mb-1">
                  Haute Confiance
                </p>
                <p className="text-2xl font-bold text-red-500">
                  {stats.highConfidence}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-yellow-500/10">
                <p className="text-xs text-muted-foreground mb-1">
                  Luminosité Moy.
                </p>
                <p className="text-2xl font-bold text-yellow-500">
                  {stats.avgBrightness}K
                </p>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden border border-border">
              <MapComponent fires={data || []} />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

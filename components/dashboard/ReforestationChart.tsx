"use client";

import { Trees, AlertCircle, TrendingUp } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { LineChart } from "@/components/charts/LineChart";
import { useReforestationMetrics } from "@/hooks/useReforestation";
import { formatNumber } from "@/lib/utils";

export function ReforestationChart() {
  const { data, isLoading, error } = useReforestationMetrics();

  if (error) {
    return (
      <Card className="glass-effect">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trees className="h-5 w-5" />
            Progrès de la Reforestation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-4 w-4" />
            <p className="text-sm">Échec du chargement des données de reforestation</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const chartData =
    data?.map((metric) => ({
      name: new Date(metric.month).toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
      }),
      value: metric.treesPlanted,
      label: `${formatNumber(metric.treesPlanted)} trees`,
    })) || [];

  const totalTrees =
    data?.reduce((sum, metric) => sum + metric.treesPlanted, 0) || 0;
  const totalCarbon =
    data?.reduce((sum, metric) => sum + metric.carbonOffset, 0) || 0;
  const totalArea =
    data?.reduce((sum, metric) => sum + metric.areaReforested, 0) || 0;

  return (
    <Card className="glass-effect">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Trees className="h-5 w-5" />
              Progrès de la Reforestation
            </CardTitle>
            <CardDescription>
              Initiative communautaire de plantation d&apos;arbres
            </CardDescription>
          </div>
          <Badge variant="outline" className="text-primary border-primary">
            <TrendingUp className="h-3 w-3 mr-1" />
            Données Simulées
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-64 w-full" />
            <div className="grid grid-cols-3 gap-4">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-primary/10">
                <p className="text-sm text-muted-foreground mb-1">
                  Arbres Plantés
                </p>
                <p className="text-2xl font-bold text-primary">
                  {formatNumber(totalTrees)}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-accent/10">
                <p className="text-sm text-muted-foreground mb-1">
                  Compensation Carbone
                </p>
                <p className="text-2xl font-bold text-accent">
                  {formatNumber(totalCarbon)} kg
                </p>
              </div>
              <div className="p-4 rounded-lg bg-secondary/10">
                <p className="text-sm text-muted-foreground mb-1">
                  Zone Restaurée
                </p>
                <p className="text-2xl font-bold text-secondary">
                  {formatNumber(totalArea, 1)} ha
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">
                Tendance Mensuelle de Plantation d&apos;Arbres
              </h4>
              <LineChart
                data={chartData}
                xAxisKey="name"
                yAxisKey="value"
                color="#10b981"
                height={250}
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

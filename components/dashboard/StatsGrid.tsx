"use client";

import { Wind, Zap, Flame, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "@/lib/utils";

interface StatsGridProps {
  averageAQI?: number;
  carbonIntensity?: number;
  activeWildfires?: number;
  totalObservations?: number;
  isLoading?: boolean;
}

export function StatsGrid({
  averageAQI,
  carbonIntensity,
  activeWildfires,
  totalObservations,
  isLoading = false,
}: StatsGridProps) {
  const stats = [
    {
      title: "IQA Moyen",
      value: averageAQI,
      suffix: "",
      icon: Wind,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Intensité Carbone",
      value: carbonIntensity,
      suffix: " gCO₂/kWh",
      icon: Zap,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      title: "Feux Actifs",
      value: activeWildfires,
      suffix: "",
      icon: Flame,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      title: "Observations",
      value: totalObservations,
      suffix: "",
      icon: Eye,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((_stat, index) => (
          <Card key={index} className="glass-effect">
            <CardContent className="p-6">
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card
            key={index}
            className="glass-effect glass-hover transition-all duration-300"
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {stat.title}
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {stat.value !== undefined
                    ? `${formatNumber(stat.value, stat.suffix ? 0 : 0)}${stat.suffix}`
                    : "—"}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

"use client";

import { Binoculars, AlertCircle } from "lucide-react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRecentObservations } from "@/hooks/useBiodiversity";
import { formatRelativeTime } from "@/lib/utils";

export function BiodiversitySection() {
  const { data, isLoading, error } = useRecentObservations();

  if (error) {
    return (
      <Card className="glass-effect">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Binoculars className="h-5 w-5" />
            Observations de la Biodiversité
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-4 w-4" />
            <p className="text-sm">Échec du chargement des données de biodiversité</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getTaxaIcon = (taxa: string) => {
    const icons: Record<string, string> = {
      Aves: "🦅",
      Mammalia: "🦁",
      Reptilia: "🦎",
      Amphibia: "🐸",
      Insecta: "🦋",
      Plantae: "🌱",
      Fungi: "🍄",
    };
    return icons[taxa] || "🔬";
  };

  const filterByTaxa = (taxa?: string) => {
    if (!data || !taxa) return data;
    return data.filter((obs) => obs.taxon.iconic_taxon_name === taxa);
  };

  const uniqueTaxa = data
    ? Array.from(new Set(data.map((obs) => obs.taxon.iconic_taxon_name)))
    : [];

  return (
    <Card className="glass-effect">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Binoculars className="h-5 w-5" />
          Observations de la Biodiversité
        </CardTitle>
        <CardDescription>Observations récentes de la faune dans le monde</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-48 w-full" />
            ))}
          </div>
        ) : (
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="all">Tout</TabsTrigger>
              {uniqueTaxa.slice(0, 4).map((taxa) => (
                <TabsTrigger key={taxa} value={taxa}>
                  {getTaxaIcon(taxa)} {taxa}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="all">
              <ObservationGrid observations={data || []} />
            </TabsContent>

            {uniqueTaxa.map((taxa) => (
              <TabsContent key={taxa} value={taxa}>
                <ObservationGrid observations={filterByTaxa(taxa) || []} />
              </TabsContent>
            ))}
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
}

function ObservationGrid({
  observations,
}: {
  observations: Array<{
    id: number;
    taxon: {
      preferred_common_name?: string;
      name: string;
      iconic_taxon_name: string;
      default_photo?: {
        medium_url: string;
      };
    };
    place_guess?: string;
    time_observed_at: string;
    quality_grade: string;
  }>;
}) {
  if (observations.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        Aucune observation trouvée pour cette catégorie
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {observations.map((obs) => (
        <div
          key={obs.id}
          className="group rounded-lg overflow-hidden bg-muted/30 hover:bg-muted/50 transition-all duration-300"
        >
          <div className="aspect-video relative bg-muted overflow-hidden">
            {obs.taxon.default_photo?.medium_url ? (
              <Image
                src={obs.taxon.default_photo.medium_url}
                alt={obs.taxon.preferred_common_name || obs.taxon.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-4xl">
                🔬
              </div>
            )}
            <div className="absolute top-2 right-2">
              <Badge variant="secondary" className="text-xs">
                {obs.quality_grade}
              </Badge>
            </div>
          </div>
          <div className="p-3">
            <h4 className="font-semibold text-foreground mb-1 line-clamp-1">
              {obs.taxon.preferred_common_name || obs.taxon.name}
            </h4>
            <p className="text-xs text-muted-foreground italic mb-2">
              {obs.taxon.name}
            </p>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="line-clamp-1">{obs.place_guess || "Unknown"}</span>
              <span>{formatRelativeTime(obs.time_observed_at)}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

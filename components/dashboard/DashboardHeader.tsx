"use client";

import { Leaf, Clock } from "lucide-react";
import { formatRelativeTime } from "@/lib/utils";
import { useEffect, useState } from "react";

export function DashboardHeader() {
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-lg bg-primary/10">
          <Leaf className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-foreground">
            Tableau de Bord EcoTrack
          </h1>
          <p className="text-muted-foreground">
            Analytique et informations environnementales en temps réel
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
        <Clock className="h-4 w-4" />
        <span>Dernière mise à jour : {formatRelativeTime(lastUpdate)}</span>
      </div>
    </div>
  );
}

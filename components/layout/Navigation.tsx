"use client";

import { Leaf } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Navigation() {
  return (
    <nav className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Leaf className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">EcoTrack</h1>
              <p className="text-xs text-muted-foreground">
                Analytique Environnementale
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="outline" className="hidden sm:flex">
              Données en Direct
            </Badge>
          </div>
        </div>
      </div>
    </nav>
  );
}

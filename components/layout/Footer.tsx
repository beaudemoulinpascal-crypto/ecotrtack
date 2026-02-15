"use client";

import { ExternalLink, Github, Globe } from "lucide-react";

export function Footer() {
  const apiSources = [
    {
      name: "WAQI",
      description: "Qualité de l'Air",
      url: "https://aqicn.org/api/",
    },
    {
      name: "CO2 Signal",
      description: "Intensité Carbone",
      url: "https://co2signal.com/",
    },
    {
      name: "NASA FIRMS",
      description: "Détection Feux de Forêt",
      url: "https://firms.nasa.gov/",
    },
    {
      name: "iNaturalist",
      description: "Biodiversité",
      url: "https://www.inaturalist.org/",
    },
  ];

  return (
    <footer className="border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">
              À propos d&apos;EcoTrack
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Un tableau de bord d&apos;analytique environnementale complet combinant des
              données en temps réel de sources multiples pour fournir des informations
              sur la qualité de l&apos;air, les émissions de carbone, les feux de forêt et la biodiversité.
            </p>
            <p className="text-xs text-muted-foreground">
              Développé avec Next.js 14, TypeScript et Tailwind CSS
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">
              Sources de Données
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {apiSources.map((source) => (
                <a
                  key={source.name}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors p-2 rounded-lg hover:bg-muted/50"
                >
                  <ExternalLink className="h-3 w-3" />
                  <div>
                    <p className="font-medium">{source.name}</p>
                    <p className="text-xs">{source.description}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground text-center sm:text-left">
            <p>© {new Date().getFullYear()} EcoTrack Dashboard. Créé à des fins de démonstration.</p>
            <p className="mt-1">
              Créé par{" "}
              <a
                href="https://ethiccode.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 font-medium underline underline-offset-2 transition-colors"
              >
                ethiccode.fr
              </a>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Globe className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-6 p-4 rounded-lg bg-muted/30">
          <p className="text-xs text-muted-foreground text-center">
            <strong>Disclaimer:</strong> This dashboard displays mock data when API
            keys are not configured. To view real-time data, add your API keys to
            .env.local file. Reforestation data is simulated for demonstration
            purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}

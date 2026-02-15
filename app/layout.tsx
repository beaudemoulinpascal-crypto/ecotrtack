import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/components/providers/query-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EcoTrack Dashboard - Analytique Environnementale",
  description: "Tableau de bord de données environnementales en temps réel suivant la qualité de l'air, l'intensité carbone, les feux de forêt et la biodiversité",
  keywords: ["environnement", "qualité de l'air", "carbone", "feux de forêt", "biodiversité", "durabilité"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body className={inter.className}>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}

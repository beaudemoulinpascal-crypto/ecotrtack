import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format AQI value to category and color class
 */
export function getAQICategory(aqi: number): {
  category: string;
  colorClass: string;
  description: string;
} {
  if (aqi <= 50) {
    return {
      category: "Bon",
      colorClass: "aqi-good",
      description: "La qualité de l'air est satisfaisante",
    };
  } else if (aqi <= 100) {
    return {
      category: "Modéré",
      colorClass: "aqi-moderate",
      description: "Acceptable pour la plupart des gens",
    };
  } else if (aqi <= 150) {
    return {
      category: "Mauvais pour les groupes sensibles",
      colorClass: "aqi-unhealthy-sensitive",
      description: "Les groupes sensibles peuvent subir des effets",
    };
  } else if (aqi <= 200) {
    return {
      category: "Mauvais",
      colorClass: "aqi-unhealthy",
      description: "Tout le monde peut subir des effets",
    };
  } else if (aqi <= 300) {
    return {
      category: "Very Mauvais",
      colorClass: "aqi-very-unhealthy",
      description: "Alerte santé",
    };
  } else {
    return {
      category: "Dangereux",
      colorClass: "aqi-hazardous",
      description: "Conditions d'urgence",
    };
  }
}

/**
 * Format number with units
 */
export function formatNumber(value: number, decimals: number = 0): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Format date to relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(date: Date | string): string {
  const now = new Date();
  const targetDate = typeof date === "string" ? new Date(date) : date;
  const diffInMs = now.getTime() - targetDate.getTime();
  const diffInMinutes = Math.floor(diffInMs / 60000);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInMinutes < 1) return "à l'instant";
  if (diffInMinutes < 60) return `${diffInMinutes}m il y a`;
  if (diffInHours < 24) return `${diffInHours}h il y a`;
  if (diffInDays < 7) return `${diffInDays}j il y a`;

  return targetDate.toLocaleDateString();
}

import { ReforestationMetrics, ReforestationProject } from "@/types";

export const mockReforestationMetrics: ReforestationMetrics[] = [
  {
    month: "2023-07",
    treesPlanted: 1250,
    carbonOffset: 625,
    areaReforested: 5.2,
    volunteers: 45,
  },
  {
    month: "2023-08",
    treesPlanted: 1680,
    carbonOffset: 840,
    areaReforested: 7.1,
    volunteers: 58,
  },
  {
    month: "2023-09",
    treesPlanted: 1920,
    carbonOffset: 960,
    areaReforested: 8.3,
    volunteers: 62,
  },
  {
    month: "2023-10",
    treesPlanted: 2150,
    carbonOffset: 1075,
    areaReforested: 9.5,
    volunteers: 71,
  },
  {
    month: "2023-11",
    treesPlanted: 1890,
    carbonOffset: 945,
    areaReforested: 8.1,
    volunteers: 55,
  },
  {
    month: "2023-12",
    treesPlanted: 1420,
    carbonOffset: 710,
    areaReforested: 6.3,
    volunteers: 48,
  },
  {
    month: "2024-01",
    treesPlanted: 2340,
    carbonOffset: 1170,
    areaReforested: 10.2,
    volunteers: 78,
  },
];

export const mockReforestationProjects: ReforestationProject[] = [
  {
    name: "Amazon Rainforest Restoration",
    location: "Brazil",
    startDate: "2023-03-15",
    totalTrees: 8450,
    targetTrees: 12000,
    status: "active",
    progress: 70.4,
  },
  {
    name: "European Forest Recovery",
    location: "Germany, France",
    startDate: "2023-06-01",
    totalTrees: 5230,
    targetTrees: 8000,
    status: "active",
    progress: 65.4,
  },
  {
    name: "Urban Green Corridors",
    location: "Multiple Cities",
    startDate: "2023-01-10",
    totalTrees: 3420,
    targetTrees: 3500,
    status: "active",
    progress: 97.7,
  },
  {
    name: "Coastal Mangrove Initiative",
    location: "Southeast Asia",
    startDate: "2022-09-20",
    totalTrees: 6800,
    targetTrees: 6500,
    status: "completed",
    progress: 100,
  },
];

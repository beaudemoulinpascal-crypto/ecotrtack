import { BiodiversityObservation, BiodiversityResponse, Species } from "@/types";

export const mockBiodiversityData: BiodiversityObservation[] = [
  {
    id: 1,
    quality_grade: "research",
    time_observed_at: "2024-01-14T10:30:00Z",
    taxon: {
      id: 47219,
      name: "Turdus merula",
      rank: "species",
      common_name: {
        name: "Eurasian Blackbird",
      },
      preferred_common_name: "Eurasian Blackbird",
      iconic_taxon_name: "Aves",
      default_photo: {
        square_url: "https://static.inaturalist.org/photos/47219/square.jpg",
        medium_url: "https://static.inaturalist.org/photos/47219/medium.jpg",
      },
    },
    geojson: {
      type: "Point",
      coordinates: [2.3522, 48.8566],
    },
    place_guess: "Paris, France",
    user: {
      login: "naturalist_fr",
    },
    photos: [
      {
        id: 101,
        url: "https://static.inaturalist.org/photos/47219/medium.jpg",
        attribution: "(c) naturalist_fr",
      },
    ],
  },
  {
    id: 2,
    quality_grade: "research",
    time_observed_at: "2024-01-14T14:15:00Z",
    taxon: {
      id: 51775,
      name: "Sciurus carolinensis",
      rank: "species",
      common_name: {
        name: "Eastern Gray Squirrel",
      },
      preferred_common_name: "Eastern Gray Squirrel",
      iconic_taxon_name: "Mammalia",
      default_photo: {
        square_url: "https://static.inaturalist.org/photos/51775/square.jpg",
        medium_url: "https://static.inaturalist.org/photos/51775/medium.jpg",
      },
    },
    geojson: {
      type: "Point",
      coordinates: [-0.1278, 51.5074],
    },
    place_guess: "London, UK",
    user: {
      login: "uk_wildlife",
    },
    photos: [
      {
        id: 102,
        url: "https://static.inaturalist.org/photos/51775/medium.jpg",
        attribution: "(c) uk_wildlife",
      },
    ],
  },
  {
    id: 3,
    quality_grade: "research",
    time_observed_at: "2024-01-13T09:45:00Z",
    taxon: {
      id: 84735,
      name: "Danaus plexippus",
      rank: "species",
      common_name: {
        name: "Monarch Butterfly",
      },
      preferred_common_name: "Monarch Butterfly",
      iconic_taxon_name: "Insecta",
      default_photo: {
        square_url: "https://static.inaturalist.org/photos/84735/square.jpg",
        medium_url: "https://static.inaturalist.org/photos/84735/medium.jpg",
      },
    },
    geojson: {
      type: "Point",
      coordinates: [-74.006, 40.7128],
    },
    place_guess: "New York, USA",
    user: {
      login: "butterfly_watch",
    },
    photos: [
      {
        id: 103,
        url: "https://static.inaturalist.org/photos/84735/medium.jpg",
        attribution: "(c) butterfly_watch",
      },
    ],
  },
  {
    id: 4,
    quality_grade: "needs_id",
    time_observed_at: "2024-01-12T16:20:00Z",
    taxon: {
      id: 47651,
      name: "Hyla japonica",
      rank: "species",
      common_name: {
        name: "Japanese Tree Frog",
      },
      preferred_common_name: "Japanese Tree Frog",
      iconic_taxon_name: "Amphibia",
      default_photo: {
        square_url: "https://static.inaturalist.org/photos/47651/square.jpg",
        medium_url: "https://static.inaturalist.org/photos/47651/medium.jpg",
      },
    },
    geojson: {
      type: "Point",
      coordinates: [139.6503, 35.6762],
    },
    place_guess: "Tokyo, Japan",
    user: {
      login: "japan_nature",
    },
    photos: [
      {
        id: 104,
        url: "https://static.inaturalist.org/photos/47651/medium.jpg",
        attribution: "(c) japan_nature",
      },
    ],
  },
  {
    id: 5,
    quality_grade: "research",
    time_observed_at: "2024-01-11T07:30:00Z",
    taxon: {
      id: 40784,
      name: "Cacatua galerita",
      rank: "species",
      common_name: {
        name: "Sulphur-crested Cockatoo",
      },
      preferred_common_name: "Sulphur-crested Cockatoo",
      iconic_taxon_name: "Aves",
      default_photo: {
        square_url: "https://static.inaturalist.org/photos/40784/square.jpg",
        medium_url: "https://static.inaturalist.org/photos/40784/medium.jpg",
      },
    },
    geojson: {
      type: "Point",
      coordinates: [151.2093, -33.8688],
    },
    place_guess: "Sydney, Australia",
    user: {
      login: "aussie_birds",
    },
    photos: [
      {
        id: 105,
        url: "https://static.inaturalist.org/photos/40784/medium.jpg",
        attribution: "(c) aussie_birds",
      },
    ],
  },
  {
    id: 6,
    quality_grade: "research",
    time_observed_at: "2024-01-10T11:00:00Z",
    taxon: {
      id: 41933,
      name: "Panthera tigris",
      rank: "species",
      common_name: {
        name: "Tiger",
      },
      preferred_common_name: "Tiger",
      iconic_taxon_name: "Mammalia",
      default_photo: {
        square_url: "https://static.inaturalist.org/photos/41933/square.jpg",
        medium_url: "https://static.inaturalist.org/photos/41933/medium.jpg",
      },
    },
    geojson: {
      type: "Point",
      coordinates: [72.8777, 19.076],
    },
    place_guess: "Mumbai, India",
    user: {
      login: "india_wildlife",
    },
    photos: [
      {
        id: 106,
        url: "https://static.inaturalist.org/photos/41933/medium.jpg",
        attribution: "(c) india_wildlife",
      },
    ],
  },
];

export const mockBiodiversityResponse: BiodiversityResponse = {
  total_results: mockBiodiversityData.length,
  page: 1,
  per_page: 20,
  results: mockBiodiversityData,
};

export const mockSpecies: Species[] = mockBiodiversityData.map((obs) => ({
  id: obs.taxon.id,
  name: obs.taxon.name,
  commonName: obs.taxon.preferred_common_name,
  rank: obs.taxon.rank,
  photoUrl: obs.taxon.default_photo?.medium_url,
  observationCount: 1,
  iconicTaxon: obs.taxon.iconic_taxon_name,
}));

# 🌍 EcoTrack Dashboard

![Next.js](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

A comprehensive, real-time environmental analytics dashboard combining data from multiple sources to provide insights on **air quality**, **carbon emissions**, **wildfires**, and **biodiversity**. Built as a portfolio showcase demonstrating modern web development practices and environmental awareness.

## ✨ Features

- 📊 **Real-time Air Quality Monitoring** - Track AQI readings from major cities worldwide
- ⚡ **Carbon Intensity Tracking** - Monitor carbon emissions by region
- 🔥 **Wildfire Detection** - Interactive map showing active wildfires globally
- 🦋 **Biodiversity Observations** - Recent wildlife sightings from iNaturalist
- 🌳 **Reforestation Progress** - Mock data tracking tree planting initiatives
- 🌙 **Dark Mode Design** - Modern glassmorphism UI with smooth animations
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile
- 🔄 **Auto-refresh** - Data updates automatically at configured intervals
- 🎭 **Demo Mode** - Works out of the box with mock data

## 🚀 Demo

The dashboard runs in **demo mode** by default, displaying realistic mock data. To view real-time environmental data, add your API keys to `.env.local`.

## 🛠️ Tech Stack

### Core
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript 5.3](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/)

### UI & Components
- **Component Library**: [shadcn/ui](https://ui.shadcn.com/)
- **Charts**: [Recharts 2.10](https://recharts.org/)
- **Maps**: [React Leaflet 4.2](https://react-leaflet.js.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion 11](https://www.framer.com/motion/)

### Data & State
- **Data Fetching**: [TanStack Query v5](https://tanstack.com/query) (React Query)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Date Utilities**: [date-fns 3.0](https://date-fns.org/)

## 📦 Installation

### Prerequisites
- Node.js 18.x or higher
- npm, yarn, or pnpm

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ecotrack
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Configure environment variables** (Optional)
   ```bash
   cp .env.example .env.local
   ```

   Add your API keys to `.env.local`:
   ```env
   NEXT_PUBLIC_WAQI_API_KEY=your_waqi_key
   NEXT_PUBLIC_CO2_SIGNAL_API_KEY=your_co2signal_key
   NEXT_PUBLIC_NASA_FIRMS_API_KEY=your_nasa_firms_key
   ```

4. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 API Configuration

### Getting API Keys

| API | Provider | Free Tier | Sign Up |
|-----|----------|-----------|---------|
| **Air Quality** | WAQI | 1,000 req/day | [aqicn.org/api](https://aqicn.org/api/) |
| **Carbon Intensity** | CO2 Signal | 100 req/day | [co2signal.com](https://co2signal.com/) |
| **Wildfires** | NASA FIRMS | Unlimited | [firms.nasa.gov/api](https://firms.nasa.gov/api/) |
| **Biodiversity** | iNaturalist | Public API | No key needed |

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Air Quality - WAQI (https://aqicn.org/api/)
NEXT_PUBLIC_WAQI_API_KEY=your_waqi_api_key_here

# Carbon Intensity - CO2 Signal (https://co2signal.com/)
NEXT_PUBLIC_CO2_SIGNAL_API_KEY=your_co2signal_api_key_here

# Wildfires - NASA FIRMS (https://firms.nasa.gov/api/)
NEXT_PUBLIC_NASA_FIRMS_API_KEY=your_nasa_firms_api_key_here
```

> **Note**: The dashboard automatically falls back to mock data if API keys are missing or invalid.

## 📁 Project Structure

```
ecotrack/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Main dashboard page
│   └── globals.css             # Global styles + Tailwind
├── components/
│   ├── ui/                     # shadcn/ui components
│   │   ├── card.tsx
│   │   ├── button.tsx
│   │   ├── badge.tsx
│   │   └── ...
│   ├── dashboard/              # Dashboard-specific components
│   │   ├── DashboardHeader.tsx
│   │   ├── StatsGrid.tsx
│   │   ├── AirQualityCard.tsx
│   │   ├── CarbonIntensityCard.tsx
│   │   ├── WildfiresMap.tsx
│   │   ├── BiodiversitySection.tsx
│   │   └── ReforestationChart.tsx
│   ├── charts/                 # Reusable chart components
│   │   ├── LineChart.tsx
│   │   ├── BarChart.tsx
│   │   └── RadialChart.tsx
│   ├── layout/                 # Layout components
│   │   ├── Navigation.tsx
│   │   └── Footer.tsx
│   └── providers/
│       └── query-provider.tsx  # React Query provider
├── hooks/                      # Custom React hooks
│   ├── useAirQuality.ts
│   ├── useCarbonIntensity.ts
│   ├── useWildfires.ts
│   ├── useBiodiversity.ts
│   └── useReforestation.ts
├── lib/
│   ├── api/                    # API service functions
│   │   ├── client.ts
│   │   ├── air-quality.ts
│   │   ├── carbon.ts
│   │   ├── wildfires.ts
│   │   └── biodiversity.ts
│   ├── mock-data/              # Mock data for demo mode
│   │   ├── air-quality.mock.ts
│   │   ├── carbon.mock.ts
│   │   ├── wildfires.mock.ts
│   │   ├── biodiversity.mock.ts
│   │   └── reforestation.mock.ts
│   ├── utils.ts                # Utility functions
│   └── constants.ts            # Global constants
├── types/                      # TypeScript type definitions
│   ├── api.types.ts
│   ├── dashboard.types.ts
│   └── index.ts
├── public/                     # Static assets
├── .env.example                # Environment variables template
├── next.config.js              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies and scripts
```

## 🎨 Design System

### Color Palette (Dark Mode)

- **Background**: `#0a0e14` (Deep dark)
- **Surface**: `#141b25` (Cards with glassmorphism)
- **Primary Green**: `#10b981` (Emerald - environmental theme)
- **Secondary Blue**: `#3b82f6` (Blue)
- **Accent Teal**: `#14b8a6` (Teal)
- **Text**: `#e5e7eb` (Light gray)
- **Muted**: `#6b7280` (Medium gray)

### AQI Color Coding

- **0-50** (Good): Green `#10b981`
- **51-100** (Moderate): Yellow `#eab308`
- **101-150** (Unhealthy for Sensitive): Orange `#f97316`
- **151-200** (Unhealthy): Red `#ef4444`
- **201-300** (Very Unhealthy): Purple `#a855f7`
- **301+** (Hazardous): Pink `#ec4899`

### Glassmorphism Style

```css
background: rgba(20, 27, 37, 0.6);
backdrop-filter: blur(12px);
border: 1px solid rgba(255, 255, 255, 0.1);
```

## 📊 Data Sources

### Air Quality (WAQI)
- **Provider**: World Air Quality Index
- **Coverage**: 100+ countries, 10,000+ stations
- **Update Frequency**: Hourly
- **Metrics**: AQI, PM2.5, PM10, O3, NO2, SO2, CO

### Carbon Intensity (CO2 Signal)
- **Provider**: Electricity Maps
- **Coverage**: 160+ regions worldwide
- **Update Frequency**: Hourly
- **Metrics**: gCO2eq/kWh, Fossil fuel percentage

### Wildfires (NASA FIRMS)
- **Provider**: NASA Fire Information for Resource Management System
- **Coverage**: Global
- **Update Frequency**: Near real-time (3-5 hours)
- **Satellites**: MODIS, VIIRS
- **Metrics**: Brightness, Confidence, FRP (Fire Radiative Power)

### Biodiversity (iNaturalist)
- **Provider**: iNaturalist
- **Coverage**: Global community observations
- **Database**: 100M+ observations, 400K+ species
- **Quality Grades**: Research, Needs ID, Casual

### Reforestation (Mock Data)
- **Type**: Demonstration data
- **Purpose**: Showcase charting capabilities
- **Metrics**: Trees planted, Carbon offset, Area restored

## 🚀 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ecotrack)

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Add environment variables in project settings
4. Deploy!

### Other Platforms

The project is compatible with any hosting platform supporting Next.js:
- **Netlify**: Use `next-on-netlify`
- **AWS Amplify**: Connect GitHub repository
- **Docker**: Use included Dockerfile (if provided)

## 📝 Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler check
```

## 🔧 Configuration

### Auto-refresh Intervals

Defined in `lib/constants.ts`:

```typescript
export const REFRESH_INTERVALS = {
  AIR_QUALITY: 5 * 60 * 1000,        // 5 minutes
  CARBON_INTENSITY: 30 * 60 * 1000,  // 30 minutes
  WILDFIRES: 60 * 60 * 1000,         // 1 hour
  BIODIVERSITY: 60 * 60 * 1000,      // 1 hour
}
```

### Default Cities & Zones

Configure monitored locations in `lib/constants.ts`:

```typescript
export const DEFAULT_CITIES = [
  "Paris", "London", "New York",
  "Tokyo", "Sydney", "Mumbai"
]

export const DEFAULT_ZONES = [
  "FR",    // France
  "GB",    // United Kingdom
  "US-CA", // California, USA
  "DE"     // Germany
]
```

## 🐛 Troubleshooting

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

### TypeScript Errors

Ensure strict mode is properly configured:
```bash
npm run type-check
```

### API Rate Limiting

If you exceed API rate limits:
1. Check current usage in API provider dashboard
2. Implement caching strategy (already configured with React Query)
3. Increase `staleTime` in custom hooks
4. Consider upgrading to paid tier

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **shadcn/ui** for the beautiful component library
- **WAQI**, **CO2 Signal**, **NASA FIRMS**, and **iNaturalist** for providing environmental data APIs
- **Vercel** for Next.js and hosting platform
- **Tailwind Labs** for Tailwind CSS

## 📧 Contact

Project Link: [https://github.com/yourusername/ecotrack](https://github.com/yourusername/ecotrack)

---

**Built with 💚 for a sustainable future**

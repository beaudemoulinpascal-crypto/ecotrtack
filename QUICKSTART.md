# 🚀 EcoTrack Dashboard - Quick Start Guide

## Démarrage Rapide (5 minutes)

### 1. Installation des dépendances
```bash
cd /opt/lampp/htdocs/ecotrack
npm install
```

### 2. Lancement en mode démo (sans clés API)
```bash
npm run dev
```

Ouvrez votre navigateur sur [http://localhost:3000](http://localhost:3000)

✅ **Vous verrez le dashboard avec des données mockées** - parfait pour tester l'interface!

### 3. Configuration avec données réelles (optionnel)

#### Étape 1: Copier le fichier d'environnement
```bash
cp .env.example .env.local
```

#### Étape 2: Obtenir les clés API (gratuit)

**Air Quality (WAQI)**
1. Visitez [https://aqicn.org/api/](https://aqicn.org/api/)
2. Remplissez le formulaire
3. Recevez votre clé par email (1000 requêtes/jour gratuit)

**Carbon Intensity (CO2 Signal)**
1. Visitez [https://co2signal.com/](https://co2signal.com/)
2. Inscrivez-vous pour un compte gratuit
3. Obtenez votre clé API (100 requêtes/jour gratuit)

**Wildfires (NASA FIRMS)**
1. Visitez [https://firms.nasa.gov/api/](https://firms.nasa.gov/api/)
2. Créez un compte NASA Earthdata
3. Enregistrez votre application
4. Obtenez votre MAP_KEY (illimité gratuit)

**Biodiversity (iNaturalist)**
- Pas de clé nécessaire! L'API publique fonctionne sans authentification

#### Étape 3: Ajouter les clés dans .env.local

Ouvrez `.env.local` et remplacez les valeurs:

```env
NEXT_PUBLIC_WAQI_API_KEY=votre_clé_waqi_ici
NEXT_PUBLIC_CO2_SIGNAL_API_KEY=votre_clé_co2signal_ici
NEXT_PUBLIC_NASA_FIRMS_API_KEY=votre_clé_nasa_ici
```

#### Étape 4: Redémarrer le serveur
```bash
# Ctrl+C pour arrêter le serveur
npm run dev
```

🎉 **Maintenant vous voyez des données réelles!**

## Commandes Utiles

```bash
# Développement
npm run dev              # Démarre le serveur de développement

# Production
npm run build            # Compile pour la production
npm run start            # Lance le serveur de production

# Qualité du code
npm run lint             # Vérifie les erreurs ESLint
```

## Structure Rapide

```
📁 ecotrack/
├── 📁 app/              → Pages Next.js (layout, page)
├── 📁 components/       → Composants React
│   ├── ui/             → Composants shadcn/ui
│   ├── dashboard/      → Composants du dashboard
│   ├── charts/         → Graphiques réutilisables
│   └── layout/         → Navigation, Footer
├── 📁 hooks/            → Custom hooks React Query
├── 📁 lib/              → Services API et utilitaires
│   ├── api/            → Appels API
│   ├── mock-data/      → Données de démo
│   ├── utils.ts        → Fonctions utilitaires
│   └── constants.ts    → Constantes globales
└── 📁 types/            → Types TypeScript
```

## Personnalisation Rapide

### Changer les villes surveillées

Éditez `lib/constants.ts`:

```typescript
export const DEFAULT_CITIES = [
  "Paris",
  "London",
  "New York",
  // Ajoutez vos villes ici
];
```

### Modifier les intervalles de rafraîchissement

Éditez `lib/constants.ts`:

```typescript
export const REFRESH_INTERVALS = {
  AIR_QUALITY: 5 * 60 * 1000,        // 5 minutes
  CARBON_INTENSITY: 30 * 60 * 1000,  // 30 minutes
  // Modifiez selon vos besoins
};
```

### Changer les couleurs du thème

Éditez `app/globals.css`:

```css
:root {
  --primary: 142 76% 36%;     /* Vert principal */
  --secondary: 217 91% 60%;   /* Bleu secondaire */
  --accent: 172 66% 50%;      /* Accent teal */
  /* Modifiez ces valeurs HSL */
}
```

## Déploiement sur Vercel (5 minutes)

1. Poussez votre code sur GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/votre-username/ecotrack.git
   git push -u origin main
   ```

2. Visitez [vercel.com](https://vercel.com) et connectez-vous avec GitHub

3. Cliquez sur "New Project" et importez votre repo

4. Ajoutez vos variables d'environnement dans les settings

5. Cliquez sur "Deploy" 🚀

## Problèmes Courants

### Le build échoue
```bash
# Nettoyer le cache
rm -rf .next node_modules
npm install
npm run build
```

### Les données ne se chargent pas
1. Vérifiez que vos clés API sont correctes dans `.env.local`
2. Vérifiez la console du navigateur pour les erreurs
3. Vérifiez que vous n'avez pas dépassé les limites de l'API

### Erreurs TypeScript
```bash
npm run type-check
```

## Support

- 📖 Documentation complète: `README.md`
- 🐛 Bugs: Créez une issue sur GitHub
- 💬 Questions: Ouvrez une discussion sur GitHub

## Ressources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [TanStack Query](https://tanstack.com/query)
- [React Leaflet](https://react-leaflet.js.org/)

---

**Bon développement! 🌍💚**

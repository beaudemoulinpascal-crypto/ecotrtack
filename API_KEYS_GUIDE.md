# 🔑 Guide : Obtenir les Clés API Gratuites

Pour avoir les **vraies données en temps réel**, vous devez obtenir des clés API gratuites.

## 📋 APIs Nécessaires

### 1. 🌬️ WAQI (World Air Quality Index) - GRATUIT

**Pour quoi :** Qualité de l'air en temps réel

**Comment obtenir :**

1. Allez sur : https://aqicn.org/data-platform/token/
2. Cliquez sur "Request API Token"
3. Remplissez le formulaire :
   - Email : votre email
   - Reason : "Environmental dashboard for portfolio"
4. Recevez la clé par email (immédiat)

**Exemple de clé :** `demo` (pour test) ou `abc123def456...`

**Gratuit :** ✅ Oui, 1000 requêtes/minute

---

### 2. ⚡ CO2 Signal (Electricity Maps) - GRATUIT (limité)

**Pour quoi :** Intensité carbone de l'électricité par région

**Comment obtenir :**

1. Allez sur : https://www.electricitymaps.com/free-tier-api
2. Créez un compte gratuit
3. Allez dans Dashboard → API
4. Copiez votre clé API

**Gratuit :** ✅ Oui, limité à 30 requêtes/heure

**Alternative :** Utilisez les données mockées (pas de clé nécessaire)

---

### 3. 🔥 NASA FIRMS (Fire Information) - GRATUIT

**Pour quoi :** Feux de forêt détectés par satellite

**Comment obtenir :**

1. Allez sur : https://firms.modaps.eosdis.nasa.gov/api/area/
2. Cliquez sur "Request API Key"
3. Remplissez le formulaire :
   - Email : votre email
   - Organization : "Personal project"
4. Recevez la clé par email (immédiat)

**Gratuit :** ✅ Oui, illimité

---

### 4. 🦎 iNaturalist (Biodiversité) - PAS DE CLÉ NÉCESSAIRE

**Pour quoi :** Observations de la biodiversité

**API Publique :** L'API iNaturalist est publique, pas besoin de clé !

---

## 📝 Fichier .env.local

Une fois que vous avez les clés, créez le fichier `.env.local` :

```bash
cd /opt/lampp/htdocs/ecotrack
nano .env.local
```

**Contenu :**

```env
# Air Quality - WAQI
NEXT_PUBLIC_WAQI_API_KEY=votre_clé_waqi_ici

# Carbon Intensity - CO2 Signal (Optionnel)
NEXT_PUBLIC_CO2_SIGNAL_API_KEY=votre_clé_co2_ici

# Wildfires - NASA FIRMS
NEXT_PUBLIC_NASA_FIRMS_API_KEY=votre_clé_nasa_ici
```

**Note :** Si vous n'avez pas la clé CO2 Signal, supprimez la ligne. L'app utilisera des données mockées pour cette section uniquement.

---

## 🚀 Selon Votre Solution de Déploiement

### Solution 1 : Vercel CLI

```bash
vercel env add NEXT_PUBLIC_WAQI_API_KEY
# Entrez votre clé quand demandé

vercel env add NEXT_PUBLIC_CO2_SIGNAL_API_KEY
# Entrez votre clé quand demandé

vercel env add NEXT_PUBLIC_NASA_FIRMS_API_KEY
# Entrez votre clé quand demandé

# Redéployer
vercel --prod
```

### Solution 2 : IONOS Deploy Now

1. Allez dans les paramètres du projet
2. Section "Environment Variables"
3. Ajoutez :
   - `NEXT_PUBLIC_WAQI_API_KEY` = votre clé
   - `NEXT_PUBLIC_CO2_SIGNAL_API_KEY` = votre clé
   - `NEXT_PUBLIC_NASA_FIRMS_API_KEY` = votre clé
4. Redéployez

### Solution 3 : VPS SSH

```bash
# Créer .env.local localement
nano .env.local
# Ajoutez vos clés

# Utiliser le script de déploiement
./deploy-ssh.sh
```

---

## ✅ Vérification

Après déploiement avec les clés :

1. Le banner **"Mode Démo Actif"** devrait **disparaître**
2. Les données seront **différentes** à chaque visite
3. Les cartes afficheront des données **en temps réel**

---

## 🆓 Résumé Coûts

| API | Gratuit ? | Limite | Requis ? |
|-----|-----------|--------|----------|
| WAQI | ✅ Oui | 1000/min | ✅ Oui |
| CO2 Signal | ✅ Oui | 30/heure | ⚠️ Optionnel |
| NASA FIRMS | ✅ Oui | Illimité | ✅ Oui |
| iNaturalist | ✅ Oui | Public | ✅ Automatique |

**Total : 100% GRATUIT** 🎉

---

## 💡 Recommandation

**Minimum pour commencer :**
- ✅ WAQI (air quality)
- ✅ NASA FIRMS (wildfires)
- ⚠️ CO2 Signal : Optionnel (utilisera mock data si absent)

Vous aurez déjà **75% de vraies données** avec juste 2 clés gratuites !

---

## 🆘 Besoin d'Aide ?

Si vous avez des questions pour obtenir les clés, dites-moi laquelle pose problème !

# 🚀 Déploiement EcoTrack SANS GitHub

## Méthode 1 : Export Statique + FTP ⚡ (Recommandé pour IONOS Mutualisé)

### ✅ Avantages
- Fonctionne sur hébergement IONOS standard
- Pas besoin de Node.js sur le serveur
- Simple et rapide

### ⚠️ Inconvénients
- Mode démo uniquement (données mockées)
- Pas de server-side rendering
- Images non optimisées automatiquement

---

## 📋 Étapes Détaillées

### 1. Construire le Site Statique

```bash
cd /opt/lampp/htdocs/ecotrack

# Donner les permissions au script
chmod +x build-static.sh

# Lancer le build
./build-static.sh
```

**Ce script va :**
- ✅ Modifier temporairement next.config.js
- ✅ Créer un export statique dans le dossier `out/`
- ✅ Restaurer la configuration originale

### 2. Se Connecter à IONOS via FTP

#### Option A : FileZilla (Interface Graphique)

1. **Télécharger FileZilla** : https://filezilla-project.org/

2. **Informations de connexion IONOS** :
   ```
   Hôte : ftp.votredomaine.fr
   Utilisateur : Votre ID IONOS (généralement un numéro)
   Mot de passe : Votre mot de passe IONOS
   Port : 21
   ```

3. **Trouver vos identifiants** :
   - Connectez-vous sur ionos.fr
   - Allez dans "Hébergement"
   - Cliquez sur votre contrat
   - Trouvez "Accès FTP"

4. **Se connecter et uploader** :
   - Connexion rapide avec vos identifiants
   - Dans le panneau de droite, naviguez vers `/htdocs/`
   - Dans le panneau de gauche, ouvrez le dossier `/opt/lampp/htdocs/ecotrack/out/`
   - **Sélectionnez TOUT le contenu** du dossier `out/`
   - Glissez-déposez vers `/htdocs/`

#### Option B : Ligne de Commande (lftp)

```bash
# Installer lftp si nécessaire
sudo apt-get install lftp

# Se connecter
lftp ftp://votre-id@ftp.votredomaine.fr

# Une fois connecté
cd htdocs
lcd /opt/lampp/htdocs/ecotrack/out
mirror -R --verbose
exit
```

### 3. Configurer .htaccess (Important pour Next.js)

Créez un fichier `.htaccess` dans `/htdocs/` avec ce contenu :

```apache
# Activer la réécriture d'URL
RewriteEngine On

# Rediriger toutes les requêtes vers index.html (SPA)
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.html [L,QSA]

# Compression GZIP
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Cache des assets statiques
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>

# Sécurité
<Files .env.local>
  Order allow,deny
  Deny from all
</Files>
```

### 4. Tester le Site

Visitez votre domaine : `https://votredomaine.fr`

**Vous devriez voir :**
- ✅ Dashboard EcoTrack
- ✅ Banner "Mode Démo Actif"
- ✅ Toutes les sections avec données simulées
- ✅ Footer avec "Créé par ethiccode.fr"

---

## Méthode 2 : Hébergement Node.js via SSH 🖥️

**Si vous avez accès SSH chez IONOS** (VPS ou hébergement avec Node.js)

### Prérequis
- Accès SSH à votre hébergement IONOS
- Node.js 18+ installé (ou possibilité d'installer)

### Étapes

1. **Créer une archive du projet**

```bash
cd /opt/lampp/htdocs
tar -czf ecotrack.tar.gz ecotrack/
```

2. **Transférer via SCP**

```bash
scp ecotrack.tar.gz votre-user@votredomaine.ionos.fr:/htdocs/
```

3. **Se connecter en SSH**

```bash
ssh votre-user@votredomaine.ionos.fr
```

4. **Décompresser et installer**

```bash
cd /htdocs
tar -xzf ecotrack.tar.gz
cd ecotrack
npm install
npm run build
```

5. **Installer PM2**

```bash
npm install -g pm2
pm2 start npm --name "ecotrack" -- start
pm2 save
pm2 startup
```

6. **Configurer le proxy Apache**

Créez `/htdocs/.htaccess` :

```apache
RewriteEngine On
RewriteRule ^$ http://127.0.0.1:3000/ [P,L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ http://127.0.0.1:3000/$1 [P,L]
```

---

## Méthode 3 : Alternatives à IONOS Deploy Now 🌐

### Vercel (Recommandé - Gratuit)

**Sans GitHub :**

```bash
# Installer Vercel CLI
npm install -g vercel

# Depuis le dossier du projet
cd /opt/lampp/htdocs/ecotrack
vercel

# Suivre les instructions
# Vous aurez une URL : https://ecotrack-xxxxx.vercel.app
```

**Avantages :**
- ✅ Gratuit
- ✅ Optimisé pour Next.js
- ✅ HTTPS automatique
- ✅ Déploiement en 2 minutes
- ✅ Support complet des fonctionnalités Next.js

### Netlify

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Depuis le dossier du projet
cd /opt/lampp/htdocs/ecotrack
netlify deploy --prod

# Suivre les instructions
```

### Railway

```bash
# Installer Railway CLI
npm install -g @railway/cli

# Login et deploy
railway login
railway init
railway up
```

---

## 🎯 Quelle Méthode Choisir ?

### Vous avez un hébergement IONOS MUTUALISÉ standard ?
→ **Méthode 1 : Export Statique + FTP**
- Le plus simple
- Fonctionne immédiatement
- Mode démo uniquement

### Vous avez un VPS IONOS ou accès SSH ?
→ **Méthode 2 : Node.js via SSH**
- Fonctionnalités complètes
- Peut utiliser les vraies APIs

### Vous voulez la meilleure solution technique ?
→ **Méthode 3 : Vercel**
- Gratuit, rapide, optimisé
- Pas besoin d'hébergement IONOS

---

## 📊 Comparaison

| Méthode | Difficulté | Coût | Fonctionnalités | APIs Réelles |
|---------|-----------|------|----------------|--------------|
| FTP Statique | ⭐ Facile | Inclus IONOS | Limitées | ❌ Non |
| SSH + Node.js | ⭐⭐⭐ Avancé | VPS requis | Complètes | ✅ Oui |
| Vercel | ⭐⭐ Moyen | Gratuit | Complètes | ✅ Oui |

---

## 🆘 Besoin d'Aide ?

**Dites-moi :**
1. Quel type d'hébergement IONOS avez-vous ?
2. Avez-vous accès SSH ?
3. Préférez-vous utiliser Vercel à la place ?

Je vous guiderai étape par étape ! 🚀

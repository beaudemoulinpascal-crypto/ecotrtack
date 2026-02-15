# 🚀 Guide de Déploiement sur IONOS

## Configuration pour Hébergement IONOS

EcoTrack est une application Next.js qui nécessite Node.js pour fonctionner. Voici les options pour déployer sur IONOS:

### Option 1: IONOS Deploy Now (Recommandée) ⚡

**Deploy Now** est la solution IONOS pour les applications modernes comme Next.js.

#### Étapes:

1. **Connectez votre compte GitHub**
   - Allez sur [deploy-now.ionos.com](https://deploy-now.ionos.com/)
   - Connectez-vous avec votre compte IONOS
   - Autorisez l'accès à GitHub

2. **Créez un nouveau projet**
   - Cliquez sur "New project"
   - Sélectionnez votre repository GitHub "ecotrack"
   - IONOS détecte automatiquement Next.js

3. **Configuration automatique**
   ```yaml
   Build command: npm run build
   Output directory: .next
   Install command: npm install
   Node version: 18.x
   ```

4. **Variables d'environnement**
   Dans les paramètres du projet, ajoutez:
   ```
   NEXT_PUBLIC_WAQI_API_KEY=votre_clé
   NEXT_PUBLIC_CO2_SIGNAL_API_KEY=votre_clé
   NEXT_PUBLIC_NASA_FIRMS_API_KEY=votre_clé
   ```

5. **Déployez**
   - Chaque push sur `main` déclenche un déploiement automatique
   - Votre site sera sur: `https://votre-projet.deploy-now.site`

**Coût**: Inclus dans votre abonnement IONOS Deploy Now

### Option 2: IONOS Hosting Linux (avec Node.js)

Si vous avez un hébergement IONOS avec accès SSH et Node.js:

#### Prérequis:
- Accès SSH à votre hébergement
- Node.js 18+ installé
- PM2 ou un gestionnaire de processus

#### Étapes:

1. **Connexion SSH**
   ```bash
   ssh votre-username@votre-domaine.ionos.fr
   ```

2. **Installer Node.js (si non installé)**
   ```bash
   # Vérifier la version
   node --version

   # Si < 18, installer nvm
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   source ~/.bashrc
   nvm install 18
   nvm use 18
   ```

3. **Cloner votre projet**
   ```bash
   cd /htdocs  # ou votre dossier web
   git clone https://github.com/votre-username/ecotrack.git
   cd ecotrack
   ```

4. **Installer les dépendances**
   ```bash
   npm install
   ```

5. **Créer .env.local**
   ```bash
   cp .env.example .env.local
   nano .env.local
   # Ajoutez vos clés API
   ```

6. **Build de production**
   ```bash
   npm run build
   ```

7. **Démarrer avec PM2**
   ```bash
   # Installer PM2
   npm install -g pm2

   # Démarrer l'application
   pm2 start npm --name "ecotrack" -- start

   # Sauvegarder la configuration
   pm2 save
   pm2 startup
   ```

8. **Configuration Apache/Nginx**

   **Pour Apache** (créer `.htaccess`):
   ```apache
   RewriteEngine On
   RewriteRule ^$ http://127.0.0.1:3000/ [P,L]
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule ^(.*)$ http://127.0.0.1:3000/$1 [P,L]
   ```

   **Pour Nginx**:
   ```nginx
   location / {
       proxy_pass http://localhost:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
   }
   ```

### Option 3: Export Statique (Limitée)

⚠️ **Attention**: Cette option désactive certaines fonctionnalités dynamiques de Next.js.

```bash
# Modifier next.config.js
module.exports = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}

# Build
npm run build

# Upload le dossier 'out' via FTP
```

## 📁 Structure FTP IONOS

Si vous uploadez via FTP:

```
/htdocs/
├── ecotrack/          # Votre application
│   ├── .next/         # Build Next.js
│   ├── node_modules/  # Dépendances
│   ├── public/        # Assets statiques
│   └── ...
└── .htaccess          # Configuration Apache
```

## 🔧 Commandes Utiles

```bash
# Voir les logs PM2
pm2 logs ecotrack

# Redémarrer l'application
pm2 restart ecotrack

# Arrêter l'application
pm2 stop ecotrack

# Mise à jour du code
cd /htdocs/ecotrack
git pull
npm install
npm run build
pm2 restart ecotrack
```

## 🌐 Configuration DNS

1. **Connectez-vous à votre compte IONOS**
2. **Allez dans "Domaines & SSL"**
3. **Gérer les DNS**
4. **Ajoutez un enregistrement A**:
   ```
   Type: A
   Nom: @ (ou www)
   Valeur: IP de votre serveur IONOS
   TTL: 3600
   ```

## ✅ Vérification du Déploiement

Après le déploiement, testez:

1. **Page d'accueil**: `https://votre-domaine.fr`
2. **Mode démo**: Vérifiez que le banner "Mode Démo Actif" s'affiche
3. **Données**: Testez toutes les sections du dashboard
4. **Responsive**: Testez sur mobile et desktop
5. **Performance**: Utilisez [PageSpeed Insights](https://pagespeed.web.dev/)

## 🐛 Dépannage IONOS

### Le site ne s'affiche pas

```bash
# Vérifier que Node.js tourne
pm2 status

# Vérifier les logs
pm2 logs ecotrack

# Vérifier le port
netstat -tulpn | grep :3000
```

### Erreur 502 Bad Gateway

- Vérifiez que PM2 tourne: `pm2 status`
- Vérifiez le proxy Apache/Nginx
- Vérifiez les permissions: `chmod -R 755 /htdocs/ecotrack`

### Les changements ne s'affichent pas

```bash
# Vider le cache
npm run build
pm2 restart ecotrack

# Vider le cache du navigateur
Ctrl + Shift + R (ou Cmd + Shift + R sur Mac)
```

## 📞 Support IONOS

- **Téléphone**: 0970 808 911
- **Email**: support@ionos.fr
- **Chat**: Disponible sur ionos.fr
- **Documentation**: [help.ionos.fr](https://www.ionos.fr/assistance)

## 💡 Recommandations

1. **Utilisez Deploy Now** si vous débutez - c'est le plus simple
2. **Activez HTTPS** via le panneau IONOS (inclus gratuit)
3. **Configurez les sauvegardes** automatiques
4. **Monitorez les performances** avec PM2 ou les outils IONOS
5. **Mettez à jour régulièrement** les dépendances: `npm update`

## 🔒 Sécurité

```bash
# Protégez .env.local
chmod 600 .env.local

# Ne commitez JAMAIS les clés API sur GitHub
git rm --cached .env.local
echo ".env.local" >> .gitignore
```

## 📊 Performance

Pour optimiser sur IONOS:

```javascript
// next.config.js
module.exports = {
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
}
```

---

**Besoin d'aide?** Contactez le support IONOS ou consultez la documentation EcoTrack.

**Créé avec ❤️ par [ethiccode.fr](https://ethiccode.fr)**

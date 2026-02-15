#!/bin/bash

echo "📦 Préparation du déploiement SSH sur IONOS"
echo "==========================================="
echo ""

# Variables à configurer
read -p "Entrez votre utilisateur SSH IONOS : " SSH_USER
read -p "Entrez votre domaine/IP IONOS : " SSH_HOST

echo ""
echo "🔑 Configuration des clés API..."
echo ""

# Créer .env.local si nécessaire
if [ ! -f .env.local ]; then
    echo "Créez votre fichier .env.local avec vos clés API :"
    echo ""
    read -p "WAQI API Key : " WAQI_KEY
    read -p "CO2 Signal API Key : " CO2_KEY
    read -p "NASA FIRMS API Key : " NASA_KEY

    cat > .env.local << EOF
NEXT_PUBLIC_WAQI_API_KEY=$WAQI_KEY
NEXT_PUBLIC_CO2_SIGNAL_API_KEY=$CO2_KEY
NEXT_PUBLIC_NASA_FIRMS_API_KEY=$NASA_KEY
EOF

    echo "✅ Fichier .env.local créé"
fi

echo ""
echo "📦 Création de l'archive..."
tar -czf ecotrack-deploy.tar.gz \
    --exclude='node_modules' \
    --exclude='.next' \
    --exclude='out' \
    --exclude='.git' \
    .

echo "✅ Archive créée : ecotrack-deploy.tar.gz"
echo ""
echo "📤 Upload vers IONOS..."

scp ecotrack-deploy.tar.gz $SSH_USER@$SSH_HOST:/tmp/

echo ""
echo "🚀 Installation sur le serveur..."

ssh $SSH_USER@$SSH_HOST << 'ENDSSH'
    cd /htdocs

    # Backup si existe
    if [ -d "ecotrack" ]; then
        mv ecotrack ecotrack.backup.$(date +%Y%m%d_%H%M%S)
    fi

    # Décompresser
    mkdir -p ecotrack
    cd ecotrack
    tar -xzf /tmp/ecotrack-deploy.tar.gz

    # Installer Node.js si nécessaire
    if ! command -v node &> /dev/null; then
        echo "⚠️  Node.js non trouvé. Installation via nvm..."
        curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
        source ~/.bashrc
        nvm install 18
        nvm use 18
    fi

    # Installer dépendances
    echo "📦 Installation des dépendances..."
    npm install

    # Build
    echo "🔨 Build de production..."
    npm run build

    # Installer PM2 si nécessaire
    if ! command -v pm2 &> /dev/null; then
        npm install -g pm2
    fi

    # Démarrer l'application
    pm2 delete ecotrack 2>/dev/null || true
    pm2 start npm --name "ecotrack" -- start
    pm2 save

    echo ""
    echo "✅ Déploiement terminé !"
    echo "🌐 L'application tourne sur le port 3000"
    echo ""
    echo "📋 Prochaines étapes :"
    echo "1. Configurez le proxy Apache/Nginx"
    echo "2. Testez : http://localhost:3000"
ENDSSH

echo ""
echo "🎉 Déploiement terminé !"
echo ""
echo "📋 Configuration Apache (.htaccess) :"
echo ""
cat << 'EOF'
RewriteEngine On
RewriteRule ^$ http://127.0.0.1:3000/ [P,L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ http://127.0.0.1:3000/$1 [P,L]
EOF

echo ""
echo "💡 Copiez ce contenu dans /htdocs/.htaccess sur le serveur"

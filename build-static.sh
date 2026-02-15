#!/bin/bash

echo "🏗️  Building EcoTrack for Static Export (FTP Upload)"
echo "=================================================="
echo ""

# Backup original config if not already backed up
if [ -f "next.config.js.backup" ]; then
    echo "⚠️  Un backup existe déjà, restauration..."
    mv next.config.js.backup next.config.js
fi

# Create backup
echo "💾 Création du backup de la configuration..."
cp next.config.js next.config.js.backup

# Enable static export
echo "🔧 Configuration pour export statique..."
cat > next.config.js << 'EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'inaturalist-open-data.s3.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'static.inaturalist.org',
      },
    ],
  },
}

module.exports = nextConfig
EOF

echo "✅ Configuration modifiée"
echo ""

# Clean previous build
if [ -d "out" ]; then
    echo "🧹 Nettoyage du dossier out/ précédent..."
    rm -rf out
fi

# Build
echo "🔨 Building..."
npm run build

# Check if build succeeded
if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Build réussi !"
    echo ""
    echo "📁 Dossier à uploader via FTP : ./out/"
    echo ""
    echo "📊 Contenu du dossier out/ :"
    ls -lh out/ | head -10
    echo ""
    echo "📋 Instructions FTP :"
    echo "1. Ouvrez FileZilla (ou autre client FTP)"
    echo "2. Connectez-vous à IONOS :"
    echo "   - Hôte : ftp.votredomaine.fr"
    echo "   - Port : 21"
    echo "3. Local : Allez dans /opt/lampp/htdocs/ecotrack/out/"
    echo "4. Serveur : Allez dans /htdocs/"
    echo "5. Sélectionnez TOUT dans 'out/' (Ctrl+A)"
    echo "6. Glissez-déposez vers /htdocs/"
    echo ""
    echo "⚠️  IMPORTANT : Uploadez le CONTENU de 'out/', pas le dossier 'out/' lui-même !"
    echo ""
    echo "🌐 Le site fonctionnera en mode DÉMO (données simulées)"
    echo ""

    # Restore original config
    if [ -f "next.config.js.backup" ]; then
        echo "🔄 Restauration de la configuration originale..."
        mv next.config.js.backup next.config.js
        echo "✅ Configuration restaurée"
    fi

    echo ""
    echo "✅ Prêt pour l'upload FTP !"
    echo "📁 Chemin complet : /opt/lampp/htdocs/ecotrack/out/"
else
    echo ""
    echo "❌ Build échoué"
    echo ""

    # Restore original config even on failure
    if [ -f "next.config.js.backup" ]; then
        echo "🔄 Restauration de la configuration originale..."
        mv next.config.js.backup next.config.js
    fi

    echo "💡 Pour voir l'erreur détaillée, relancez : npm run build"
    exit 1
fi

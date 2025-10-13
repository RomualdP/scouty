#!/bin/bash

# Script de démarrage rapide pour JobLens Backend
# Usage: ./setup.sh

set -e  # Arrêter le script en cas d'erreur

echo "🚀 JobLens Backend - Script de démarrage"
echo "========================================"
echo ""

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez installer Node.js 20+."
    exit 1
fi

# Vérifier si Yarn est installé
if ! command -v yarn &> /dev/null; then
    echo "❌ Yarn n'est pas installé. Installation de Yarn..."
    npm install -g yarn
fi

# Vérifier si Docker est installé
if ! command -v docker &> /dev/null; then
    echo "❌ Docker n'est pas installé. Veuillez installer Docker."
    exit 1
fi

echo "✅ Prérequis vérifiés"
echo ""

# 1. Installer les dépendances
echo "📦 Installation des dépendances..."
yarn install
echo "✅ Dépendances installées"
echo ""

# 2. Créer le fichier .env s'il n'existe pas
if [ ! -f .env ]; then
    echo "📝 Création du fichier .env..."
    cp .env.example .env
    echo "✅ Fichier .env créé (pensez à le personnaliser !)"
else
    echo "ℹ️  Le fichier .env existe déjà"
fi
echo ""

# 3. Démarrer PostgreSQL avec Docker
echo "🐘 Démarrage de PostgreSQL..."
docker-compose up -d
echo "⏳ Attente que PostgreSQL soit prêt..."
sleep 5
echo "✅ PostgreSQL démarré"
echo ""

# 4. Exécuter les migrations
echo "🔄 Exécution des migrations de base de données..."
yarn migration:run
echo "✅ Migrations exécutées"
echo ""

# 5. Afficher les informations
echo "========================================"
echo "✅ Configuration terminée !"
echo ""
echo "📋 Informations importantes :"
echo "  - Base de données : PostgreSQL (localhost:5432)"
echo "  - Database : joblens"
echo "  - User : joblens"
echo ""
echo "🚀 Pour démarrer le serveur :"
echo "   yarn start:dev"
echo ""
echo "🧪 Pour lancer les tests :"
echo "   yarn test"
echo ""
echo "🔧 Pour personnaliser la configuration :"
echo "   Éditez le fichier .env"
echo ""
echo "📚 Documentation complète : README.md"
echo "========================================"

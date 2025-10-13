# Scouty Backend

API REST pour Scouty - Analyse d'offres d'emploi, scoring de compatibilité et génération de lettres de motivation.

## Architecture

Le projet suit les principes du **Domain-Driven Design (DDD)** avec une organisation par **Bounded Contexts**.

### Bounded Contexts

- **job-analysis** : Extraction et analyse d'offres d'emploi
- **profile-management** : Gestion du profil utilisateur (CV, LinkedIn)
- **matching** : Calcul de compatibilité et scoring
- **letter-generation** : Génération de lettres de motivation
- **history** : Historique des analyses et lettres

### Structure d'un contexte

```
src/[context]/
├── domain/           # Logique métier pure
│   ├── models/       # Entités et Value Objects
│   ├── repositories/ # Interfaces
│   ├── services/     # Services domaine
│   └── events/       # Domain events
├── application/      # Use cases
│   ├── use-cases/
│   └── dto/
├── infrastructure/   # Implémentations techniques
│   ├── persistence/
│   └── controllers/
└── [context].module.ts
```

## Stack Technique

- **NestJS** : Framework backend
- **TypeScript** : Typage strict
- **PostgreSQL** : Base de données
- **TypeORM** : ORM
- **OpenAI/Claude** : LLM pour analyse et génération

## Installation

### 🚀 Installation rapide (recommandé)

```bash
# Script automatique qui fait tout pour vous
./setup.sh
```

Le script va :
- ✅ Installer les dépendances (yarn install)
- ✅ Créer le fichier .env
- ✅ Démarrer PostgreSQL avec Docker
- ✅ Exécuter les migrations

### Installation manuelle

```bash
# 1. Installer les dépendances
yarn install

# 2. Copier le fichier d'environnement
cp .env.example .env

# 3. Éditer .env avec vos credentials (JWT_SECRET, etc.)

# 4. Démarrer PostgreSQL avec Docker
docker-compose up -d

# 5. Lancer les migrations
yarn migration:run

# 6. Démarrer le serveur
yarn start:dev
```

## Développement

```bash
# Mode développement avec hot-reload
yarn start:dev

# Build
yarn build

# Production
yarn start:prod
```

## Tests

```bash
# Tests unitaires
yarn test

# Tests e2e
yarn test:e2e

# Coverage
yarn test:cov
```

## API Endpoints

L'API est accessible sur `http://localhost:3000/api/v1`

### 🔐 Authentification (✅ Implémenté)

- `POST /api/v1/auth/register` - Créer un compte
  ```json
  {
    "email": "user@example.com",
    "password": "StrongPassword123!",
    "firstName": "John",
    "lastName": "Doe"
  }
  ```

- `POST /api/v1/auth/login` - Se connecter
  ```json
  {
    "email": "user@example.com",
    "password": "StrongPassword123!"
  }
  ```
  Retourne : `{ accessToken, user }`

### Profile Management (🚧 À venir)
- `POST /api/v1/profile/import-linkedin` - Importer un profil LinkedIn
- `GET /api/v1/profile/me` - Récupérer son profil
- `PUT /api/v1/profile/me` - Mettre à jour son profil

### Job Analysis (🚧 À venir)
- `POST /api/v1/job-analysis/analyze` - Analyser une offre d'emploi

### Matching (🚧 À venir)
- `POST /api/v1/matching/calculate-score` - Calculer le score de compatibilité

### Letter Generation (🚧 À venir)
- `POST /api/v1/letters/generate` - Générer une lettre de motivation

### History (🚧 À venir)
- `GET /api/v1/history` - Historique des analyses

## Scripts Utiles

```bash
# Générer une migration
yarn migration:generate src/shared/infrastructure/database/migrations/MigrationName

# Exécuter les migrations
yarn migration:run

# Rollback migration
yarn migration:revert

# Linter
yarn lint

# Format code
yarn format
```

## Variables d'Environnement

Voir `.env.example` pour la liste complète des variables requises.

## Documentation

- Architecture DDD : Voir `.clauderules`
- Roadmap : `ROADMAP.md` à la racine du projet parent

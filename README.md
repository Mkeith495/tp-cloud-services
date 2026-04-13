# TP Cloud Services — Next.js / MongoDB Atlas / TMDB / Redis (Upstash)

[![pipeline status](https://gitlab.com/maxencekeithetem-group/tp-cloud-services/badges/main/pipeline.svg)](https://gitlab.com/maxencekeithetem-group/tp-cloud-services/-/pipelines?ref=main)

Projet full-stack Next.js (App Router) réalisé dans le cadre d'un TP Cloud.

Ce dépôt est **en cours de réalisation** : certaines améliorations, exercices et finitions pourront être ajoutés au fil du temps.

## Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **MongoDB Atlas** + **Mongoose**
- **TMDB API** (The Movie Database)
- **Upstash Redis** (cache)
- **TailwindCSS**

## Fonctionnalités

- Catalogue de films (popular + recherche) via API TMDB
- Gestion de favoris (CRUD) persistés dans MongoDB Atlas
- Cache Redis (Upstash) sur les films populaires (TTL 1h)
- Health checks:
  - MongoDB: `GET /api/health/mongodb`
  - TMDB: `GET /api/health/tmdb`
  - Redis: `GET /api/health/redis`
- Dashboard admin `/admin` pour visualiser l'état des services

## Prérequis

- Node.js (recommandé: version LTS)
- Un cluster **MongoDB Atlas** + un utilisateur DB
- Une clé API **TMDB**
- (Optionnel) Une base **Upstash Redis**

## Variables d'environnement

Créer un fichier `.env.local` à la racine (ne jamais le commit).

```env
MONGODB_URI=
TMDB_API_KEY=
TMDB_BASE_URL=https://api.themoviedb.org/3

# Optionnel (cache Redis)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

Notes:

- Les variables `UPSTASH_*` sont optionnelles : si elles ne sont pas renseignées, l'app fonctionne sans cache Redis.

## Installation

```bash
npm install
```

## Démarrage en développement

```bash
npm run dev
```

Puis ouvrir:

- `http://localhost:3000/movies`
- `http://localhost:3000/admin`

## Pages

- `GET /movies` — interface catalogue + favoris
- `GET /admin` — dashboard santé des services

## API Routes

### Movies

- `GET /api/movies` — films populaires
- `GET /api/movies?search=batman` — recherche

### Favorites

- `GET /api/favorites` — liste des favoris
- `POST /api/favorites` — ajout favori
- `GET /api/favorites/:id` — détails d'un favori
- `DELETE /api/favorites/:id` — suppression

### Health checks

- `GET /api/health/mongodb`
- `GET /api/health/tmdb`
- `GET /api/health/redis`

## Notes de sécurité

- Ne jamais exposer les clés/secrets (TMDB, MongoDB, Upstash) côté client.
- Ne jamais committer `.env.local`.

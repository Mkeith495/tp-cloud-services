// lib/tmdb.ts

import type { TMDBMovie, TMDBResponse } from './tmdb-shared'
import { getRedisClient } from './redis'

const TMDB_API_KEY = process.env.TMDB_API_KEY
const TMDB_BASE_URL = process.env.TMDB_BASE_URL

if (!TMDB_API_KEY) {
  throw new Error('La variable TMDB_API_KEY est manquante dans .env.local')
}

if (!TMDB_BASE_URL) {
  throw new Error('La variable TMDB_BASE_URL est manquante dans .env.local')
}

export type { TMDBMovie, TMDBResponse }

// Récupère les films populaires
export async function getPopularMovies(page = 1): Promise<TMDBResponse> {
  const redis = getRedisClient()
  const cacheKey = `tmdb:popular:page:${page}`

  if (redis) {
    try {
      const cached = await redis.get<TMDBResponse>(cacheKey)
      if (cached) {
        console.log(`[Cache HIT] ${cacheKey}`)
        return cached
      }

      console.log(`[Cache MISS] ${cacheKey} — appel TMDB`)
    } catch (error) {
      console.warn(`[Cache ERROR] ${cacheKey} — fallback TMDB`, error)
    }
  }

  const url = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=fr-FR&page=${page}`

  const res = await fetch(url, {
    // Cache revalidé toutes les heures
    next: { revalidate: 3600 },
  })

  if (!res.ok) {
    throw new Error(`Erreur TMDB: ${res.status} ${res.statusText}`)
  }

  const data: TMDBResponse = await res.json()

  if (redis) {
    try {
      await redis.set(cacheKey, data, { ex: 3600 })
    } catch (error) {
      console.warn(`[Cache SET ERROR] ${cacheKey}`, error)
    }
  }

  return data
}

// Recherche de films
export async function searchMovies(query: string): Promise<TMDBResponse> {
  const url = `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&language=fr-FR&query=${encodeURIComponent(query)}`

  const res = await fetch(url, {
    // Pas de cache pour les recherches (résultats variables)
    cache: 'no-store',
  })

  if (!res.ok) {
    throw new Error(`Erreur TMDB: ${res.status} ${res.statusText}`)
  }

  return res.json()
}

// Récupère les détails d'un film
export async function getMovieById(id: number): Promise<TMDBMovie> {
  const url = `${TMDB_BASE_URL}/movie/${id}?api_key=${TMDB_API_KEY}&language=fr-FR`

  const res = await fetch(url, {
    next: { revalidate: 86400 }, // Cache 24h pour les détails
  })

  if (!res.ok) {
    throw new Error(`Film introuvable: ${res.status}`)
  }

  return res.json()
}
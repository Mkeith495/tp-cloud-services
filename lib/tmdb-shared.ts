// lib/tmdb-shared.ts

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'

export interface TMDBMovie {
  id: number
  title: string
  overview: string
  poster_path: string
  release_date: string
  vote_average: number
  genre_ids: number[]
}

export interface TMDBResponse {
  page: number
  results: TMDBMovie[]
  total_pages: number
  total_results: number
}

export function getPosterUrl(posterPath: string): string {
  if (!posterPath) return '/placeholder-movie.png'
  return `${TMDB_IMAGE_BASE}${posterPath}`
}

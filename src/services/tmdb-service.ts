import type { Movie } from "@/types/movie";

import { httpClient } from "./http-client";

interface TmdbMovie {
  id: number;
  title: string;
  name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  vote_average: number;
  runtime?: number;
  genres?: Array<{ id: number; name: string }>;
}

interface TmdbListResponse {
  results: TmdbMovie[];
  page: number;
  total_pages: number;
  total_results: number;
}

export interface MoviesResponse {
  movies: Movie[];
  page: number;
  totalPages: number;
  totalResults: number;
}

const imageBaseUrl = import.meta.env.VITE_TMDB_IMAGE_URL || "https://image.tmdb.org/t/p";

function buildImageUrl(path: string | null, size: "w500" | "w780" | "original" = "w500") {
  if (!path) {
    return "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba";
  }

  return `${imageBaseUrl}/${size}${path}`;
}

function ensureTmdbCredentials() {
  const hasBearerToken = Boolean(import.meta.env.VITE_TMDB_ACCESS_TOKEN);
  const hasApiKey = Boolean(import.meta.env.VITE_TMDB_API_KEY);

  if (!hasBearerToken && !hasApiKey) {
    throw new Error(
      "Falta configurar VITE_TMDB_ACCESS_TOKEN o VITE_TMDB_API_KEY para consumir TMDB."
    );
  }
}

function mapTmdbMovie(movie: TmdbMovie): Movie {
  return {
    id: String(movie.id),
    title: movie.title || movie.name || "Untitled",
    posterUrl: buildImageUrl(movie.poster_path),
    backdropUrl: buildImageUrl(movie.backdrop_path, "w780"),
    synopsis: movie.overview || "No synopsis available.",
    releaseDate: movie.release_date,
    rating: Number(movie.vote_average?.toFixed(1) ?? 0),
    runtime: movie.runtime,
    genres: movie.genres?.map((genre) => genre.name),
    price: 7.99,
  };
}

export async function getPopularMovies(page = 1): Promise<MoviesResponse> {
  ensureTmdbCredentials();

  const { data } = await httpClient.get<TmdbListResponse>("/movie/popular", {
    params: { page },
  });

  return {
    movies: data.results.map(mapTmdbMovie),
    page: data.page,
    totalPages: data.total_pages,
    totalResults: data.total_results,
  };
}

export async function searchMovies(query: string, page = 1): Promise<MoviesResponse> {
  ensureTmdbCredentials();

  const { data } = await httpClient.get<TmdbListResponse>("/search/movie", {
    params: {
      query,
      page,
      include_adult: false,
    },
  });

  return {
    movies: data.results.map(mapTmdbMovie),
    page: data.page,
    totalPages: data.total_pages,
    totalResults: data.total_results,
  };
}

export async function getMovieById(movieId: string): Promise<Movie> {
  ensureTmdbCredentials();

  const { data } = await httpClient.get<TmdbMovie>(`/movie/${movieId}`);

  return mapTmdbMovie(data);
}

import { useQuery } from "@tanstack/react-query";

import { getMovieById, getPopularMovies, searchMovies } from "@/services/tmdb-service";

export function useMovies(query: string, page: number) {
  const normalizedQuery = query.trim();

  return useQuery({
    queryKey: ["movies", normalizedQuery, page],
    queryFn: () =>
      normalizedQuery
        ? searchMovies(normalizedQuery, page)
        : getPopularMovies(page),
    retry: false,
  });
}

export function useMovie(movieId?: string) {
  return useQuery({
    queryKey: ["movie", movieId],
    queryFn: () => getMovieById(movieId ?? ""),
    enabled: Boolean(movieId),
    retry: false,
  });
}

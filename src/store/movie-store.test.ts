import { beforeEach, describe, expect, it } from "vitest";

import type { Movie } from "@/types/movie";

import { useMovieStore } from "./movie-store";

const movie: Movie = {
  id: "550",
  title: "Fight Club",
  posterUrl: "https://example.com/poster.jpg",
  synopsis: "A test movie.",
  price: 7.99,
};

describe("movie store", () => {
  beforeEach(() => {
    useMovieStore.setState({
      favoriteIds: [],
      purchases: [],
    });
  });

  it("toggles favorites", () => {
    useMovieStore.getState().toggleFavorite(movie.id);

    expect(useMovieStore.getState().isFavorite(movie.id)).toBe(true);

    useMovieStore.getState().toggleFavorite(movie.id);

    expect(useMovieStore.getState().isFavorite(movie.id)).toBe(false);
  });

  it("stores simulated purchases", () => {
    const purchase = useMovieStore.getState().buyMovie(movie, {
      name: "Ada",
      email: "ada@example.com",
    });

    expect(purchase.movieTitle).toBe(movie.title);
    expect(useMovieStore.getState().hasPurchased(movie.id)).toBe(true);
  });
});

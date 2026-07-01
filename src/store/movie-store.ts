import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Movie } from "@/types/movie";

export interface Purchase {
  id: string;
  movieId: string;
  movieTitle: string;
  amount: number;
  buyerName: string;
  buyerEmail: string;
  createdAt: string;
}

interface MovieStore {
  favoriteIds: string[];
  purchases: Purchase[];
  toggleFavorite: (movieId: string) => void;
  isFavorite: (movieId: string) => boolean;
  buyMovie: (movie: Movie, buyer: { name: string; email: string }) => Purchase;
  hasPurchased: (movieId: string) => boolean;
}

export const useMovieStore = create<MovieStore>()(
  persist(
    (set, get) => ({
      favoriteIds: [],
      purchases: [],
      toggleFavorite: (movieId) => {
        const { favoriteIds } = get();

        set({
          favoriteIds: favoriteIds.includes(movieId)
            ? favoriteIds.filter((id) => id !== movieId)
            : [...favoriteIds, movieId],
        });
      },
      isFavorite: (movieId) => get().favoriteIds.includes(movieId),
      buyMovie: (movie, buyer) => {
        const purchase: Purchase = {
          id: crypto.randomUUID(),
          movieId: movie.id,
          movieTitle: movie.title,
          amount: movie.price,
          buyerName: buyer.name,
          buyerEmail: buyer.email,
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          purchases: [purchase, ...state.purchases],
        }));

        return purchase;
      },
      hasPurchased: (movieId) =>
        get().purchases.some((purchase) => purchase.movieId === movieId),
    }),
    {
      name: "cinespoilers-movie-store",
    }
  )
);

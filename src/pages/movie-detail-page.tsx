import { ArrowLeft, Clock, Heart, Star } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import { MovieCheckout } from "@/components/movies/movie-checkout";
import { MoviesEmptyState } from "@/components/movies/movies-empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useMovie } from "@/hooks/use-movies";
import { useMovieStore } from "@/store/movie-store";

export function MovieDetailPage() {
  const { movieId } = useParams();
  const { data: movie, isLoading, error } = useMovie(movieId);
  const isFavorite = useMovieStore((state) => movieId ? state.isFavorite(movieId) : false);
  const toggleFavorite = useMovieStore((state) => state.toggleFavorite);

  return (
    <PageContainer>
      <section className="py-10">
        <Button asChild variant="ghost" className="mb-6">
          <Link to="/movies">
            <ArrowLeft />
            Volver
          </Link>
        </Button>

        {isLoading ? (
          <div className="grid gap-8 lg:grid-cols-[minmax(260px,360px)_1fr]">
            <Skeleton className="aspect-2/3 w-full" />
            <div className="space-y-4">
              <Skeleton className="h-10 w-2/3" />
              <Skeleton className="h-5 w-1/3" />
              <Skeleton className="h-28 w-full" />
            </div>
          </div>
        ) : null}

        {error ? (
          <MoviesEmptyState message={(error as Error).message} />
        ) : null}

        {movie ? (
          <div className="grid gap-8 lg:grid-cols-[minmax(260px,360px)_1fr]">
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="aspect-2/3 w-full rounded-lg object-cover shadow-lg"
            />

            <div className="space-y-8">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  {movie.rating ? (
                    <Badge variant="secondary">
                      <Star className="fill-current" />
                      {movie.rating}
                    </Badge>
                  ) : null}

                  {movie.runtime ? (
                    <Badge variant="outline">
                      <Clock />
                      {movie.runtime} min
                    </Badge>
                  ) : null}

                  {movie.releaseDate ? (
                    <Badge variant="outline">
                      {new Date(movie.releaseDate).getFullYear()}
                    </Badge>
                  ) : null}
                </div>

                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div>
                    <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                      {movie.title}
                    </h1>
                    {movie.genres?.length ? (
                      <p className="mt-3 text-sm text-muted-foreground">
                        {movie.genres.join(" / ")}
                      </p>
                    ) : null}
                  </div>

                  <Button
                    type="button"
                    variant={isFavorite ? "default" : "outline"}
                    onClick={() => toggleFavorite(movie.id)}
                  >
                    <Heart className={isFavorite ? "fill-current" : ""} />
                    Favorita
                  </Button>
                </div>

                <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
                  {movie.synopsis}
                </p>
              </div>

              <MovieCheckout movie={movie} />
            </div>
          </div>
        ) : null}
      </section>
    </PageContainer>
  );
}

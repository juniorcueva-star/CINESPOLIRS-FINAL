import { Heart, Star } from "lucide-react";
import { Link } from "react-router-dom";

import type { Movie } from "@/types/movie";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useMovieStore } from "@/store/movie-store";

interface Props {
  movie: Movie;
}

const MovieCard = ({ movie }: Props) => {
  const isFavorite = useMovieStore((state) => state.isFavorite(movie.id));
  const toggleFavorite = useMovieStore((state) => state.toggleFavorite);

  return (
    <article>
      <Card className="h-full overflow-hidden rounded-lg">
        <div className="relative">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="aspect-2/3 w-full object-cover"
          />

          <Button
            type="button"
            size="icon"
            variant="secondary"
            aria-label={isFavorite ? "Remove favorite" : "Add favorite"}
            className="absolute right-3 top-3"
            onClick={() => toggleFavorite(movie.id)}
          >
            <Heart className={isFavorite ? "fill-current text-red-600" : ""} />
          </Button>
        </div>

        <CardHeader>
          <CardTitle className="line-clamp-2">
            {movie.title}
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {movie.rating ? (
              <Badge variant="secondary">
                <Star className="fill-current" />
                {movie.rating}
              </Badge>
            ) : null}

            {movie.releaseDate ? (
              <Badge variant="outline">
                {new Date(movie.releaseDate).getFullYear()}
              </Badge>
            ) : null}

            <Badge variant="outline">
              ${movie.price.toFixed(2)}
            </Badge>
          </div>

          <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
            {movie.synopsis}
          </p>

          <Link
            to={`/movies/${movie.id}`}
            className="
              mt-auto
              text-sm
              font-medium
              text-blue-600
              hover:underline
            "
          >
            View details
          </Link>
        </CardContent>
      </Card>
    </article>
  );
};

export default MovieCard;

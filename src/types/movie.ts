export interface Movie {
  id: string;
  title: string;
  genre?: string;
  posterUrl: string;
  synopsis: string;
  backdropUrl?: string;
  releaseDate?: string;
  rating?: number;
  runtime?: number;
  genres?: string[];
  price: number;
}

export interface MovieFilters {
  query: string;
  page: number;
}

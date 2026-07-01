import { Search } from "lucide-react";
import { useDeferredValue, useState } from "react";
import { useSearchParams } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import { MoviesEmptyState } from "@/components/movies/movies-empty-state";
import MoviesGrid from "@/components/movies/movies-grid";
import { MoviesGridSkeleton } from "@/components/movies/movies-grid-skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMovies } from "@/hooks/use-movies";

export function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const deferredQuery = useDeferredValue(query);
  const page = Number(searchParams.get("page") ?? "1");
  const { data, isLoading, isFetching, error } = useMovies(deferredQuery, page);

  function handleSearch(value: string) {
    setQuery(value);
    setSearchParams(value ? { q: value, page: "1" } : { page: "1" });
  }

  function updatePage(nextPage: number) {
    setSearchParams(query ? { q: query, page: String(nextPage) } : { page: String(nextPage) });
  }

  return (
    <PageContainer>
      <section className="py-10">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Peliculas</h1>
            <p className="mt-2 text-muted-foreground">
              Busca titulos reales consumiendo la API de TMDB.
            </p>
          </div>

          <label className="relative w-full md:max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Buscar pelicula"
              className="pl-9"
            />
          </label>
        </div>

        {isLoading ? <MoviesGridSkeleton /> : null}

        {error ? (
          <MoviesEmptyState message={(error as Error).message} />
        ) : null}

        {data && data.movies.length === 0 ? (
          <MoviesEmptyState message="No encontramos resultados para tu busqueda." />
        ) : null}

        {data && data.movies.length > 0 ? (
          <>
            <MoviesGrid
              movies={data.movies}
              title={deferredQuery ? `Resultados para "${deferredQuery}"` : "Populares en TMDB"}
              description={`${data.totalResults.toLocaleString()} resultados disponibles.`}
            />

            <div className="mt-8 flex items-center justify-center gap-3">
              <Button
                type="button"
                variant="outline"
                disabled={page <= 1 || isFetching}
                onClick={() => updatePage(page - 1)}
              >
                Anterior
              </Button>
              <span className="text-sm text-muted-foreground">
                Pagina {page} de {Math.min(data.totalPages, 500)}
              </span>
              <Button
                type="button"
                variant="outline"
                disabled={page >= data.totalPages || isFetching}
                onClick={() => updatePage(page + 1)}
              >
                Siguiente
              </Button>
            </div>
          </>
        ) : null}
      </section>
    </PageContainer>
  );
}

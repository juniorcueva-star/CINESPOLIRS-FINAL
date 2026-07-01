import HeroSection from "@/components/home/hero-section";
import PageContainer from "@/components/layout/page-container";
import { MoviesEmptyState } from "@/components/movies/movies-empty-state";
import MoviesGrid from "@/components/movies/movies-grid";
import { MoviesGridSkeleton } from "@/components/movies/movies-grid-skeleton";
import { useMovies } from "@/hooks/use-movies";

const HomePage = () => {
  const { data, isLoading, error } = useMovies("", 1);

  return (
    <>
      <PageContainer>
        <HeroSection />
      </PageContainer>

      <PageContainer>
        {isLoading ? <MoviesGridSkeleton /> : null}

        {error ? (
          <MoviesEmptyState message={(error as Error).message} />
        ) : null}

        {data ? (
          <MoviesGrid
            movies={data.movies.slice(0, 6)}
            title="Peliculas populares"
            description="Estrenos y favoritas del momento desde TMDB."
          />
        ) : null}
      </PageContainer>
    </>
  );
};

export default HomePage;

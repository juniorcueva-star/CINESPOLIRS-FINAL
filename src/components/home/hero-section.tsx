import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-medium text-blue-600">CineSpoilerS</span>

        <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-6xl">
          Encuentra tu proxima pelicula.
        </h1>

        <p className="mt-6 text-lg text-muted-foreground">
          Explora peliculas de TMDB, guarda favoritas y simula una compra
          para practicar un flujo completo de frontend.
        </p>

        <div className="mt-10">
          <Link
            to="/movies"
            className="
              inline-flex
              items-center
              rounded-lg
              bg-blue-600
              px-5
              py-3
              text-sm
              font-medium
              text-white
              transition-colors
              hover:bg-blue-700
            "
          >
            Explorar peliculas
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

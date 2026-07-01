import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";

import type { Movie } from "@/types/movie";

import { useMovieStore } from "@/store/movie-store";

import { MovieCheckout } from "./movie-checkout";

const movie: Movie = {
  id: "1",
  title: "Interstellar",
  posterUrl: "https://example.com/poster.jpg",
  synopsis: "A journey beyond the stars.",
  price: 7.99,
};

describe("MovieCheckout", () => {
  beforeEach(() => {
    useMovieStore.setState({
      favoriteIds: [],
      purchases: [],
    });
  });

  it("simulates a successful payment", async () => {
    const user = userEvent.setup();

    render(<MovieCheckout movie={movie} />);

    await user.type(screen.getByLabelText(/Nombre/i), "Ada Lovelace");
    await user.type(screen.getByLabelText(/Email/i), "ada@example.com");
    await user.type(screen.getByLabelText(/Tarjeta demo/i), "4242424242424242");
    await user.click(screen.getByRole("button", { name: /Pagar/i }));

    expect(screen.getByText(/Compra simulada aprobada/i)).toBeInTheDocument();
    expect(useMovieStore.getState().hasPurchased(movie.id)).toBe(true);
  });
});

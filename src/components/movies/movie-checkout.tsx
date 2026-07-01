import type { FormEvent } from "react";
import { useState } from "react";

import { CheckCircle, CreditCard } from "lucide-react";

import type { Movie } from "@/types/movie";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useMovieStore } from "@/store/movie-store";

interface Props {
  movie: Movie;
}

export function MovieCheckout({ movie }: Props) {
  const buyMovie = useMovieStore((state) => state.buyMovie);
  const hasPurchased = useMovieStore((state) => state.hasPurchased(movie.id));
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [purchaseId, setPurchaseId] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const purchase = buyMovie(movie, {
      name: buyerName,
      email: buyerEmail,
    });

    setPurchaseId(purchase.id);
    setCardNumber("");
  }

  if (hasPurchased || purchaseId) {
    return (
      <Card className="rounded-lg border-green-200 bg-green-50 text-green-950">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            Compra simulada aprobada
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">
            Tu pelicula quedo registrada en el estado global. Codigo:{" "}
            <span className="font-semibold">{purchaseId ?? "guardado"}</span>
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-blue-600" />
          Pasarela de pago
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-3 md:grid-cols-2">
            <label className="space-y-1 text-sm font-medium">
              Nombre
              <Input
                required
                value={buyerName}
                onChange={(event) => setBuyerName(event.target.value)}
                placeholder="Nombre del comprador"
              />
            </label>

            <label className="space-y-1 text-sm font-medium">
              Email
              <Input
                required
                type="email"
                value={buyerEmail}
                onChange={(event) => setBuyerEmail(event.target.value)}
                placeholder="correo@demo.com"
              />
            </label>
          </div>

          <label className="space-y-1 text-sm font-medium">
            Tarjeta demo
            <Input
              required
              inputMode="numeric"
              minLength={12}
              value={cardNumber}
              onChange={(event) => setCardNumber(event.target.value)}
              placeholder="4242 4242 4242 4242"
            />
          </label>

          <Button type="submit" className="w-full">
            Pagar ${movie.price.toFixed(2)}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

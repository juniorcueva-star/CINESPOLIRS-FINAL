import { AlertCircle } from "lucide-react";

export function MoviesEmptyState({ message }: { message: string }) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-dashed bg-muted/30 px-6 text-center">
      <AlertCircle className="mb-3 h-8 w-8 text-blue-600" />
      <h2 className="text-lg font-semibold">No hay peliculas para mostrar</h2>
      <p className="mt-2 max-w-xl text-sm text-muted-foreground">{message}</p>
    </div>
  );
}

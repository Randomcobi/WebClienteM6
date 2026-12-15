'use client'; // error.tsx tiene que ser cliente para poder usar reset()

import { base, variantes } from '@/components/Boton';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <section className="text-center">
      <h1 className="font-display text-3xl">Caída en la recta final</h1>
      <p className="mt-4 text-tinta-suave dark:text-niebla">No se pudieron cargar las umas: {error.message}</p>
      <button type="button" onClick={reset} className={`mt-8 cursor-pointer ${base} ${variantes.primario}`}>
        Reintentar
      </button>
    </section>
  );
}

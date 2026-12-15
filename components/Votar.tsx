'use client'; // necesita estado y onClick para votar sin recargar la página

import { useState } from 'react';
import { base, variantes } from './Boton';

export default function Votar({ slug, votosIniciales }: { slug: string; votosIniciales: number }) {
  const [votos, setVotos] = useState(votosIniciales);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  async function votar() {
    setEnviando(true);
    setError('');
    const res = await fetch('/api/umas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug }),
    }).catch(() => null);

    if (res?.status === 201) {
      const uma = await res.json();
      setVotos(uma.votos);
    } else {
      setError('No se pudo votar, inténtalo de nuevo.');
    }
    setEnviando(false);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={votar}
        disabled={enviando}
        className={`cursor-pointer disabled:opacity-60 ${base} ${variantes.primario}`}
      >
        {enviando ? 'Votando…' : 'Votar'}
      </button>
      <span className="rounded-full bg-oro px-4 py-1 font-display text-lg text-tinta" aria-live="polite">
        {votos} votos
      </span>
      {error && <p className="w-full text-sm font-bold text-rosa dark:text-rosa-claro">{error}</p>}
    </div>
  );
}

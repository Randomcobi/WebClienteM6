'use client'; // usa useState y toca document al hacer clic

import { useState } from 'react';

export default function BotonTema() {
  const [oscuro, setOscuro] = useState(false);

  function cambiarTema() {
    setOscuro(!oscuro);
    document.documentElement.classList.toggle('dark');
  }

  return (
    <button
      type="button"
      onClick={cambiarTema}
      aria-label={oscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
      className="size-11 cursor-pointer rounded-full border-2 border-tinta bg-oro text-lg text-tinta transition hover:rotate-12 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-rosa dark:border-pista"
    >
      {oscuro ? '☀' : '☾'}
    </button>
  );
}

import type { Metadata } from 'next';
import TarjetaUma from '@/components/TarjetaUma';
import { getUmas } from '@/lib/umas';

export const metadata: Metadata = { title: 'Las umas · Tracen Academy' };

export default async function UmasPage() {
  const umas = await getUmas();

  return (
    <section>
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <h1 className="font-display text-3xl md:text-4xl">Las umas</h1>
        <p className="text-tinta-suave dark:text-niebla">Ordenadas por votos de los fans.</p>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {umas.map((uma) => (
          <TarjetaUma key={uma.slug} uma={uma} />
        ))}
      </div>
    </section>
  );
}

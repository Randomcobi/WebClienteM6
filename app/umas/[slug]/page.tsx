import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Boton from '@/components/Boton';
import Votar from '@/components/Votar';
import { colorDistancia, getUma } from '@/lib/umas';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const uma = await getUma(slug);
  return { title: uma ? `${uma.nombre} · Tracen Academy` : 'Uma no encontrada' };
}

export default async function UmaPage({ params }: Props) {
  const { slug } = await params;
  const uma = await getUma(slug);
  if (!uma) notFound();

  return (
    <article className="grid items-center gap-12 md:grid-cols-2">
      <div className="motion-safe:animate-entrada">
        <span className={`inline-block rounded-full px-4 py-1 text-sm font-bold ${colorDistancia[uma.distancia]}`}>
          {uma.distancia}
        </span>
        <h1 className="mt-4 font-display text-4xl md:text-5xl">{uma.nombre}</h1>
        <p className="mt-6 max-w-md text-lg text-tinta-suave dark:text-niebla">{uma.frase}</p>
        <p className="mt-2 font-bold">Estilo: {uma.estilo}</p>
        <div className="mt-8">
          <Votar slug={uma.slug} votosIniciales={uma.votos} />
        </div>
        <div className="mt-6">
          <Boton href="/umas" variante="secundario">
            Volver al ranking
          </Boton>
        </div>
      </div>

      {/* Dorsal decorativo, igual que el del Hero */}
      <div className="motion-safe:animate-entrada mx-auto w-full max-w-sm rotate-2 rounded-card border-4 border-tinta bg-papel p-6 shadow-dorsal dark:border-pista dark:bg-noche-papel dark:shadow-none">
        <div className="flex items-center justify-between text-sm font-bold uppercase tracking-widest">
          <span>Dorsal</span>
          <span>{uma.estilo}</span>
        </div>
        <p className="my-4 text-center font-display text-9xl text-rosa dark:text-rosa-claro">{uma.dorsal}</p>
        <p className="text-center font-display text-2xl">{uma.nombre}</p>
      </div>
    </article>
  );
}

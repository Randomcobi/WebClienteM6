import Hero from '@/components/Hero';
import Pasos from '@/components/Pasos';
import Carreras from '@/components/Carreras';
import Boton from '@/components/Boton';
import TarjetaUma from '@/components/TarjetaUma';
import { getUmas } from '@/lib/umas';

export default async function Home() {
  const destacadas = (await getUmas()).slice(0, 4);

  return (
    <>
      <Hero />
      <Pasos />
      <section id="umas" className="mx-auto max-w-6xl px-4 py-seccion md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-3xl md:text-4xl">Las umas</h2>
          <Boton href="/umas" variante="secundario">
            Ver las ocho
          </Boton>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destacadas.map((uma) => (
            <TarjetaUma key={uma.slug} uma={uma} />
          ))}
        </div>
      </section>
      <Carreras />
    </>
  );
}

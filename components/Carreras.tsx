import { carreras } from '@/lib/umas';
import Boton from './Boton';

export default function Carreras() {
  return (
    <section id="carreras" className="bg-cesped text-white dark:bg-noche-papel">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-seccion md:px-8 lg:grid-cols-3">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">Calendario G1</h2>
          <p className="mt-4 text-white/90 dark:text-niebla">
            Las carreras más importantes de la temporada. Gana una y tu uma será leyenda.
          </p>
          <div className="mt-8">
            <Boton href="/umas">Elegir uma</Boton>
          </div>
        </div>

        <ul className="flex flex-col gap-3 lg:col-span-2">
          {carreras.map((carrera) => (
            <li
              key={carrera.nombre}
              className="flex flex-col gap-1 rounded-card border-2 border-white/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-niebla/30"
            >
              <div>
                <h3 className="text-lg font-extrabold">{carrera.nombre}</h3>
                <p className="text-sm text-white/90 dark:text-niebla">
                  {carrera.mes} · {carrera.pista}
                </p>
              </div>
              <span className="self-start rounded-full bg-oro px-4 py-1 font-display text-lg text-tinta sm:self-auto">
                {carrera.metros} m
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

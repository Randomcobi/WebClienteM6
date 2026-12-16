import Boton from './Boton';

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-seccion md:grid-cols-2 md:px-8">
      <div className="motion-safe:animate-entrada">
        <p className="mb-4 inline-block rounded-full bg-cesped px-4 py-1 text-sm font-bold text-white dark:bg-cesped-claro dark:text-noche">
          Nueva temporada · Inscripciones abiertas
        </p>
        <h1 className="font-display text-4xl leading-tight md:text-5xl xl:text-6xl">
          Corre, gana <span className="text-rosa dark:text-rosa-claro">y sube al escenario</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-tinta-suave dark:text-niebla">
          Entrena a chicas caballo en la Tracen Academy, llévalas a las grandes carreras de Japón y celebra cada
          victoria con su Winning Live.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Boton href="/umas">Conoce a las umas</Boton>
          <Boton href="/#carreras" variante="secundario">
            Ver calendario
          </Boton>
        </div>
      </div>

      {/* Dorsal decorativo: solo HTML y utilidades, sin imágenes */}
      <div className="motion-safe:animate-entrada mx-auto w-full max-w-sm rotate-2 rounded-card border-4 border-tinta bg-papel p-6 shadow-dorsal dark:border-pista dark:bg-noche-papel dark:shadow-none">
        <div className="flex items-center justify-between text-sm font-bold uppercase tracking-widest">
          <span>Tokyo</span>
          <span>2400 m</span>
        </div>
        <p className="my-4 text-center font-display text-9xl text-rosa dark:text-rosa-claro">1</p>
        <p className="text-center font-display text-2xl">Special Week</p>
        <div className="mt-6 grid grid-cols-5 gap-1" aria-hidden="true">
          <span className="h-3 rounded-full bg-rosa" />
          <span className="h-3 rounded-full bg-oro" />
          <span className="h-3 rounded-full bg-cesped" />
          <span className="h-3 rounded-full bg-oro" />
          <span className="h-3 rounded-full bg-rosa" />
        </div>
      </div>
    </section>
  );
}

import Boton from '@/components/Boton';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-seccion text-center md:px-8">
      <p className="font-display text-9xl text-rosa dark:text-rosa-claro">404</p>
      <h1 className="mt-4 font-display text-3xl">Esta uma se ha salido de la pista</h1>
      <p className="mt-4 text-tinta-suave dark:text-niebla">No encontramos lo que buscabas.</p>
      <div className="mt-8">
        <Boton href="/umas">Ver todas las umas</Boton>
      </div>
    </section>
  );
}

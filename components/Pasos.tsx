import { pasos } from '@/lib/umas';

export default function Pasos() {
  return (
    <section id="como-se-juega" className="border-y-2 border-tinta bg-papel dark:border-niebla/30 dark:bg-noche-papel">
      <div className="mx-auto max-w-6xl px-4 py-seccion md:px-8">
        <h2 className="font-display text-3xl md:text-4xl">Cómo se juega</h2>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {pasos.map((paso) => (
            <li key={paso.numero} className="rounded-card border-2 border-tinta p-6 dark:border-niebla/40">
              <span className="font-display text-4xl text-cesped dark:text-cesped-claro">{paso.numero}</span>
              <h3 className="mt-2 text-xl font-extrabold">{paso.titulo}</h3>
              <p className="mt-2 text-tinta-suave dark:text-niebla">{paso.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

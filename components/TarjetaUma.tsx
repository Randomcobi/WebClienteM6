import Link from 'next/link';
import { colorDistancia, type Uma } from '@/lib/umas';

export default function TarjetaUma({ uma }: { uma: Uma }) {
  return (
    <Link
      href={`/umas/${uma.slug}`}
      className="group block overflow-hidden rounded-card border-2 border-tinta bg-papel transition hover:-translate-y-1 hover:shadow-dorsal focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-oro dark:border-niebla/40 dark:bg-noche-papel dark:hover:shadow-none"
    >
      <div className={`flex items-center justify-between px-5 py-3 font-bold ${colorDistancia[uma.distancia]}`}>
        <span>{uma.distancia}</span>
        <span className="font-display text-2xl">{uma.dorsal}</span>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-extrabold group-hover:text-rosa dark:group-hover:text-rosa-claro">{uma.nombre}</h3>
        <p className="mt-1 text-sm text-tinta-suave dark:text-niebla">
          Estilo: {uma.estilo} · {uma.votos} votos
        </p>
      </div>
    </Link>
  );
}

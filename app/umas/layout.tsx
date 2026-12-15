import Link from 'next/link';

// Layout anidado: cabecera común para el listado y las fichas de /umas
export default function UmasLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-seccion md:px-8">
      <p className="mb-8 inline-block rounded-full bg-cesped px-4 py-1 text-sm font-bold text-white dark:bg-cesped-claro dark:text-noche">
        <Link href="/umas" className="hover:underline">
          Ranking de fans
        </Link>{' '}
        · Vota a tu favorita
      </p>
      {children}
    </div>
  );
}

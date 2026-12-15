import Link from 'next/link';
import BotonTema from './BotonTema';

const enlaces = [
  { href: '/#como-se-juega', texto: 'Cómo se juega' },
  { href: '/umas', texto: 'Umas' },
  { href: '/#carreras', texto: 'Carreras' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b-2 border-tinta bg-pista/90 backdrop-blur dark:border-niebla/30 dark:bg-noche/90">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link href="/" className="font-display text-xl text-rosa dark:text-rosa-claro">
          Tracen<span className="text-tinta dark:text-pista">Academy</span>
        </Link>

        <div className="flex items-center gap-6">
          <ul className="hidden gap-6 font-bold md:flex">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <Link
                  href={enlace.href}
                  className="rounded-sm underline-offset-4 hover:text-rosa hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-rosa dark:hover:text-rosa-claro"
                >
                  {enlace.texto}
                </Link>
              </li>
            ))}
          </ul>

          <BotonTema />
        </div>
      </nav>
    </header>
  );
}

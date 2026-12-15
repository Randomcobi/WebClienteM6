import Link from 'next/link';

// Enlace con aspecto de botón. Las clases se escriben una vez aquí y se reutilizan.
export const base =
  'inline-flex items-center justify-center rounded-full border-2 border-tinta px-6 py-3 font-bold transition hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-oro dark:border-pista';

export const variantes = {
  primario: 'bg-rosa text-white hover:bg-rosa-oscuro',
  secundario: 'bg-papel text-tinta hover:bg-pista dark:bg-noche-papel dark:text-pista dark:hover:bg-noche',
};

type Props = {
  href: string;
  variante?: keyof typeof variantes;
  children: React.ReactNode;
};

export default function Boton({ href, variante = 'primario', children }: Props) {
  return (
    <Link href={href} className={`${base} ${variantes[variante]}`}>
      {children}
    </Link>
  );
}

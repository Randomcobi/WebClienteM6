import { connection } from 'next/server';

// Datos en memoria (sin base de datos). Los votos se reinician al reiniciar el servidor.

export type Uma = {
  slug: string;
  dorsal: number;
  nombre: string;
  distancia: 'Sprint' | 'Milla' | 'Media' | 'Larga';
  estilo: string;
  frase: string;
  votos: number;
};

// En globalThis para que la API y las páginas compartan el mismo array
const g = globalThis as { umas?: Uma[] };
const umas = (g.umas ??= [
  { slug: 'special-week', dorsal: 1, nombre: 'Special Week', distancia: 'Media', estilo: 'Remontadora', frase: 'Quiere ser la mejor uma de Japón por su madre.', votos: 0 },
  { slug: 'silence-suzuka', dorsal: 2, nombre: 'Silence Suzuka', distancia: 'Media', estilo: 'Escapista', frase: 'Corre delante para ver un paisaje que nadie más ve.', votos: 0 },
  { slug: 'tokai-teio', dorsal: 3, nombre: 'Tokai Teio', distancia: 'Media', estilo: 'Líder', frase: 'Sueña con ganar la Triple Corona invicta.', votos: 0 },
  { slug: 'oguri-cap', dorsal: 4, nombre: 'Oguri Cap', distancia: 'Milla', estilo: 'Perseguidora', frase: 'La Cenicienta gris con un apetito sin fondo.', votos: 0 },
  { slug: 'mejiro-mcqueen', dorsal: 5, nombre: 'Mejiro McQueen', distancia: 'Larga', estilo: 'Líder', frase: 'Heredera del clan Mejiro, nacida para el Tenno Sho.', votos: 0 },
  { slug: 'gold-ship', dorsal: 6, nombre: 'Gold Ship', distancia: 'Larga', estilo: 'Remontadora', frase: 'Imprevisible dentro y fuera de la pista.', votos: 0 },
  { slug: 'rice-shower', dorsal: 7, nombre: 'Rice Shower', distancia: 'Larga', estilo: 'Perseguidora', frase: 'Tímida, pero imparable cuando se fija una meta.', votos: 0 },
  { slug: 'haru-urara', dorsal: 8, nombre: 'Haru Urara', distancia: 'Sprint', estilo: 'Remontadora', frase: 'Nunca gana, pero nunca deja de sonreír.', votos: 0 },
]);

// connection() hace que se lea en cada petición: los votos cambian y no queremos HTML estático
export async function getUmas() {
  await connection();
  return [...umas].sort((a, b) => b.votos - a.votos || a.dorsal - b.dorsal);
}

export async function getUma(slug: string) {
  await connection();
  return umas.find((uma) => uma.slug === slug);
}

export async function votarUma(slug: string) {
  const uma = umas.find((u) => u.slug === slug);
  if (uma) uma.votos++;
  return uma;
}

// Color de la cabecera de la tarjeta según la distancia (el texto también lo dice)
export const colorDistancia = {
  Sprint: 'bg-oro text-tinta',
  Milla: 'bg-cesped text-white',
  Media: 'bg-rosa text-white',
  Larga: 'bg-tinta text-pista dark:bg-niebla dark:text-noche',
};

export const pasos = [
  {
    numero: '01',
    titulo: 'Entrena',
    texto: 'Elige a tu uma y planifica sus semanas: velocidad, resistencia, potencia, garra e inteligencia.',
  },
  {
    numero: '02',
    titulo: 'Compite',
    texto: 'Inscríbete en carreras reales del calendario japonés y gana fans en cada llegada a meta.',
  },
  {
    numero: '03',
    titulo: 'Vota',
    texto: 'Entra en la ficha de tu uma favorita y dale tu voto para que suba en el ranking de fans.',
  },
];

export const carreras = [
  { nombre: 'Satsuki Shō', mes: 'Abril', pista: 'Nakayama', metros: 2000 },
  { nombre: 'Tokyo Yūshun', mes: 'Mayo', pista: 'Tokyo', metros: 2400 },
  { nombre: 'Japan Cup', mes: 'Noviembre', pista: 'Tokyo', metros: 2400 },
  { nombre: 'Arima Kinen', mes: 'Diciembre', pista: 'Nakayama', metros: 2500 },
];

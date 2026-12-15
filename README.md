# Tracen Academy-Umamusume Next.js

Misión M6, El jefe final. App de fans de **Umamusume: Pretty Derby** hecha con **Next.js 16** (App Router), React 19, TypeScript y **Tailwind CSS v4**. Parte de la landing de la M5 y le añade un ranking de umas, una ficha por uma con ruta dinámica y un mini-API propio para votar.

## Cómo probarlo

Necesitas Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

Después abre `http://localhost:3000`.

## Rutas

| Ruta | Tipo | Qué hace |
|---|---|---|
| `/` | Página | Home de la M5: hero, cómo se juega, umas destacadas y calendario G1 |
| `/umas` | Página | Ranking de las ocho umas ordenadas por votos |
| `/umas/[slug]` | Página dinámica | Ficha de una uma con botón de votar. Si no existe, `notFound()` |
| `GET /api/umas` | API | Lista de umas (200) |
| `POST /api/umas` | API | Suma un voto con `{ "slug": "..." }`: 201, 400 si el body es inválido, 404 si no existe |
| `GET /api/umas/[slug]` | API | Una uma (200) o 404 |

## Estructura

```
app/
├── layout.tsx             Layout raíz: Header, Footer y fuentes
├── globals.css            Tailwind v4 con @theme (el mismo de la M5)
├── page.tsx               Home
├── not-found.tsx          Página 404
├── error.tsx              Error boundary con botón de reintentar
├── umas/
│   ├── layout.tsx         Layout anidado del ranking
│   ├── page.tsx           Ranking
│   └── [slug]/page.tsx    Ficha de cada uma
└── api/umas/
    ├── route.ts           GET y POST
    └── [slug]/route.ts    GET por slug
components/                Header, BotonTema, Hero, Pasos, Carreras, TarjetaUma, Votar, Boton, Footer
lib/umas.ts                Datos en memoria y funciones getUmas, getUma y votarUma
```

## Decisiones

- **Server Components por defecto**: todo es de servidor salvo tres archivos con `'use client'`:
  - `BotonTema`: usa estado y cambia la clase `dark` de `<html>`.
  - `Votar`: tiene estado y hace el `POST` a `/api/umas`.
  - `error.tsx`: Next obliga a que sea de cliente para usar `reset()`.
- **Datos en el servidor**: las páginas leen los datos de `lib/umas.ts` directamente, sin hacer fetch a su propia API. La API la consume la app desde el componente `Votar`.
- **Votos en memoria**: se guardan en `globalThis` para que la API y las páginas compartan los mismos datos. Se pierden al reiniciar el servidor.
- **Render dinámico**: `connection()` hace que las páginas se generen en cada petición y muestren los votos actuales.
- **`params` es una Promise** en Next 16, por eso se usa `const { slug } = await params`.
- **Estética de la M5**: mismo `@theme`, colores, fuentes, modo oscuro y componentes.

## Uso de IA

<!-- Rellenar: modo elegido (a mano / con agente) -->

### Instrucciones que le di

<!-- Rellenar -->

### Dónde se equivocó y cómo lo detecté

<!-- Rellenar -->

### Prompts reales

<!-- Rellenar -->

## Autopsia

<!-- Rellenar -->

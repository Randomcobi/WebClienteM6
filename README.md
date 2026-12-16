# Tracen Academy-Umamusume Next.js

Misión M6, El jefe final. App de fans de **Umamusume: Pretty Derby** hecha con **Next.js 16** (App Router), React 19, JavaScript y **Tailwind CSS v4**. Parte de la landing de la M5 y le añade un ranking de umas, una ficha por uma con ruta dinámica y un mini-API propio para votar.

## Cómo probarlo

Necesitas Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

Después abre `http://localhost:3000`.

## Estructura

```
app/
├── layout.jsx             Layout raíz: Header, Footer y fuentes
├── globals.css            Tailwind v4 con @theme (el mismo de la M5)
├── page.jsx               Home (/)
├── not-found.jsx          Página 404
├── error.jsx              Error boundary con botón de reintentar
├── umas/
│   ├── layout.jsx         Layout anidado del ranking
│   ├── page.jsx           Ranking ordenado por votos (/umas)
│   └── [slug]/page.jsx    Ficha de cada uma con botón de votar, notFound() si no existe
└── api/umas/
    ├── route.js           GET lista (200) y POST voto (201, 400, 404)
    └── [slug]/route.js    GET de una uma (200, 404)
components/                Header, BotonTema, Hero, Pasos, Carreras, TarjetaUma, Votar, Boton, Footer
lib/umas.js                Datos en memoria y funciones getUmas, getUma y votarUma
```

## Decisiones

- **Server Components por defecto**: todo es de servidor salvo tres archivos con `'use client'`:
  - `BotonTema`: usa estado y cambia la clase `dark` de `<html>`.
  - `Votar`: tiene estado y hace el `POST` a `/api/umas`.
  - `error.jsx`: Next obliga a que sea de cliente para usar `reset()`.
- **Datos en el servidor**: las páginas leen los datos de `lib/umas.js` directamente, sin hacer fetch a su propia API. La API la consume la app desde el componente `Votar`.
- **Votos en memoria**: se guardan en `globalThis` para que la API y las páginas compartan los mismos datos. Se pierden al reiniciar el servidor.
- **Render dinámico**: `connection()` hace que las páginas se generen en cada petición y muestren los votos actuales.
- **`params` es una Promise** en Next 16, por eso se usa `const { slug } = await params`.
- **Estética de la M5**: mismo `@theme`, colores, fuentes, modo oscuro y componentes.

## Uso de IA

He usado Claude para ayudarme a diseñar la estructura y generar parte de los componentes que he utilizado.

Ejemplos de prompts reales:
- "Como debo de hacer la llamada a la API?"
  La IA me recomendó leer directamente lib/umas.ts sin hacerle fetch a su propia API ya que es lo que recomienda Next, la api se consume en Votar.

- "Porque no se ven los votos?"
  La IA encontró un bug que no permitía ver los votos en la página ya que la API y las páginas tenían cada una su propia copia del array, impidiendo así mostrar los votos reales, la solución recomendada fue guardarlo en globalThis que hace que compartan los datos para todas.

## Autopsia

1. Nuevamente las fuentes se cargan desde Google Fonts. Si no cargan, font-display y font-sans usan la siguiente fuente de la lista sin avisar, así la página se sigue viendo bien.


2. Si alguien entra a /umas/*texto inexistente* la página llama a notFound() y sale la página 404 propia ("Esta uma se ha salido de la pista") en vez de un error. La API hace lo mismo y devuelve un 404 en JSON.

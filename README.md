# Portafolio — Marc Marqués

Sitio personal de [Marc Marqués](https://marcmarques.com), ingeniero de software
full-stack en Barcelona. Una sola página, diseño editorial minimalista, construido
con [Astro](https://astro.build) y [Tailwind CSS v4](https://tailwindcss.com).

[marcmarques.com](https://marcmarques.com)

## Qué incluye

- Hero, sobre mí, experiencia, listado de proyectos, carrusel de stack y contacto
- Modo claro/oscuro (respeta el sistema y se guarda en `localStorage`)
- Aparición al hacer scroll (`data-reveal`) y carrusel infinito del stack
- `prefers-reduced-motion`: sin animaciones si el usuario lo pide
- Tres idiomas: español en `/`, inglés en `/en/` y catalán en `/ca/`, con selector en la cabecera y `hreflang`
- SEO básico: título, descripción, canonical y Open Graph con imagen (`public/og.png`)

## Puesta en marcha

```bash
npm install
npm run dev      # http://localhost:4321
```

| Comando           | Acción                         |
| ----------------- | ------------------------------ |
| `npm run dev`     | Servidor de desarrollo         |
| `npm run build`   | Build de producción en `dist/` |
| `npm run preview` | Sirve el build para revisarlo  |
| `npm run check`   | Comprobación de tipos de Astro |

## Cómo personalizar

| Qué                                              | Dónde                                              |
| ------------------------------------------------ | -------------------------------------------------- |
| Nombre, rol, ciudad, frase del hero, email, redes, disponibilidad | `src/data/site.ts`                      |
| Texto de "Sobre mí"                              | `src/components/Sobre.astro`                       |
| Textos fijos de la interfaz (títulos, botones)   | `src/i18n/ui.ts`                                   |
| Foto del chip de "Sobre mí"                      | `public/avatar.webp`                               |
| Proyectos                                        | `src/data/proyectos.ts`                            |
| Experiencia                                      | `src/data/experiencia.ts`                          |
| Tecnologías del carrusel                         | `src/data/stack.ts`                                |
| Iconos del carrusel                              | `src/data/stackIcons.ts` (regenerar con `scripts/gen-icons.mjs`) |
| Colores del tema (claro y oscuro)                | `src/styles/global.css` (`:root` y `:root.dark`)   |
| Favicon                                          | `public/favicon.svg`                               |
| Dominio (SEO / canonical)                        | `astro.config.mjs` → `site`                        |

### Notas

- **Idiomas:** todo texto visible va en los tres idiomas como `{ es, en, ca }` (tipo `T` de
  `src/i18n/ui.ts`). Cada componente lee el idioma de la URL con `idiomaDeUrl(Astro.url)`. Las tres
  páginas (`src/pages/index.astro`, `en/`, `ca/`) solo montan `src/components/Inicio.astro`.
  En `periodo`, `{hoy}` se traduce (hoy, present, avui).
- **Frase del hero:** en `site.ts`, `claimMain` usa `{llaves}` para marcar la
  palabra que va en cursiva serif. Ej.: `código {limpio} y sostenible.`
- **Disponibilidad:** `disponible: true` muestra el punto "Disponible para
  nuevos proyectos" encima del hero.
- **Proyectos:** cada entrada acepta `periodo`, `titulo`, `descripcion`, `detalle[]` (lo que despliega «Ver más»), `tags[]`
  y `url` opcional. Si `url` está vacío, la fila se muestra sin enlace ni flecha.
- **Experiencia:** cada puesto acepta `periodo`, `puesto`, `empresa`, `descripcion`, `tags[]` opcional y `fotos[]` opcional
  (imágenes en `public/experiencia/`, se despliegan con «Ver fotos»).
- **Avatar:** `Sobre.astro` espera `public/avatar.webp` (28×28, recorte circular).
- Los iconos del stack son los oficiales de [simple-icons](https://simpleicons.org)
  (licencia CC0), monocromos con `fill: currentColor`. Para añadir o quitar una
  tecnología: edítala en `src/data/stack.ts`, ajusta el mapa `slugToName` de
  `scripts/gen-icons.mjs`, deja los `.svg` en una carpeta y ejecuta:

  ```bash
  node scripts/gen-icons.mjs [carpeta]   # por defecto: ./icons-src
  ```

## Estructura

```
src/
├── components/   Inicio (la página entera) · Header · ThemeToggle · Hero · Sobre · Experiencia · Proyectos · Stack · Footer
├── data/         site.ts · experiencia.ts · proyectos.ts · stack.ts · stackIcons.ts
├── i18n/         ui.ts (idiomas, textos de la interfaz, idiomaDeUrl)
├── layouts/      Base.astro (head, SEO, hreflang, script de tema, reloj, reveal)
├── pages/        index.astro (es) · en/index.astro · ca/index.astro
└── styles/       global.css (tokens, tipografía, carrusel, reveal)
scripts/
└── gen-icons.mjs Genera stackIcons.ts a partir de SVGs de simple-icons
```

## Despliegue

Desplegado en **Cloudflare** (Workers con assets estáticos) desde `main`. La
config está en `wrangler.jsonc` (`assets.directory = ./dist`). Cloudflare corre
`npm run build` y luego `npx wrangler deploy` en cada push.

El resultado de `npm run build` (`dist/`) es estático y también se puede subir a
Netlify, Vercel o GitHub Pages sin cambios.

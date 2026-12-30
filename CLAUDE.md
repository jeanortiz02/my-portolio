# CLAUDE.md

Portfolio personal de Jean Carlos Ortiz: landing y página «Sobre mí» (`sobre-mi/index.html`, sin router), bilingüe (es/en).

## Stack

React 19 + TypeScript, Vite 8, Tailwind CSS 4, Phosphor Icons, React Compiler. Node `^20.19.0` o `>=22.12.0`.

## Comandos

```bash
npm run dev         # servidor de desarrollo
npm run build       # tsc -b + build de producción en dist/
npm run lint        # ESLint
npm run qa:browser  # prueba en Google Chrome Dev (macOS); resultados en .codex/qa/
```

No hay pruebas unitarias. Antes de entregar: `lint`, `build` y `qa:browser`.

## Estructura

- `src/sections/`: la página cuenta una historia para quien quiera contratar, en este orden: Hero, Experience (experiencia, educación y cursos), Projects, Skills, Services, Testimonials, Contact (`src/App.tsx`).
- `/sobre-mi/`: `src/about.tsx` y `src/sections/About.tsx`. Las imágenes van en WebP.
- `src/components/`: piezas reutilizables.
- `src/data/portfolio.ts`: experiencia, educación, cursos, proyectos, habilidades, testimonios y servicios.
- `src/data/translations.ts`: textos de interfaz en `es` y `en`.
- `src/config/links.ts`: enlace del CV.
- `src/hooks/usePreferences.ts`: tema e idioma, guardados en `localStorage`.
- `src/index.css`: importa los tokens del design system; define colores semánticos para claro/oscuro y clases compartidas.

## Convenciones

- Todo texto visible existe en `es` y `en`; los tipos están en `src/types/portfolio.ts`.
- El contenido va en `src/data/`, no escrito dentro de los componentes.
- Mantener navegación accesible, foco visible y soporte para `prefers-reduced-motion`.

## Design system

La referencia visual es [docs/design-system/](docs/design-system/README.md), extraída de https://jeancarlosortiz.com/ y del Figma «Mi Web» (el `.fig` no está en el repositorio).

- Logos originales en `docs/design-system/assets/Logos/`.

- Leer `docs/design-system/README.md` antes de crear o cambiar UI.
- Versión 2: radios concéntricos, sombras ligeras, vidrio y gradientes. Usar los tokens `shadow-*`, `gradient-*`, `glass*` y `blur-glass`.
- Valores: `tokens.json` es la fuente; `tokens.css` son las mismas variables CSS. Si cambia uno, cambiar ambos.
- Componentes de ejemplo en `docs/design-system/components/`; galería local en `docs/design-system/index.html`.
- No inventar colores, radios ni tamaños fuera de los tokens.
- En `src/` usar solo colores y gradientes de los tokens (lo pidió expresamente).

**Estado actual:** `src/` sigue este design system. El tema inicial es el del dispositivo (se guarda solo si la persona lo cambia a mano); el oscuro es una extensión definida solo en `src/index.css` (el design system no tiene tokens oscuros). El idioma inicial es siempre español; el inglés se guarda solo si la persona lo elige.

**Layout:** no meter todo en tarjetas. Organizar con tipografía, espacio y líneas finas; reservar cajas y vidrio para lo que lo necesite (navegación, menú, cierre).

**Para reclutadores:** experiencia, educación (dónde estudió) y cursos deben verse en la página.

**Textos:** pocos y en primera persona, como hablaría Jean Carlos. Frases cortas y concretas; sin eslóganes ni frases de relleno.

Las miniaturas de proyectos se cargan desde `i.ytimg.com` (los videos de demo).

# CLAUDE.md

Portfolio personal de Jean Carlos Ortiz: landing de una sola página, bilingüe (es/en).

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

- `src/sections/`: secciones de la página (Hero, Projects, Skills, Experience, Contact), montadas en `src/App.tsx`.
- `src/components/`: piezas reutilizables.
- `src/data/portfolio.ts`: proyectos, habilidades, experiencia, educación y cursos.
- `src/data/translations.ts`: textos de interfaz en `es` y `en`.
- `src/config/links.ts`: enlace del CV.
- `src/hooks/usePreferences.ts`: tema e idioma, guardados en `localStorage`.
- `src/index.css`: estilos globales y clases de superficie.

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

**Estado actual:** el código de `src/` todavía **no** sigue este design system. Usa un estilo anterior (grises zinc, efecto vidrio, Hanken Grotesk y JetBrains Mono, tema oscuro por defecto), descrito en `.codex/DESIGN.md`. Para UI nueva o rediseños manda `docs/design-system/`. No migrar código existente sin que se pida.

El design system define solo tema claro.

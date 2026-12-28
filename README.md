# Portfolio personal — Jean Carlos Ortiz

Landing page profesional para presentar mi perfil, proyectos, habilidades técnicas, experiencia y formación como desarrollador Full-Stack.

La interfaz está disponible en inglés y español, utiliza el modo claro como tema inicial y se adapta a dispositivos móviles y pantallas de escritorio.

## Características

- Contenido bilingüe: abre siempre en español y recuerda el cambio manual a inglés.
- Temas claro y oscuro con preferencia guardada en el navegador.
- Diseño responsive basado en componentes reutilizables.
- Narrativa orientada a reclutamiento: experiencia, educación, proyectos, stack y contacto.
- Experiencia, educación, proyectos y habilidades administrados desde archivos de datos.
- Contactos mediante iconos para correo, WhatsApp, GitHub y LinkedIn.
- Botón configurable para enlazar un CV externo.
- Navegación accesible, estados de foco y soporte para movimiento reducido.

## Tecnologías

- React 19 y TypeScript
- Vite 8
- Tailwind CSS 4
- Phosphor Icons
- Helvetica y Figtree (Google Fonts), según `docs/design-system/`
- ESLint

## Requisitos

- Node.js `^20.19.0` o `>=22.12.0`
- npm

## Instalación

```bash
git clone <URL_DEL_REPOSITORIO>
cd portfolio-personal
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local disponible para abrir el proyecto.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Valida TypeScript y genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente la versión compilada. |
| `npm run lint` | Ejecuta ESLint en el proyecto. |
| `npm run qa:browser` | Prueba idioma, tema, navegación, enlaces, responsive y errores de consola. |

La prueba de navegador utiliza Google Chrome Dev en macOS y guarda sus resultados locales en `.codex/qa/`, una carpeta excluida del repositorio.

## Estructura principal

```text
src/
├── assets/       # Imágenes y recursos visuales
├── components/   # Componentes reutilizables
├── config/       # Enlaces y configuración externa
├── data/         # Contenido y traducciones
├── hooks/        # Preferencias de idioma y tema
├── sections/     # Secciones principales de la landing
├── types/        # Tipos compartidos
├── App.tsx
└── index.css
```

## Personalización

- Experiencia, educación, proyectos y habilidades: `src/data/portfolio.ts`.
- Textos en inglés y español: `src/data/translations.ts`.
- Página «Sobre mí» (`/sobre-mi/`): `src/sections/About.tsx` y sus fotos en `src/assets/about/`.
- Contactos sociales: `src/components/ContactLinks.tsx`.
- Fotografía profesional: `src/assets/jean-carlos-cutout.webp`.
- Preferencias iniciales de idioma y tema: `src/hooks/usePreferences.ts`.

### Enlaces del CV

Hay un CV por idioma en `src/config/links.ts`; el botón abre el del idioma activo:

```ts
export const portfolioLinks = {
  cv: {
    es: 'https://ejemplo.com/cv-es',
    en: 'https://ejemplo.com/cv-en',
  },
}
```

## Validación

Antes de entregar o publicar cambios, ejecuta:

```bash
npm run lint
npm run build
npm run qa:browser
```

## Contacto

- Correo: [hello@jeancarlosortiz.com](mailto:hello@jeancarlosortiz.com)
- GitHub: [jeanortiz02](https://github.com/jeanortiz02)
- LinkedIn: [Jean Carlos Ortiz](https://www.linkedin.com/in/jean-carlos-ortiz-636119187/)

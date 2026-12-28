# Jean Carlos Ortiz — Design System

Sistema visual extraído de [jeancarlosortiz.com](https://jeancarlosortiz.com/) y del archivo de Figma «Mi Web» (revisados el 28 de diciembre de 2026). La versión 2 evoluciona ese estilo hacia algo más elegante (radios concéntricos, sombras ligeras, vidrio y gradientes), así que en superficies y profundidad ya no replica la web publicada. Colores de marca, tipografías, logo y voz se mantienen.

## Voz y contenido

- Español, primera persona y tono directo: "Diseño y desarrollo soluciones web para negocios, marcas personales e instituciones."
- Títulos cortos en frase normal: "Proyectos destacados", "¿Por qué trabajar conmigo?".
- El titular principal resalta **una** palabra en `blue` y cierra con punto en `ink`: "Web modernas con diseño y *programación*."
- Las etiquetas de sección van en mayúsculas: RAZONES, MI PROCESO, MIS SERVICIOS, SOBRE MÍ.
- CTA en verbo: "Contáctame", "Agenda una consulta", "Ver todos mis trabajos".

## Color

- Base clara `white` con bandas completas en `slate` y `mist` que alternan el ritmo de la página.
- `blue` es el único acento: CTA principal, punto de estado y palabra destacada.
- `ink` para titulares; `body` para texto corrido sobre claro; `white` sobre `slate`, `ink` y `blue`.
- El sitio solo tiene tema claro. No hay modo oscuro definido.
- El verde del botón flotante de WhatsApp es de un plugin externo y no forma parte de la marca.

## Tipografía

- `display` (Helvetica): titulares, navegación, botones y etiquetas.
- `text` (Figtree, Google Fonts): párrafos.
- Contraste de escala fuerte: títulos de 62px o más con tracking negativo y pesos 300 a 600; texto de 13px a 20px en peso ligero.
- En pantallas de hasta 767px los títulos grandes bajan a unos 45–50px.

## Forma y espacio

- Radios concéntricos: radio interior = radio exterior − relleno. Si una tarjeta de `radius-card` (28px) tiene 16px de relleno, lo de dentro usa `radius-sm` (12px).
- Escala: `radius-sm` 12, `radius-md` 20, `radius-card` 28, `radius-panel` 40, `radius-hero-panel` 56 y `radius-pill`.
- Contenido centrado en unos 1000px, secciones con `space-7` de relleno y mucho aire.

## Composición

- No meter todo en tarjetas. La jerarquía se construye con tipografía, espacio en blanco y líneas finas.
- Las cajas y el vidrio se reservan para navegación, menús, una banda destacada y el cierre. Los componentes de tarjeta son opcionales, no la base del layout.

## Profundidad

- Sombras ligeras, teñidas de `ink`, en dos capas: `shadow-sm` en reposo, `shadow-md` en tarjetas y vidrio, `shadow-lg` al pasar el cursor. `shadow-blue` solo en el botón primario y el icono.
- No sumar varias sombras ni usar sombras negras puras.

## Vidrio

- `glass` sobre fondos claros con color; `glass-dark` sobre `gradient-slate`. Siempre con `blur-glass`, borde de 1px y brillo superior.
- El vidrio necesita algo detrás: usar `jc-stage` o `jc-dark`. Sobre blanco plano no se usa.
- Como máximo dos capas de vidrio superpuestas.
- Con `prefers-reduced-transparency` o sin `backdrop-filter`, las superficies pasan a opacas.

## Gradientes

- `gradient-blue`, `gradient-slate`, `gradient-mist` y `gradient-word`. Todos dentro de azul y pizarra.
- Los halos de fondo usan `sky` y `blue` con baja opacidad.
- `gradient-word` solo en texto grande.

## Imagen

- Retrato en blanco y negro, recortado sin fondo en el hero; en "Sobre mí", sobre degradado azul claro con `radius-panel`.
- Proyectos como mockups de portátil sobre fondo oscuro, en marcos redondeados.

## Iconografía

- Iconos simples en azul dentro de círculos `mist` de 60px; redes sociales en círculos `mist`.
- La flecha `↳` antecede a los CTA de contacto y al correo.
- El proyecto ya usa Phosphor Icons: es la opción recomendada al implementar (no es la librería del sitio).

## Movimiento

- Transiciones de 0.3s a 0.4s; los botones suben 2px y las tarjetas de servicio 6px.
- Entradas `fadeInUp` / `fadeInLeft` y un `pulse`. Respetar `prefers-reduced-motion`.

## Logo

Monograma "JO" en serif, en `assets/Logos/`: `logo.svg` (J `blue`, O `slate`), `logo-black.svg` y `logo-white.svg` de una tinta. Tamaño de referencia 83×65px. No redibujar ni cambiar sus colores.

## Accesibilidad

- `white` sobre `blue` y `ink`/`slate` sobre claro cumplen 4.5:1.
- `blue` sobre `slate` no llega a 3:1 y sobre `mist` queda justo por debajo de 4.5:1: usarlo ahí solo en iconos o texto grande.
- `line` es decorativo; no sirve como único borde de un control.
- Mantener foco visible (`blue`, 2px).

## Figma frente a la web

| Elemento | Figma | Web publicada |
| --- | --- | --- |
| Título de sección | 80px / 79px, regular, -4% | 62px / 62px, 500, -2px |
| Cuerpo | Figtree 18px | Figtree / Helvetica 16px |
| Hover del botón primario | fondo `mist`, texto y borde `ink` | fondo `blue-hover` |
| Borde del botón primario | `blue-deep` | `ink` o `mist` según la sección |

Figma define además una escala de encabezados de 150, 80, 48, 24, 20, 18 y 15px (con 40, 32, 28 y 24px como tamaños alternativos) en Helvetica regular.

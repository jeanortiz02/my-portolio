# Jean Carlos Ortiz — Portfolio

Landing page bilingüe para presentar el perfil, proyectos, habilidades y experiencia de Jean Carlos Ortiz.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- Phosphor Icons
- Hanken Grotesk + JetBrains Mono

## Desarrollo local

```bash
npm install
npm run dev
```

## Validación

```bash
npm run lint
npm run build
npm run qa:browser
```

La prueba de navegador valida los cambios de idioma y tema, el menú móvil, el overflow responsive, los enlaces de contacto y los errores de consola. Las capturas resultantes se guardan en `.codex/qa/`.

## Enlace del CV

El botón del CV permanece inactivo mientras no tenga una URL. Para conectarlo, pega el enlace público en `src/config/links.ts`.

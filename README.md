# Portafolio de Gino Bruno

Web personal con mis proyectos de IA aplicada, automatizaciones y desarrollo web.

**Stack:** Vite, React, TypeScript y Tailwind CSS.

## Cambiar el contenido

Todo el contenido está en [src/data/portfolio.ts](src/data/portfolio.ts): textos, proyectos, links, stack y recorrido. No hace falta tocar otro archivo.

Es un sitio público: ahí no van claves ni datos de clientes.

## Usarlo en la PC

```bash
npm install
```

```bash
npm run dev
```

Antes de publicar un cambio:

```bash
npm run build
```

## Publicación

En Vercel no necesita configuración. Para GitHub Pages está [.github/workflows/deploy.yml](.github/workflows/deploy.yml), que solo corre si la variable `PUBLICAR_EN_PAGES` del repositorio vale `si`.

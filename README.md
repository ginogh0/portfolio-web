# Portafolio de Gino Bruno

Web personal con mis proyectos de IA aplicada, automatizaciones y desarrollo web.

**Stack:** Vite, React, TypeScript y Tailwind CSS.

## Cambiar el contenido

Todo el contenido está en [src/data/portfolio.ts](src/data/portfolio.ts): textos, proyectos, links, stack y recorrido. Los agentes de la oficina 3D de la portada están en [src/data/office.ts](src/data/office.ts).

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

Está en https://ginogh0.github.io/portfolio-web/. Cada `git push` a `main` la prueba y la publica sola con [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

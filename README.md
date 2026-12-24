# Portafolio de Gino Bruno

Mi web: proyectos para negocios de Concordia, la oficina 3D de agentes de IA, el CRM y un laboratorio de datos.

Publicada en https://ginogh0.github.io/portfolio-web/

**Hecha con** Vite, React, TypeScript y Tailwind CSS. Es una página fija: no tiene servidor ni claves.

## Cambiar el contenido

Todo el contenido está en la carpeta [src/data](src/data). Es un sitio público: ahí no van claves ni datos de clientes.

| Archivo | Qué tiene |
|---|---|
| [portfolio.ts](src/data/portfolio.ts) | Mis datos, los 12 proyectos, los números de TikTok, «Sobre mí» y «Con qué trabajo» |
| [office.ts](src/data/office.ts) | Los seis agentes de la portada: la tarea, el ejemplo y el mensaje para copiar |
| [bitacora.ts](src/data/bitacora.ts) | La bitácora. Mientras esté vacía, la sección no aparece. Adentro dice cómo sumar una entrada |

Cada ficha tiene su propia dirección para compartir:

- Un proyecto: `https://ginogh0.github.io/portfolio-web/#caso/dona` (lo que va después de `#caso/` es el `id` del proyecto).
- Un agente: `https://ginogh0.github.io/portfolio-web/#puesto/vera`.

Las imágenes van en `public/projects`, en formato `.webp`. Las de los tres casos grandes, las del CRM y las de la oficina tienen además una versión liviana para el celular (`-720` o `-960` al final del nombre). Las pruebas avisan si falta alguna.

## Usarlo en la PC

```bash
npm install
```

```bash
npm run dev
```

Antes de publicar un cambio (revisa los datos, las direcciones y arma la web):

```bash
npm run lint
```

```bash
npm run build
```

## Publicación

Cada `git push` a `main` corre las pruebas y publica sola con [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

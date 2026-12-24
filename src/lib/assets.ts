/** Dirección de un archivo de `public/`, también cuando la web vive en una subcarpeta (GitHub Pages). */
export const publicUrl = (path: string): string => `${import.meta.env?.BASE_URL ?? '/'}${path.replace(/^\//, '')}`

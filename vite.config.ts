import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite'
import { siteConfig } from './src/data/portfolio.ts'

// GitHub Pages publica en una subcarpeta y la informa en BASE_PATH. En Vercel y en la PC es la raíz.
const base = `${process.env.BASE_PATH ?? ''}/`

/** Dirección pública: la de portfolio.ts o, si está vacía, la que informa el servicio donde se publica. */
function resolveSiteUrl(): string {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const url = siteConfig.url || process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : '')
  return url.replace(/\/+$/, '')
}

function seoTags(): Plugin {
  return {
    name: 'seo-tags',
    transformIndexHtml() {
      const { title, description } = siteConfig.seo
      const siteUrl = resolveSiteUrl()
      const image = siteUrl ? `${siteUrl}/og.jpg` : `${base}og.jpg`
      const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({ tag: 'meta', attrs, injectTo: 'head' })

      return [
        // La escena de la portada es lo más grande de la primera pantalla: se pide antes de que arranque la página.
        {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'image',
            type: 'image/webp',
            href: `${base}projects/oficina-noche.webp`,
            imagesrcset: `${base}projects/oficina-noche-960.webp 960w, ${base}projects/oficina-noche.webp 1920w`,
            imagesizes: '100vw',
            fetchpriority: 'high',
          },
          injectTo: 'head',
        },
        { tag: 'title', children: title, injectTo: 'head' },
        meta({ name: 'description', content: description }),
        meta({ property: 'og:type', content: 'website' }),
        meta({ property: 'og:locale', content: 'es_AR' }),
        meta({ property: 'og:site_name', content: siteConfig.name }),
        meta({ property: 'og:title', content: title }),
        meta({ property: 'og:description', content: description }),
        meta({ property: 'og:image', content: image }),
        meta({ property: 'og:image:width', content: '1200' }),
        meta({ property: 'og:image:height', content: '630' }),
        meta({ property: 'og:image:alt', content: siteConfig.headline }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
        ...(siteUrl
          ? [
              meta({ property: 'og:url', content: `${siteUrl}/` }),
              { tag: 'link', attrs: { rel: 'canonical', href: `${siteUrl}/` }, injectTo: 'head' as const },
            ]
          : []),
      ]
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), seoTags()],
})

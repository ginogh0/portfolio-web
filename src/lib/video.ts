import { publicUrl } from './assets.ts'

export type VideoSource = { kind: 'embed'; src: string; vertical: boolean } | { kind: 'file'; src: string }

const VIDEO_FILE = /\.(mp4|webm)$/i

/** Convierte el link que se copia de cada sitio en uno que se puede reproducir dentro de la página. */
export function parseVideo(value: string | undefined): VideoSource | null {
  const input = value?.trim()
  if (!input) return null

  if (!/^https?:\/\//i.test(input)) {
    return VIDEO_FILE.test(input) ? { kind: 'file', src: publicUrl(input) } : null
  }

  let url: URL
  try {
    url = new URL(input)
  } catch {
    return null
  }
  if (url.protocol !== 'https:') return null

  const host = url.hostname.replace(/^(www|m)\./, '')
  const embed = (src: string, vertical = false): VideoSource => ({ kind: 'embed', src, vertical })

  if (host === 'youtu.be' || host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const [, section, sectionId] = url.pathname.split('/')
    const id = host === 'youtu.be' ? section : (url.searchParams.get('v') ?? sectionId)
    return id && /^[\w-]{11}$/.test(id)
      ? embed(`https://www.youtube-nocookie.com/embed/${id}`, section === 'shorts')
      : null
  }

  if (host === 'drive.google.com') {
    const id = /\/file\/d\/([\w-]+)/.exec(url.pathname)?.[1] ?? url.searchParams.get('id')
    return id && /^[\w-]+$/.test(id) ? embed(`https://drive.google.com/file/d/${id}/preview`) : null
  }

  if (host === 'tiktok.com') {
    const id = /\/video\/(\d+)/.exec(url.pathname)?.[1]
    return id ? embed(`https://www.tiktok.com/player/v1/${id}`, true) : null
  }

  return VIDEO_FILE.test(url.pathname) ? { kind: 'file', src: url.href } : null
}

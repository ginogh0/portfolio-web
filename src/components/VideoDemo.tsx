import type { ProjectCover } from '../data/portfolio'
import { publicUrl } from '../lib/assets'
import { parseVideo } from '../lib/video'

interface VideoDemoProps {
  video: string | undefined
  title: string
  /** Lo que se muestra mientras no haya video. */
  cover: ProjectCover
}

export function VideoDemo({ video, title, cover }: VideoDemoProps) {
  const source = parseVideo(video)

  if (!source) {
    return cover.type === 'image' && cover.fit === 'cover' ? (
      <img
        src={publicUrl(cover.src)}
        alt={cover.alt}
        width={cover.width}
        height={cover.height}
        className="h-auto w-full rounded-lg border border-hair"
      />
    ) : null
  }

  if (source.kind === 'file') {
    return (
      <video
        src={source.src}
        controls
        playsInline
        preload="metadata"
        aria-label={`Video de ${title}`}
        className="aspect-video w-full rounded-lg border border-hair bg-black"
      />
    )
  }

  return (
    <iframe
      src={source.src}
      title={`Video de ${title}`}
      allow="fullscreen; encrypted-media; picture-in-picture"
      referrerPolicy="strict-origin-when-cross-origin"
      className={`rounded-lg border border-hair bg-black ${
        source.vertical ? 'mx-auto aspect-[9/16] w-full max-w-80' : 'aspect-video w-full'
      }`}
    />
  )
}

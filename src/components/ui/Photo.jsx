import { useState } from 'react'

const widths = [480, 768, 1080, 1440]
const url = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`

/** Responsive, lazy-loaded photograph that fills its (sized) parent. */
export function Photo({ image, sizes = '100vw', priority = false, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div role="img" aria-label={image.alt} className={`h-full w-full bg-mist ${className}`} />
  return (
    <img
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      sizes={sizes}
      srcSet={widths.map((w) => `${url(image.id, w)} ${w}w`).join(', ')}
      src={url(image.id, 1080)}
      alt={image.alt}
      onError={() => setFailed(true)}
      style={{ objectPosition: image.position }}
      className={`h-full w-full bg-mist object-cover ${className}`}
    />
  )
}

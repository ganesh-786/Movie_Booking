import { POSTER_FALLBACK } from '../constants/posters.js'

/**
 * Movie poster image with fallback when external URLs 404 or fail.
 */
export function PosterImg({ src, alt, className }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        e.currentTarget.onerror = null
        e.currentTarget.src = POSTER_FALLBACK
      }}
    />
  )
}

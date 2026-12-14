import { PHOTOS, type PhotoId } from "@/lib/photos";

/**
 * A responsive scene photo. The browser picks the smaller or larger WebP from `sizes`.
 * Put it inside a `.photo-frame` with an aspect ratio; the image covers the frame.
 * `position` sets which part stays in view when the frame crops it, e.g. "50% 30%".
 */
export default function Photo({ id, sizes, priority = false, position, className = "" }: {
  id: PhotoId;
  sizes: string;
  priority?: boolean;
  position?: string;
  className?: string;
}) {
  const p = PHOTOS[id];
  const [sm, lg] = p.widths;
  return (
    <img
      src={`/photos/${p.file}-${lg}.webp`}
      srcSet={`/photos/${p.file}-${sm}.webp ${sm}w, /photos/${p.file}-${lg}.webp ${lg}w`}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={p.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`photo-img ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

import photos from "@/content/photos.generated.json";

/** Every id in content/photos.json. */
export type PhotoId = keyof typeof photos;

type PhotoProps = {
  id: PhotoId;
  /** How wide the photo is shown at each screen size, as a `sizes` attribute. */
  sizes: string;
  /** True only for the photo at the top of the page. It loads first. */
  priority?: boolean;
  /** Classes for the <img>. */
  className?: string;
  /** Classes for the <picture> around it. */
  frameClassName?: string;
  /** Which part of the photo stays in view when it is cropped, e.g. "50% 30%". */
  focus?: string;
};

/**
 * One of Ivan's photos, served as AVIF with WebP and JPEG fallbacks.
 * The files come from scripts/build-images.mjs.
 */
export function Photo({
  id,
  sizes,
  priority = false,
  className,
  frameClassName,
  focus,
}: PhotoProps) {
  const photo = photos[id];
  const avif = photo.variants.map((v) => `${v.avif} ${v.width}w`).join(", ");
  const webp = photo.variants.map((v) => `${v.webp} ${v.width}w`).join(", ");

  return (
    <>
      {priority ? (
        <link
          rel="preload"
          as="image"
          type="image/avif"
          imageSrcSet={avif}
          imageSizes={sizes}
          fetchPriority="high"
        />
      ) : null}
      <picture className={frameClassName}>
        <source type="image/avif" srcSet={avif} sizes={sizes} />
        <source type="image/webp" srcSet={webp} sizes={sizes} />
        <img
          src={photo.fallback}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className={className}
          style={focus ? { objectPosition: focus } : undefined}
        />
      </picture>
    </>
  );
}

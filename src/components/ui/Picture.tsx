import { cn } from "@/lib/cn";

/**
 * Serves AVIF → WebP → JPG for a still living at `/renders/<name>`.
 * `scripts/process-stills.mjs` always emits all three derivatives.
 */
export function Picture({
  name,
  alt,
  className,
  imgClassName,
  width,
  height,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  /** Basename under /renders/, without extension. */
  name: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
}) {
  const base = name.startsWith("/") ? name : `/renders/${name}`;

  return (
    <picture className={className}>
      <source srcSet={`${base}.avif`} type="image/avif" />
      <source srcSet={`${base}.webp`} type="image/webp" />
      <img
        src={`${base}.jpg`}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </picture>
  );
}

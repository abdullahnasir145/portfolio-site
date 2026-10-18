import { useEffect, useRef, useState } from "react";

interface MediaImageProps {
  src: string | null | undefined;
  alt: string;
  label: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/** Image with a branded placeholder when the file is missing or fails to load. */
export function MediaImage({ src, alt, label, className = "", sizes, priority }: MediaImageProps) {
  const [failed, setFailed] = useState(!src);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed || !src) {
    return (
      <div role="img" aria-label={alt} className={`media-placeholder relative grid place-items-center overflow-hidden ${className}`}>
        <div className="grain absolute inset-0 opacity-60" />
        <span className="relative font-display text-display font-semibold tracking-tight text-primary/70">{label}</span>
        <span className="eyebrow absolute bottom-4 left-4">Preview coming soon</span>
      </div>
    );
  }

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

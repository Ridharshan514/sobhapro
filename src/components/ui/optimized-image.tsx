import { useState, useEffect, useRef, ImgHTMLAttributes } from "react";

interface OptimizedImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'onLoad' | 'onError'> {
  src: string;
  alt: string;
  fallback?: string;
  /** Whether to use eager loading (for above-the-fold images) */
  priority?: boolean;
}

/**
 * Optimized image component with lazy loading, fade-in effect, and error fallback.
 */
export function OptimizedImage({
  src,
  alt,
  fallback = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  priority = false,
  className = "",
  ...props
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Reset state when src changes
    setLoaded(false);
    setError(false);
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={error ? fallback : src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      onLoad={() => setLoaded(true)}
      onError={() => setError(true)}
      className={`transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
      {...props}
    />
  );
}

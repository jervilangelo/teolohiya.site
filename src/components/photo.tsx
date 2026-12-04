"use client";
import { useCallback, useState } from "react";
import { assetPath } from "@/lib/routes";


export function Photo({
  path,
  alt,
  className,
  eager = false,
  fallback,
}: {
  path: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallback?: React.ReactNode;
}) {
  const src = path.startsWith("/") ? assetPath(path) : path;
  const [loadedSrc, setLoadedSrc] = useState("");
  const [failedSrc, setFailedSrc] = useState("");
  const checkPreloadedImage = useCallback((image: HTMLImageElement | null) => {
    if (!image?.complete) return;
    if (image.naturalWidth) setLoadedSrc(src);
    else setFailedSrc(src);
  }, [src]);

  if (failedSrc === src) {
    return fallback ?? (
      <div
        role="img"
        aria-label={alt}
        className={`${className ?? ""} flex items-center justify-center bg-[var(--ink)]/10 p-2 text-center text-xs text-[var(--muted)]`}
      >
        Photo unavailable
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={checkPreloadedImage}
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoadedSrc(src)}
      onError={() => setFailedSrc(src)}
      className={`${className ?? ""} photo-image ${loadedSrc === src ? "is-loaded" : ""}`}
    />
  );
}

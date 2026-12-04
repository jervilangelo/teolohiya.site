"use client";
import { useState } from "react";
import { assetPath } from "@/lib/routes";


export function Photo({
  path,
  alt,
  className,
  eager = false,
}: {
  path: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const src = path.startsWith("/") ? assetPath(path) : path;
  const [loadedSrc, setLoadedSrc] = useState("");
  const [failedSrc, setFailedSrc] = useState("");

  if (failedSrc === src) {
    return (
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
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoadedSrc(src)}
      onError={() => setFailedSrc(src)}
      className={`${className ?? ""} transition-opacity duration-300 ${loadedSrc === src ? "opacity-100" : "opacity-0"}`}
    />
  );
}
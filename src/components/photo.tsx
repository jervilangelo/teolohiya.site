"use client";
import { useEffect, useState } from "react";
import { getUrl } from "aws-amplify/storage";

type Result = { path: string; src?: string; failed?: boolean };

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
  const [result, setResult] = useState<Result | null>(null);
  const [loadedSrc, setLoadedSrc] = useState("");

  useEffect(() => {
    let live = true;
    getUrl({ path, options: { expiresIn: 3600 } })
      .then((r) => { if (live) setResult({ path, src: r.url.toString() }); })
      .catch(() => { if (live) setResult({ path, failed: true }); });
    return () => { live = false; };
  }, [path]);

  const current = result && result.path === path ? result : null;

  if (current?.failed) {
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
  if (!current?.src) return null;
  const src = current.src;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoadedSrc(src)}
      onError={() => setResult({ path, failed: true })}
      className={`${className ?? ""} transition-opacity duration-300 ${loadedSrc === src ? "opacity-100" : "opacity-0"}`}
    />
  );
}
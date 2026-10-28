"use client";
import { useEffect, useState } from "react";
import { getUrl } from "aws-amplify/storage";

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
  const [src, setSrc] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    setSrc("");
    setLoaded(false);
    setFailed(false);
    getUrl({ path, options: { expiresIn: 3600 } })
      .then((r) => { if (live) setSrc(r.url.toString()); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [path]);

  if (failed) {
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
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`${className ?? ""} transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
    />
  );
}
"use client";
import { useEffect, useState } from "react";
import { getUrl } from "aws-amplify/storage";

export function Photo({ path, alt, className }: { path: string; alt: string; className?: string }) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    let live = true;
    getUrl({ path, options: { expiresIn: 3600 } })
      .then((r) => { if (live) setSrc(r.url.toString()); })
      .catch(() => {});
    return () => { live = false; };
  }, [path]);

  if (!src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} loading="lazy" />;
}
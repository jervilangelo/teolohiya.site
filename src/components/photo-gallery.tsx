"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Photo } from "./photo";
import { EditionCover } from "./edition-cover";

export function PhotoGallery({ paths, title, color, edition, author }: {
  paths: string[];
  title: string;
  color: string;
  edition?: { path: string; label: string; source: string };
  author?: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const raf = useRef(0);
  const [index, setIndex] = useState(0);
  const items = edition ? [edition.path, ...paths] : paths;
  const count = items.length;

  const goTo = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const n = Math.max(0, Math.min(count - 1, i));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: n * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
    },
    [count]
  );

  const onScroll = () => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const el = track.current;
      if (el && el.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
    });
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  if (count === 0) {
    return (
      <div className="catalog-stage">
        <EditionCover title={title} author={author ?? ""} color={color} />
      </div>
    );
  }

  const arrow =
    "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[var(--cream)]/90 transition-opacity duration-150 hover:bg-[var(--cream)] disabled:pointer-events-none disabled:opacity-0";

  return (
    <div>
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={"Photos of " + title}
        tabIndex={count > 1 ? 0 : undefined}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
        }}
        className="relative"
      >
        <ul
          ref={track}
          onScroll={onScroll}
          className="flex aspect-[4/5] snap-x snap-mandatory overflow-x-auto overscroll-x-contain bg-[var(--ink)]/[0.06] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((p, i) => (
            <li
              key={i + ":" + p}
              role="group"
              aria-roledescription="slide"
              aria-label={i + 1 + " of " + count}
              className="h-full w-full shrink-0 snap-center px-4 py-3 sm:p-6"
            >
              <Photo
                path={p}
                alt={edition && i === 0 ? title + " — " + edition.label : title + ", photo " + (i + (edition ? 0 : 1)) + " of " + paths.length}
                eager={Math.abs(i - index) <= 1}
                className="gallery-image h-full w-full object-contain"
              />
            </li>
          ))}
        </ul>

        {count > 1 && (
          <>
            <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous photo" className={arrow + " left-2"}>
              <ChevronLeft aria-hidden size={22} />
            </button>
            <button type="button" onClick={() => goTo(index + 1)} disabled={index === count - 1} aria-label="Next photo" className={arrow + " right-2"}>
              <ChevronRight aria-hidden size={22} />
            </button>
            <p aria-hidden className="absolute bottom-2 right-2 bg-[var(--cream)]/90 px-2 py-1 text-xs tabular-nums">
              {index + 1} / {count}
            </p>
            <p className="sr-only" aria-live="polite">Photo {index + 1} of {count}</p>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="mt-3 flex gap-2">
          {items.map((p, i) => (
            <li key={i + ":" + p}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={"Show photo " + (i + 1)}
                aria-current={i === index}
                className={
                  "h-20 w-16 overflow-hidden bg-[var(--ink)]/10 transition-opacity duration-150 " +
                  (i === index ? "opacity-100 ring-2 ring-[var(--green)]" : "opacity-60 hover:opacity-100")
                }
              >
                <Photo path={p} alt="" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {edition && (
        <p className="mt-3 text-sm text-[var(--muted)]">
          {index === 0 ? <>Illustrative edition artwork · <a className="text-link" href={edition.source}>{edition.label}</a></> : "Demo photo · simulated physical copy"}
        </p>
      )}
    </div>
  );
}

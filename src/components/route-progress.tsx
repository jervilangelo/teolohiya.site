"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function RouteProgress() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const showTimer = useRef<number | undefined>(undefined);
  const hideTimer = useRef<number | undefined>(undefined);
  const active = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const fade = () => {
      const el = bar.current;
      if (!el) return;
      active.current = false;
      el.style.transition = "opacity 250ms ease-out";
      el.style.opacity = "0";
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      window.clearTimeout(showTimer.current);
      showTimer.current = window.setTimeout(() => {
        const el = bar.current;
        if (!el) return;
        window.clearTimeout(hideTimer.current);
        active.current = true;
        el.style.transition = "none";
        el.style.transform = "scaleX(0)";
        el.style.opacity = "1";
        void el.offsetWidth;
        el.style.transition = "transform 3s cubic-bezier(0.1, 0.6, 0.2, 1)";
        el.style.transform = "scaleX(.85)";
        hideTimer.current = window.setTimeout(fade, 12000);
      }, 150);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.clearTimeout(showTimer.current);
    const el = bar.current;
    if (!el || !active.current) return;
    window.clearTimeout(hideTimer.current);
    el.style.transition = "transform 150ms ease-out";
    el.style.transform = "scaleX(1)";
    hideTimer.current = window.setTimeout(() => {
      active.current = false;
      el.style.transition = "opacity 250ms ease-out";
      el.style.opacity = "0";
    }, 160);
  }, [pathname]);

  return <div ref={bar} aria-hidden className="route-bar" />;
}

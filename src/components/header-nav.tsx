"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AuthNav } from "./auth-nav";
import { NavLink } from "./nav-link";

export function HeaderNav() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenFor(null);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={toggle}
        type="button"
        onClick={() => setOpenFor(open ? null : pathname)}
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
      >
        {open ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
      </button>
      <nav
        id="site-nav"
        aria-label="Main"
        data-open={open}
        className="site-nav text-sm lg:flex lg:items-center lg:gap-4 xl:gap-6"
      >
        <NavLink href="/browse" className="text-link">Browse</NavLink>
        <NavLink href="/guidelines" className="text-link">Guidelines</NavLink>
        <NavLink href="/about" className="text-link">About</NavLink>
        <AuthNav />
        <NavLink
          href="/sell"
          className="bg-[var(--green)] px-4 py-2 text-[var(--cream)] transition-colors duration-150 hover:bg-[#243a2e]"
        >
          List a book
        </NavLink>
      </nav>
    </>
  );
}

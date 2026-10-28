"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AuthNav } from "./auth-nav";
import { NavLink } from "./nav-link";

export function HeaderNav() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenFor(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenFor(open ? null : pathname)}
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
      >
        {open ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
      </button>
      <nav
        id="site-nav"
        aria-label="Main"
        className={`site-nav text-sm md:static md:z-auto md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 ${
          open
            ? "menu-in absolute left-0 right-0 top-full z-20 flex flex-col border-y border-[var(--ink)]/15 bg-[var(--cream)] px-6 py-2"
            : "hidden"
        }`}
      >
        <NavLink href="/browse" className="transition-opacity duration-150 hover:opacity-60">Browse</NavLink>
        <NavLink href="/guidelines" className="transition-opacity duration-150 hover:opacity-60">Guidelines</NavLink>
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
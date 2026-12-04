"use client";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";

function Inner({ children }: { children: React.ReactNode }) {
  const { pending } = useLinkStatus();
  return (
    <span className={`inline-block transition-opacity duration-150 ${pending ? "opacity-50" : ""}`}>
      {children}
    </span>
  );
}

export function NavLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const current = pathname.replace(/\/$/, "") === href.replace(/\/$/, "");
  return (
    <Link href={href} className={className} aria-current={current ? "page" : undefined}>
      <Inner>{children}</Inner>
    </Link>
  );
}

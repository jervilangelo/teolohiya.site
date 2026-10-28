"use client";
import Link, { useLinkStatus } from "next/link";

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
  return (
    <Link href={href} className={className}>
      <Inner>{children}</Inner>
    </Link>
  );
}
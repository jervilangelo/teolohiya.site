"use client";
import { BrandedAuthenticator } from "./branded-authenticator";

export function AuthGate({ children }: { children: React.ReactNode }) {
  return <BrandedAuthenticator>{children}</BrandedAuthenticator>;
}
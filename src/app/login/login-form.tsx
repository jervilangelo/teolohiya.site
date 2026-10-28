"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BrandedAuthenticator } from "@/components/branded-authenticator";

function GoHome() {
  const router = useRouter();
  useEffect(() => { router.replace("/"); }, [router]);
  return <p role="status" className="py-10 text-center">Signed in. Redirecting...</p>;
}

export function LoginForm() {
  return <BrandedAuthenticator>{() => <GoHome />}</BrandedAuthenticator>;
}
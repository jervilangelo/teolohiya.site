"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";

function GoHome() {
  const router = useRouter();
  useEffect(() => { router.replace("/"); }, [router]);
  return <p className="py-10 text-center">Signed in. Redirecting…</p>;
}

export function LoginForm() {
  return <Authenticator>{() => <GoHome />}</Authenticator>;
}

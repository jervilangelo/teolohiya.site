"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchAuthSession, getCurrentUser, signOut } from "aws-amplify/auth";
import { Hub } from "aws-amplify/utils";

export function AuthNav() {
  const [state, setState] = useState<"loading" | "out" | "in" | "admin">("loading");

  useEffect(() => {
    const check = async () => {
      try {
        await getCurrentUser();
        const s = await fetchAuthSession();
        const groups = s.tokens?.accessToken.payload["cognito:groups"];
        setState(Array.isArray(groups) && groups.includes("admin") ? "admin" : "in");
      } catch {
        setState("out");
      }
    };
    check();
    return Hub.listen("auth", check);
  }, []);

  if (state === "loading") return null;
  if (state === "out") {
    return <Link href="/login" className="transition-opacity hover:opacity-60">Log in</Link>;
  }
  return (
    <>
      {state === "admin" && <Link href="/admin" className="transition-opacity hover:opacity-60">Admin</Link>}
      <Link href="/my-listings" className="transition-opacity hover:opacity-60">My listings</Link>
      <button onClick={() => signOut()} className="transition-opacity hover:opacity-60">Log out</button>
    </>
  );
}
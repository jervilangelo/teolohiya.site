"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchAuthSession, getCurrentUser, signOut } from "aws-amplify/auth";
import { Hub } from "aws-amplify/utils";

export function AuthNav() {
  const [state, setState] = useState<"loading" | "out" | "in" | "moderator" | "admin">("loading");

  useEffect(() => {
    const check = async () => {
      try {
        await getCurrentUser();
        const s = await fetchAuthSession();
        const g = s.tokens?.accessToken.payload["cognito:groups"];
        const groups = Array.isArray(g) ? g : [];
        setState(groups.includes("admin") ? "admin" : groups.includes("moderator") ? "moderator" : "in");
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
      {(state === "admin" || state === "moderator") && (
        <Link href="/moderate" className="transition-opacity hover:opacity-60">Moderate</Link>
      )}
      {state === "admin" && <Link href="/admin" className="transition-opacity hover:opacity-60">Admin</Link>}
      <Link href="/my-listings" className="transition-opacity hover:opacity-60">My listings</Link>
      <button onClick={() => signOut()} className="transition-opacity hover:opacity-60">Log out</button>
    </>
  );
}
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getCurrentUser, signOut } from "aws-amplify/auth";
import { Hub } from "aws-amplify/utils";

export function AuthNav() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () =>
      getCurrentUser().then(() => setSignedIn(true)).catch(() => setSignedIn(false));
    check();
    return Hub.listen("auth", check);
  }, []);

  if (signedIn === null) return null;
  return signedIn ? (
    <>
      <Link href="/my-listings" className="transition-opacity hover:opacity-60">My listings</Link>
      <button onClick={() => signOut()} className="transition-opacity hover:opacity-60">Log out</button>
    </>
  ) : (
    <Link href="/login" className="transition-opacity hover:opacity-60">Log in</Link>
  );
}
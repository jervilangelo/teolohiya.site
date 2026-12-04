"use client";
import Link from "next/link";
import { isStaff, useRole } from "@/lib/demo-role";
import { RolePicker } from "./role-picker";

export function AuthNav() {
  const role = useRole();
  const item = "transition-opacity hover:opacity-60";
  return (
    <>
      {isStaff(role) && <Link href="/moderate" className={item}>Moderate</Link>}
      {role === "admin" && <Link href="/admin" className={item}>Admin</Link>}
      {role && role !== "guest" && <Link href="/my-listings" className={item}>My listings</Link>}
      <RolePicker />
    </>
  );
}

"use client";
import { Fragment } from "react";
import { isStaff, useRole } from "@/lib/demo-role";
import { RolePicker } from "./role-picker";

export function AuthGate({ children, access = "member" }: {
  children: React.ReactNode;
  access?: "member" | "staff" | "admin";
}) {
  const role = useRole();
  if (role === null) return <p className="py-6" role="status">Loading demo role...</p>;
  const allowed = access === "admin" ? role === "admin" : access === "staff" ? isStaff(role) : role !== "guest";
  if (!allowed) return (
    <div className="mt-6 grid max-w-md gap-3">
      <p>Choose {access === "admin" ? "Administrator" : access === "staff" ? "Moderator or Administrator" : "a demo member or staff role"} to explore this workflow.</p>
      <RolePicker />
    </div>
  );
  return <Fragment key={role}>{children}</Fragment>;
}

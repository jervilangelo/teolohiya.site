"use client";
import { useId, useState } from "react";
import { ROLES, setRole, useRole, type Role } from "@/lib/demo-role";

export function RolePicker() {
  const id = useId();
  const role = useRole();
  const [error, setError] = useState("");
  return (
    <div>
      <label htmlFor={id} className="sr-only">Demo role</label>
      <select id={id} value={role ?? "guest"} disabled={role === null} onChange={(event) => {
        try {
          setRole(event.target.value as Role);
          setError("");
        } catch {
          setError("Allow browser storage to switch roles.");
        }
      }} className="role-select h-11 max-w-full border border-[var(--ink)]/30 bg-[var(--cream)] px-2 text-sm">
        {Object.entries(ROLES).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
      </select>
      {error && <p role="alert" className="text-sm">{error}</p>}
    </div>
  );
}

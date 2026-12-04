"use client";

import { useSyncExternalStore } from "react";

export const ROLES = {
  guest: "Guest",
  member: "Member",
  moderator: "Moderator",
  admin: "Administrator",
} as const;

export type Role = keyof typeof ROLES;
export const ROLE_KEY = "teolohiya.demo.role";
export const DEMO_KEY = "teolohiya.demo.v1";
const changeEvent = "teolohiya-role-change";

export function getRole(): Role {
  try {
    const role = localStorage.getItem(ROLE_KEY);
    if (role && Object.hasOwn(ROLES, role)) return role as Role;
  } catch {}
  return "guest";
}

export function setRole(role: Role) {
  localStorage.setItem(ROLE_KEY, role);
  window.dispatchEvent(new Event(changeEvent));
}

function subscribe(listener: () => void) {
  window.addEventListener(changeEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(changeEvent, listener);
    window.removeEventListener("storage", listener);
  };
}

export function useRole() {
  return useSyncExternalStore(subscribe, getRole, () => null);
}

export function isStaff(role: Role | null) {
  return role === "moderator" || role === "admin";
}

export function actorId(role: Role) {
  return role === "member" ? "s1" : role;
}

"use client";
import { BrandedAuthenticator } from "@/components/branded-authenticator";
import { SellForm } from "./sell-form";

export function SellGate() {
  return (
    <BrandedAuthenticator>
      <SellForm />
    </BrandedAuthenticator>
  );
}
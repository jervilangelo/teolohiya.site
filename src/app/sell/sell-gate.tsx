"use client";
import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import { SellForm } from "./sell-form";

export function SellGate() {
  return <Authenticator><SellForm /></Authenticator>;
}

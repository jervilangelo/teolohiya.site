import { AuthGate } from "@/components/auth-gate";
import { SellForm } from "./sell-form";

export function SellGate() {
  return <AuthGate><SellForm /></AuthGate>;
}

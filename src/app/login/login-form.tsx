import { RolePicker } from "@/components/role-picker";

export function LoginForm() {
  return (
    <div className="grid gap-4">
      <p>Choose Guest, Member, Moderator, or Administrator. These roles are simulated and require no account or personal information.</p>
      <RolePicker />
    </div>
  );
}

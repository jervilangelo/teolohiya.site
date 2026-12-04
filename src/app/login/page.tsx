import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { LoginForm } from "./login-form";

export default function Login() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-md px-6 pt-6">
        <h1 className="serif mb-6 text-5xl tracking-tight">Choose a demo role</h1>
        <LoginForm />
      </main>
      <SiteFooter />
    </>
  );
}

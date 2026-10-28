"use client";
import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";

const components = {
  SignIn: {
    Header() {
      return (
        <div className="px-6 pt-6 sm:px-8">
          <h2 className="serif text-3xl tracking-tight">Welcome to Teolohiya.site</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            Sign in to manage your listings and connect with fellow Christian readers.
          </p>
        </div>
      );
    },
  },
  SignUp: {
    Header() {
      return (
        <div className="px-6 pt-6 sm:px-8">
          <h2 className="serif text-3xl tracking-tight">Join the Teolohiya.site Community</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            Share books, discover new reads, and help Christian literature reach more Filipino readers.
          </p>
        </div>
      );
    },
  },
};

const formFields = {
  signIn: { username: { label: "Email", placeholder: "you@example.com" } },
  signUp: { email: { label: "Email", placeholder: "you@example.com" } },
};

export function BrandedAuthenticator({
  children,
}: {
  children: React.ComponentProps<typeof Authenticator>["children"];
}) {
  return (
    <Authenticator components={components} formFields={formFields}>
      {children}
    </Authenticator>
  );
}
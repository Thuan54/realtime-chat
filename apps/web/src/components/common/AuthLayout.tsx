import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="auth-layout">
      <div className="auth-background-decoration" />

      <section className="auth-container">
        {children}
      </section>

      <footer className="auth-footer text-small text-muted">
        Your place to talk and hang out.
      </footer>
    </main>
  );
}

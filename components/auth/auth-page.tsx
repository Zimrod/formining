import Link from "next/link";
import { AuthForm } from "./auth-form";
import { SiteHeader } from "@/components/site-header";

type AuthMode = "login" | "register";

type AuthPageProps = {
  mode: AuthMode;
  nextPath: string;
  message?: string;
};

export function AuthPage({ mode, nextPath, message }: AuthPageProps) {
  const isLogin = mode === "login";
  return (
    <>
      <SiteHeader />
      <main className="auth-page">
        <section className="auth-intro"><div className="page-shell"><p className="eyebrow"><span />TerraScope access</p><h1>{isLogin ? "Welcome back to the investment intelligence workspace." : "Create your TerraScope workspace."}</h1><p>{isLogin ? "Access the tools and project information you are authorised to review." : "Set up an account to prepare, manage and review mining opportunities as the platform evolves."}</p></div></section>
        <section className="auth-section"><div className="page-shell auth-layout"><div className="auth-context"><p className="eyebrow eyebrow-dark"><span />A considered intake</p><h2>Mining intelligence starts with a stronger information trail.</h2><p>TerraScope is being built for project owners, advisers and investors who value context, clarity and responsible access.</p><Link className="text-link" href="/mining-landing">Explore sample opportunities →</Link></div><div className="auth-card"><p className="auth-card-kicker">{isLogin ? "Sign in" : "Registration"}</p><h2>{isLogin ? "Log in" : "Create an account"}</h2><p className="auth-card-summary">{isLogin ? "Use the email address and password associated with your TerraScope account." : "Your account will be used for secure access once Supabase credentials are configured."}</p><AuthForm mode={mode} nextPath={nextPath} initialMessage={message} /></div></div></section>
      </main>
      <footer className="site-footer"><div className="page-shell footer-shell"><p><span>TerraScope</span> Mining investment intelligence.</p><a href="mailto:hello@terrascope.example">hello@terrascope.example</a><p>© 2026 TerraScope. Demonstration platform.</p></div></footer>
    </>
  );
}

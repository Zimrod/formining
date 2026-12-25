"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/environment";
import { ArrowIcon } from "@/components/mining/icons";

type AuthMode = "login" | "register";

type AuthFormProps = {
  mode: AuthMode;
  nextPath: string;
  initialMessage?: string;
};

export function AuthForm({ mode, nextPath, initialMessage }: AuthFormProps) {
  const router = useRouter();
  const [message, setMessage] = useState(initialMessage ?? "");
  const [isError, setIsError] = useState(Boolean(initialMessage));
  const [isLoading, setIsLoading] = useState(false);
  const configured = isSupabaseConfigured();
  const isLogin = mode === "login";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured) {
      setIsError(true);
      setMessage("Supabase credentials have not been added yet. Copy .env.example to .env.local and replace both placeholder values.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const fullName = String(formData.get("fullName") ?? "");
    setMessage("");
    setIsLoading(true);

    try {
      const supabase = createClient();

      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(nextPath);
        router.refresh();
        return;
      }

      const callbackUrl = new URL("/auth/callback", window.location.origin);
      callbackUrl.searchParams.set("next", nextPath);
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName }, emailRedirectTo: callbackUrl.toString() },
      });
      if (error) throw error;

      if (data.session) {
        router.replace(nextPath);
        router.refresh();
        return;
      }

      setIsError(false);
      setMessage("Check your email to confirm your account, then return here to sign in.");
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "Authentication could not be completed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {!configured && <p className="auth-configuration" role="status">Supabase is awaiting project credentials. The interface is connected and will activate when the two public values in <code>.env.local</code> are set.</p>}
      {!isLogin && <label className="input-field">Full name <input name="fullName" autoComplete="name" required placeholder="Your name" /></label>}
      <label className="input-field">Email address <input name="email" type="email" autoComplete="email" required placeholder="name@company.com" /></label>
      <label className="input-field">Password <input name="password" type="password" autoComplete={isLogin ? "current-password" : "new-password"} minLength={8} required placeholder="At least 8 characters" /></label>
      {isLogin && <p className="auth-help">Password reset will be enabled with the full account-management stage.</p>}
      {message && <p className={isError ? "auth-message auth-message-error" : "auth-message"} role="status">{message}</p>}
      <button className="button button-primary auth-submit" type="submit" disabled={isLoading}>{isLoading ? "Working…" : isLogin ? "Log in" : "Create account"} <ArrowIcon /></button>
      <p className="auth-switch">{isLogin ? "New to TerraScope?" : "Already have an account?"} <Link href={isLogin ? `/register?next=${encodeURIComponent(nextPath)}` : `/login?next=${encodeURIComponent(nextPath)}`}>{isLogin ? "Register" : "Log in"}</Link></p>
    </form>
  );
}

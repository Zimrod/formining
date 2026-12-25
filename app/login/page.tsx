
import { Suspense } from "react";
import { AuthPage } from "@/components/auth/auth-page";

type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

function safeNext(value: string | undefined) {
  return value?.startsWith("/") && !value.startsWith("//")
    ? value
    : "/mining-landing";
}

async function LoginPageContent({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const query = await searchParams;

  const authStatus = firstValue(query.auth);

  const message =
    authStatus === "configuration-required"
      ? "Supabase is not configured yet. Add the two public environment values before confirming an account."
      : authStatus === "callback-failed"
        ? "The confirmation link could not be completed. Request a new confirmation email and try again."
        : undefined;

  return (
    <AuthPage
      mode="login"
      nextPath={safeNext(firstValue(query.next))}
      message={message}
    />
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p>Loading sign in...</p>
        </div>
      }
    >
      <LoginPageContent searchParams={searchParams} />
    </Suspense>
  );
}

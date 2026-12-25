// app/register/page.tsx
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

async function RegisterPageContent({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const query = await searchParams;

  return (
    <AuthPage
      mode="register"
      nextPath={safeNext(firstValue(query.next))}
    />
  );
}

export default function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p>Loading registration...</p>
        </div>
      }
    >
      <RegisterPageContent searchParams={searchParams} />
    </Suspense>
  );
}

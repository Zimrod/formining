import { AuthPage } from "@/components/auth/auth-page";

type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined) { return typeof value === "string" ? value : undefined; }
function safeNext(value: string | undefined) { return value?.startsWith("/") && !value.startsWith("//") ? value : "/mining-landing"; }

export default async function RegisterPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const query = await searchParams;
  return <AuthPage mode="register" nextPath={safeNext(firstValue(query.next))} />;
}

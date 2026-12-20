import { redirect } from "next/navigation";
import LoginForm from "@/components/auth/LoginForm";
import { getCurrentUserId } from "@/util/authServer";

// Depends on who is signed in, so it is rendered on every request.
export const dynamic = "force-dynamic";

// A repeated parameter (?from=a&from=b) arrives as an array: keep only text.
const text = (value: string | string[] | undefined) => (typeof value === "string" ? value : null);

type Props = { searchParams: Record<string, string | string[] | undefined> };

export default async function LoginPage({ searchParams }: Props) {
  const from = text(searchParams.from);
  const userId = await getCurrentUserId();
  if (userId) redirect(from === "cart" ? "/cart" : `/profile/${userId}`);

  return <LoginForm from={from} error={text(searchParams.error)} />;
}

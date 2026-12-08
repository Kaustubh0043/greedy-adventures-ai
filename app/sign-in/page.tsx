import type { Metadata } from "next";
import AuthForm from "../auth/AuthForm";

export const metadata: Metadata = {
  title: "Sign in | Greedy Adventures",
  description: "See all your booking requests in one place.",
};

export default async function SignIn({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const params = await searchParams;
  const next = Array.isArray(params.next) ? params.next[0] : params.next;
  return (
    <main className="auth-main">
      <div className="auth-card">
        <h1>Sign in</h1>
        <p className="auth-sub">See all your bookings in one place.</p>
        <AuthForm mode="signin" next={next} />
      </div>
    </main>
  );
}

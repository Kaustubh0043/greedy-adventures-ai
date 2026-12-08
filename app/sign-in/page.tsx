import type { Metadata } from "next";
import AuthForm from "../auth/AuthForm";

export const metadata: Metadata = {
  title: "Sign in | Greedy Adventures",
  description: "See all your booking requests in one place.",
};

/**
 * Only known callback codes are translated. Arbitrary `notice` values from the
 * query string are ignored so a crafted link cannot put words in the site's
 * mouth on a page that asks for credentials.
 */
const notices: Record<string, string> = {
  "link-expired":
    "That sign-in link has expired or was already used. Request a new one, or sign in with Google.",
  "oauth-failed":
    "Google sign-in did not finish. Try again, or use email and password.",
  "authentication-unavailable":
    "Authentication is not configured in this build.",
};

export default async function SignIn({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[]; notice?: string | string[] }>;
}) {
  const params = await searchParams;
  const next = Array.isArray(params.next) ? params.next[0] : params.next;
  const noticeCode = Array.isArray(params.notice)
    ? params.notice[0]
    : params.notice;
  const notice = noticeCode ? notices[noticeCode] : undefined;
  return (
    <main className="auth-main">
      <div className="auth-card">
        <h1>Sign in</h1>
        <p className="auth-sub">See all your bookings in one place.</p>
        <AuthForm mode="signin" next={next} initialNotice={notice} />
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "My account | Greedy Adventures",
};

export default async function AccountPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="page-narrow">
        <p className="eyebrow">My account</p>
        <h1>Account unavailable</h1>
        <p className="page-lead">
          Supabase Auth is not configured in this build. Add the variables from{" "}
          <code>.env.example</code> and restart the app to enable accounts.
        </p>
        <Link className="btn btn-dark" href="/">
          Back to the homepage
        </Link>
      </main>
    );
  }

  const { supabase, user } = await currentUser();
  if (!supabase || !user) redirect("/sign-in?next=/account");

  const name =
    (typeof user.user_metadata?.full_name === "string" &&
      user.user_metadata.full_name.trim()) ||
    user.email?.split("@")[0] ||
    "Guest";
  const initial = name.slice(0, 1).toUpperCase();

  return (
    <main className="account-page">
      <p className="eyebrow">My account</p>
      <h1 className="page-title">Your account</h1>
      <div className="account-grid">
        <section className="account-card">
          <div className="account-who">
            <span className="account-avatar" aria-hidden>
              {initial}
            </span>
            <div>
              <strong>{name}</strong>
              <span>{user.email}</span>
            </div>
          </div>
          <dl className="account-facts">
            <div>
              <dt>Email status</dt>
              <dd>
                {user.email_confirmed_at ? "Confirmed" : "Awaiting confirmation"}
              </dd>
            </div>
            <div>
              <dt>Sign-in method</dt>
              <dd>{user.app_metadata?.provider || "Email and password"}</dd>
            </div>
          </dl>
          <div className="account-actions">
            <Link className="btn btn-dark" href="/bookings">
              My bookings
            </Link>
            <form action="/auth/signout" method="post">
              <button className="btn btn-light">Sign out</button>
            </form>
          </div>
        </section>
        <aside className="account-help">
          <h2>Booking requests</h2>
          <p>
            A request is saved only after you review and confirm it in the
            concierge. The operator still has to confirm availability and
            eligibility.
          </p>
          <p>
            This account belongs to the independent assignment database, not to
            the live Greedy Adventures website.
          </p>
        </aside>
      </div>
    </main>
  );
}

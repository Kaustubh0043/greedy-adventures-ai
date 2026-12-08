import type { Metadata } from "next";
import AuthForm from "../auth/AuthForm";

export const metadata: Metadata = {
  title: "Create account | Greedy Adventures",
  description: "One account for every Greedy Adventures booking request.",
};

export default function SignUp() {
  return (
    <main className="auth-main">
      <div className="auth-card">
        <h1>Create account</h1>
        <p className="auth-sub">
          One account for every Greedy Adventures booking.
        </p>
        <AuthForm mode="signup" />
      </div>
    </main>
  );
}

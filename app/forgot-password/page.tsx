import type { Metadata } from "next";
import AuthForm from "../auth/AuthForm";

export const metadata: Metadata = {
  title: "Forgot password | Greedy Adventures",
};

export default function ForgotPassword() {
  return (
    <main className="auth-main">
      <div className="auth-card">
        <h1>Forgot password</h1>
        <p className="auth-sub">
          We&apos;ll email you a link to choose a new one.
        </p>
        <AuthForm mode="forgot" />
      </div>
    </main>
  );
}

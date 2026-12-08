import type { Metadata } from "next";
import AuthForm from "../auth/AuthForm";

export const metadata: Metadata = {
  title: "Reset password | Greedy Adventures",
};

export default function ResetPassword() {
  return (
    <main className="auth-main">
      <div className="auth-card">
        <h1>Choose a new password</h1>
        <p className="auth-sub">
          Open this page from the reset link in your email, then choose a new
          password.
        </p>
        <AuthForm mode="reset" />
      </div>
    </main>
  );
}

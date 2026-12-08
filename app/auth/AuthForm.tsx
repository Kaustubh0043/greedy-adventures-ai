"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/browser";
import {
  googleAuthEnabled,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import { safeNext } from "@/lib/validation/next";

type Mode = "signin" | "signup" | "forgot" | "reset";

const copy: Record<Mode, { button: string; heading: string }> = {
  signin: { button: "Sign in", heading: "Sign in" },
  signup: { button: "Create account", heading: "Create account" },
  forgot: { button: "Email me a reset link", heading: "Forgot password" },
  reset: { button: "Choose a new password", heading: "Choose a new password" },
};

export default function AuthForm({
  mode,
  next,
  initialNotice,
}: {
  mode: Mode;
  next?: string;
  initialNotice?: string;
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(initialNotice ?? "");
  const configured = isSupabaseConfigured();

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    const supabase = supabaseBrowser();
    if (!supabase) {
      setError("Authentication is not configured for this local build.");
      return;
    }
    if (mode === "signup" && name.trim().length < 2) {
      setError("Enter the name you want on your account.");
      return;
    }
    if ((mode === "signup" || mode === "reset") && password !== confirm) {
      setError("The two passwords do not match.");
      return;
    }
    if (password && password.length < 8) {
      setError("Use at least 8 characters for your password.");
      return;
    }

    setBusy(true);
    try {
      if (mode === "signin") {
        const { error: signInError } =
          await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });
        if (signInError) throw signInError;
        router.replace(safeNext(next));
        router.refresh();
        return;
      }

      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: name.trim() },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/account`,
          },
        });
        if (signUpError) throw signUpError;
        if (data.session) {
          router.replace("/account");
          router.refresh();
          return;
        }
        setNotice(
          `Check ${email.trim()} for a confirmation link. You can sign in after confirming your address.`,
        );
        return;
      }

      if (mode === "forgot") {
        const { error: resetError } =
          await supabase.auth.resetPasswordForEmail(email.trim(), {
            redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
          });
        if (resetError) throw resetError;
        setNotice(
          `If an account exists for ${email.trim()}, a reset link is on its way.`,
        );
        return;
      }

      const { error: updateError } = await supabase.auth.updateUser({
        password,
      });
      if (updateError) throw updateError;
      setNotice("Your password has been updated.");
      router.replace("/account");
      router.refresh();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Something interrupted the request. Try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    const supabase = supabaseBrowser();
    if (!supabase) return;
    setError("");
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(
          safeNext(next),
        )}`,
      },
    });
    if (oauthError)
      setError(
        "Google sign-in could not start. Check that the provider is enabled in Supabase.",
      );
  }

  return (
    <>
      {!configured && (
        <div className="auth-note" role="status">
          <strong>Authentication is not configured in this build.</strong>
          <span>
            Add <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and the server keys from{" "}
            <code>.env.example</code>, then restart the app.
          </span>
        </div>
      )}

      {(mode === "signin" || mode === "signup") && googleAuthEnabled && (
        <>
          <button
            type="button"
            className="btn btn-light google-btn"
            onClick={() => void google()}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7Z" />
              <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9h-4v3.1A12 12 0 0 0 12 24Z" />
              <path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.9l4-3.1Z" />
              <path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4A12 12 0 0 0 1.4 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8Z" />
            </svg>
            <span>Continue with Google</span>
          </button>
          <div className="auth-divider">or with email</div>
        </>
      )}

      <form className="auth-form" onSubmit={submit} noValidate>
        {mode === "signup" && (
          <label className="field">
            <span>Full name</span>
            <input
              autoComplete="name"
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
        )}
        {mode !== "reset" && (
          <label className="field">
            <span>Email address</span>
            <input
              type="email"
              inputMode="email"
              autoComplete="email"
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
        )}
        {mode !== "forgot" && (
          <label className="field">
            <span>{mode === "reset" ? "New password" : "Password"}</span>
            <input
              type="password"
              autoComplete={
                mode === "signin" ? "current-password" : "new-password"
              }
              minLength={8}
              maxLength={128}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
        )}
        {(mode === "signup" || mode === "reset") && (
          <label className="field">
            <span>Confirm password</span>
            <input
              type="password"
              autoComplete="new-password"
              minLength={8}
              maxLength={128}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </label>
        )}

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        {notice && (
          <p className="form-notice" role="status">
            {notice}
          </p>
        )}

        <button className="btn btn-dark auth-submit" disabled={busy || !configured}>
          {busy ? "Working…" : copy[mode].button}
        </button>
      </form>

      {(mode === "signin" || mode === "signup") && !googleAuthEnabled && (
        <p className="auth-hint">
          Google sign-in is not configured for this local build. Email and
          password sign-in uses Supabase Auth.
        </p>
      )}

      <div className="auth-links">
        {mode === "signin" && (
          <>
            <Link href="/forgot-password">Forgot your password?</Link>
            <span>
              New here? <Link href="/sign-up">Create an account</Link>
            </span>
          </>
        )}
        {mode === "signup" && (
          <span>
            Already have an account? <Link href="/sign-in">Sign in</Link>
          </span>
        )}
        {mode === "forgot" && (
          <span>
            Remembered it? <Link href="/sign-in">Sign in</Link>
          </span>
        )}
        {mode === "reset" && (
          <span>
            You can also <Link href="/sign-in">sign in</Link> instead.
          </span>
        )}
      </div>

      {mode !== "forgot" && mode !== "reset" && (
        <p className="auth-fine">
          By continuing you agree to the{" "}
          <Link href="/terms">terms</Link> and{" "}
          <Link href="/privacy">privacy policy</Link>. This is an independent
          assignment build, not the live Greedy Adventures account system.
        </p>
      )}
    </>
  );
}

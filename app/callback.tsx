"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { interests } from "@/content/verified/catalog";

const countries = [
  { code: "IN", name: "India", dial: "+91" },
  { code: "TH", name: "Thailand", dial: "+66" },
  { code: "AE", name: "United Arab Emirates", dial: "+971" },
  { code: "NP", name: "Nepal", dial: "+977" },
  { code: "ID", name: "Indonesia", dial: "+62" },
  { code: "GB", name: "United Kingdom", dial: "+44" },
  { code: "US", name: "United States", dial: "+1" },
  { code: "CA", name: "Canada", dial: "+1" },
  { code: "AU", name: "Australia", dial: "+61" },
  { code: "SG", name: "Singapore", dial: "+65" },
  { code: "MY", name: "Malaysia", dial: "+60" },
  { code: "DE", name: "Germany", dial: "+49" },
  { code: "FR", name: "France", dial: "+33" },
  { code: "RU", name: "Russia", dial: "+7" },
];

const flagArt: Record<string, string> = {
  IN: "/media/flags/in.svg",
  TH: "/media/flags/th.svg",
  AE: "/media/flags/ae.svg",
  NP: "/media/flags/np.svg",
  ID: "/media/flags/id.svg",
  RU: "/media/flags/ru.svg",
};

export function OpenCallback({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("open-callback"))}
    >
      {children}
    </button>
  );
}

export default function CallbackWidget() {
  const dialog = useRef<HTMLDialogElement>(null);
  const phone = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState(countries[0]);
  const [phoneValue, setPhoneValue] = useState("");
  const [interest, setInterest] = useState("Not sure yet");
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ reference: string; message: string } | null>(
    null,
  );

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("open-callback", show);
    return () => window.removeEventListener("open-callback", show);
  }, []);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) {
      node.showModal();
      requestAnimationFrame(() => phone.current?.focus());
    } else if (!open && node.open) {
      node.close();
    }
  }, [open]);

  function resetDraft() {
    setError("");
    setDone(null);
    setPhoneValue("");
    setQuestion("");
    setInterest("Not sure yet");
    setCountry(countries[0]);
  }

  function close() {
    setOpen(false);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const digits = phoneValue.replace(/\D/g, "");
    if (digits.length < 5) {
      setError("Enter a phone number we can call.");
      return;
    }
    if (digits.length > 15) {
      setError("That phone number looks too long.");
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          country: country.code,
          dial: country.dial,
          phone: phoneValue,
          interest,
          question,
          consent: true,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw Error(data.error || "Could not save the request.");
      setDone({
        reference: String(data.reference || ""),
        message: data.message,
      });
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Could not save the request.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <dialog
        ref={dialog}
        className="contact-dlg"
        aria-labelledby="contactTitle"
        onClose={() => {
          setOpen(false);
          resetDraft();
        }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <button
          type="button"
          className="cd-close"
          aria-label="Close"
          onClick={close}
        >
          <X />
        </button>

        {done ? (
          <div className="cd-done" role="status">
            <span className="cd-done-tick">
              <Check />
            </span>
            <h2 id="contactTitle">Request saved</h2>
            <p>{done.message}</p>
            {done.reference && (
              <p className="cd-ref">
                Demo reference <code>{done.reference.slice(0, 8)}</code>
              </p>
            )}
            <button type="button" className="btn btn-dark" onClick={close}>
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 id="contactTitle">Request a call back</h2>
            <p className="cd-sub">
              Leave your number and we&apos;ll call you back to answer your
              questions.
            </p>
            <p className="cd-demo">
              Demo only: this request is stored in this assignment&apos;s
              database. It is not sent to Greedy Adventures and no employee has
              received it.
            </p>

            <form className="cd-form" onSubmit={submit} noValidate>
              <div className="cd-field">
                <label htmlFor="callback-phone">Phone number</label>
                <div className="phone">
                  <span className="phone-cc">
                    <span className="phone-flag" aria-hidden>
                      {flagArt[country.code] ? (
                        <img src={flagArt[country.code]} alt="" />
                      ) : (
                        country.code
                      )}
                    </span>
                    <span>{country.dial}</span>
                    <select
                      aria-label="Country calling code"
                      value={country.code}
                      onChange={(event) => {
                        const next = countries.find(
                          (item) => item.code === event.target.value,
                        );
                        if (next) setCountry(next);
                      }}
                    >
                      {countries.map((item) => (
                        <option key={item.code} value={item.code}>
                          {item.name} ({item.dial})
                        </option>
                      ))}
                    </select>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                  <input
                    ref={phone}
                    id="callback-phone"
                    type="tel"
                    name="phone"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Phone number"
                    maxLength={24}
                    value={phoneValue}
                    onChange={(event) => setPhoneValue(event.target.value)}
                    required
                  />
                </div>
              </div>

              <label className="cd-field">
                <span>
                  Interested in <em>(optional)</em>
                </span>
                <select
                  value={interest}
                  onChange={(event) => setInterest(event.target.value)}
                >
                  {interests.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>

              <label className="cd-field">
                <span>
                  Your question <em>(optional)</em>
                </span>
                <textarea
                  name="question"
                  rows={3}
                  maxLength={1000}
                  placeholder="e.g. Is there an age or weight limit?"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                />
              </label>

              {error && (
                <p className="cd-error" role="alert">
                  {error}
                </p>
              )}

              <button className="btn btn-dark cd-send" disabled={busy}>
                {busy ? "Saving…" : "Request a call back"}
              </button>
              <p className="cd-fine">
                We use your details only to get back to you. See our{" "}
                <Link href="/privacy" onClick={close}>
                  Privacy policy
                </Link>
                .
              </p>
            </form>
          </>
        )}
      </dialog>

      <button
        type="button"
        className="fab"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" />
          <rect x="3.5" y="13" width="4" height="6" rx="1.6" />
          <rect x="16.5" y="13" width="4" height="6" rx="1.6" />
          <path d="M18.5 19v.3a2.2 2.2 0 0 1-2.2 2.2H13" />
        </svg>
        <span>Contact us</span>
      </button>
    </>
  );
}

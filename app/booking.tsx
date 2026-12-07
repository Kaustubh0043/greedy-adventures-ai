"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { money, type Package } from "@/content/verified/catalog";
export default function Booking({ p }: { p: Package }) {
  const [draft, setDraft] = useState({ date: "", name: "", email: "" }),
    [key, setKey] = useState(""),
    [review, setReview] = useState(false),
    [busy, setBusy] = useState(false),
    [reference, setReference] = useState(""),
    [error, setError] = useState("");
  async function confirm() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...draft,
          key,
          packageId: p.id,
          confirmed: true,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.reference)
        throw Error(data.error || "Please retry.");
      setReference(data.reference);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Connection interrupted.");
    } finally {
      setBusy(false);
    }
  }
  if (reference)
    return (
      <section role="status">
        <Check className="check" />
        <h3>Request saved</h3>
        <p>Reference {reference}</p>
        <p>Your preferred date still needs confirmation from the operator.</p>
      </section>
    );
  if (review)
    return (
      <section>
        <h3>Review your request</h3>
        <p>
          {p.name} · {p.tier} · {p.place}
          <br />
          {money(p)} per person
          <br />
          {draft.date}
          <br />
          {draft.name}
          <br />
          {draft.email}
        </p>
        <p>
          This submits a booking request. The operator must confirm
          availability.
        </p>
        <button disabled={busy} onClick={confirm}>
          {busy ? "Saving…" : "Confirm booking request"}
        </button>{" "}
        <button
          disabled={busy}
          onClick={() => {
            setReview(false);
            setError("");
          }}
        >
          Edit
        </button>
        {error && <p role="alert">{error}</p>}
      </section>
    );
  return (
    <form
      className="booking"
      onSubmit={(e) => {
        e.preventDefault();
        if (!key) setKey(crypto.randomUUID());
        setReview(true);
      }}
    >
      <h3>Plan your {p.place} jump</h3>
      {(["date", "name", "email"] as const).map((field) => (
        <label key={field}>
          {{ date: "Preferred date", name: "Name", email: "Email" }[field]}
          <input
            type={field === "name" ? "text" : field}
            required
            min={
              field === "date"
                ? new Date().toISOString().slice(0, 10)
                : undefined
            }
            maxLength={field === "name" ? 100 : 254}
            value={draft[field]}
            onChange={(e) => {
              setKey("");
              setDraft({ ...draft, [field]: e.target.value });
            }}
          />
        </label>
      ))}
      <button>Review request</button>
    </form>
  );
}

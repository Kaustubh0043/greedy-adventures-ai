"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { money, type Package } from "@/content/verified/catalog";

export default function Booking({ p }: { p: Package }) {
  const [draft, setDraft] = useState({ date: "", name: "", email: "" });
  const [key, setKey] = useState("");
  const [review, setReview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState("");
  const [attached, setAttached] = useState(false);
  const [error, setError] = useState("");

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
      setAttached(Boolean(data.attachedToAccount));
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Connection interrupted.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (reference)
    return (
      <section className="booking-done" role="status">
        <span className="booking-tick">
          <Check />
        </span>
        <h3>Booking request saved</h3>
        <p>
          Reference <code>{reference.slice(0, 8)}</code>
        </p>
        <p>
          Your preferred date still needs confirmation from the operator. No
          slot is reserved and no payment has been taken.
        </p>
        <p>
          {attached
            ? "This request is attached to your account and appears in My bookings."
            : "Sign in before requesting to keep it in My bookings. This request is stored in the assignment database only."}
        </p>
      </section>
    );

  if (review)
    return (
      <section className="booking-review">
        <h3>Review your request</h3>
        <dl>
          <div>
            <dt>Package</dt>
            <dd>
              {p.name} · {p.tier}
            </dd>
          </div>
          <div>
            <dt>Destination</dt>
            <dd>{p.place}</dd>
          </div>
          <div>
            <dt>Price shown</dt>
            <dd>{money(p)} per person</dd>
          </div>
          <div>
            <dt>Preferred date</dt>
            <dd>{draft.date}</dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>
              {draft.name}
              <br />
              {draft.email}
            </dd>
          </div>
        </dl>
        <p className="booking-note">
          This sends a booking <strong>request</strong> for a preferred date.
          The operator must confirm availability. Nothing is charged here.
        </p>
        <div className="booking-actions">
          <button
            type="button"
            className="btn btn-dark"
            disabled={busy}
            onClick={confirm}
          >
            {busy ? "Saving…" : "Confirm booking request"}
          </button>
          <button
            type="button"
            className="btn btn-light"
            disabled={busy}
            onClick={() => {
              setReview(false);
              setError("");
            }}
          >
            Edit
          </button>
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </section>
    );

  return (
    <form
      className="booking"
      onSubmit={(event) => {
        event.preventDefault();
        if (!key) setKey(crypto.randomUUID());
        setReview(true);
      }}
    >
      <h3>Plan your {p.place} jump</h3>
      <p className="booking-intro">
        {p.name} · {p.tier} · {money(p)} per person
      </p>
      <label>
        <span>Preferred date</span>
        <input
          type="date"
          required
          min={new Date().toISOString().slice(0, 10)}
          value={draft.date}
          onChange={(e) => {
            setKey("");
            setDraft({ ...draft, date: e.target.value });
          }}
        />
      </label>
      <label>
        <span>Name</span>
        <input
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          value={draft.name}
          onChange={(e) => {
            setKey("");
            setDraft({ ...draft, name: e.target.value });
          }}
        />
      </label>
      <label>
        <span>Email</span>
        <input
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          value={draft.email}
          onChange={(e) => {
            setKey("");
            setDraft({ ...draft, email: e.target.value });
          }}
        />
      </label>
      <button className="btn btn-dark">Review request</button>
      <p className="booking-fine">
        You will review the details before anything is saved.
      </p>
    </form>
  );
}

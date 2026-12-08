"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CancelRequest({
  id,
  alreadyRequested,
}: {
  id: string;
  alreadyRequested: boolean;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  if (alreadyRequested)
    return (
      <p className="cancel-state">
        Cancellation request recorded. The demo has not cancelled a real
        reservation.
      </p>
    );

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/bookings/${id}/cancel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note }),
      });
      const data = await response.json();
      if (!response.ok) throw Error(data.error || "Could not save the request.");
      setMessage(data.message);
      router.refresh();
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Could not save the request.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (message)
    return (
      <p className="cancel-state" role="status">
        {message}
      </p>
    );

  if (!open)
    return (
      <button className="link-button" onClick={() => setOpen(true)}>
        Request cancellation
      </button>
    );

  return (
    <form className="cancel-form" onSubmit={submit}>
      <label>
        <span>Reason / note (optional)</span>
        <textarea
          rows={2}
          maxLength={500}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </label>
      <div className="cancel-form-actions">
        <button className="btn btn-dark" disabled={busy}>
          {busy ? "Saving…" : "Send cancellation request"}
        </button>
        <button
          type="button"
          className="btn btn-light"
          onClick={() => setOpen(false)}
          disabled={busy}
        >
          Keep booking
        </button>
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { packages } from "@/content/verified/catalog";
import CancelRequest from "./CancelRequest";

export const metadata: Metadata = {
  title: "My bookings | Greedy Adventures",
};

type Row = {
  id: string;
  package_id: string;
  price: number;
  currency: string;
  requested_date: string;
  status: string;
  cancellation_requested_at: string | null;
  created_at: string;
};

const labels: Record<string, string> = {
  requested: "Requested",
  confirmed: "Confirmed",
  declined: "Declined",
  cancelled: "Cancelled",
};

function formatMoney(value: number, currency: string) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(value: string) {
  const date = new Date(value + (value.length === 10 ? "T00:00:00" : ""));
  return Number.isNaN(date.valueOf())
    ? value
    : date.toLocaleDateString("en", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
}

export default async function BookingsPage() {
  if (!isSupabaseConfigured())
    return (
      <main className="page-narrow">
        <p className="eyebrow">My bookings</p>
        <h1>Bookings unavailable</h1>
        <p className="page-lead">
          Supabase is not configured in this build, so there is no account
          database to read.
        </p>
        <Link className="btn btn-dark" href="/">
          Back to the homepage
        </Link>
      </main>
    );

  const { supabase, user } = await currentUser();
  if (!supabase || !user) redirect("/sign-in?next=/bookings");

  const { data, error } = await supabase
    .from("booking_requests")
    .select(
      "id,package_id,price,currency,requested_date,status,cancellation_requested_at,created_at",
    )
    .order("created_at", { ascending: false });

  const rows = (data as Row[] | null) || [];

  return (
    <main className="bookings-page">
      <p className="eyebrow">My bookings</p>
      <div className="bookings-head">
        <h1 className="page-title">Your booking requests</h1>
        <Link className="btn btn-light" href="/">
          Browse jumps
        </Link>
      </div>
      <p className="page-lead">
        These are requests saved in this assignment&apos;s database. They are not
        reservations: a slot is only held once the operator confirms
        availability.
      </p>

      {error && (
        <p className="form-error" role="alert">
          The booking table could not be read. Check that the database
          migrations have been applied.
        </p>
      )}

      {!error && rows.length === 0 && (
        <div className="empty-state">
          <h2>No booking requests yet</h2>
          <p>
            Ask the concierge to help you choose a jump, then review and confirm
            a preferred date. Signed-in requests appear here.
          </p>
          <Link className="btn btn-dark" href="/">
            Find your first jump
          </Link>
        </div>
      )}

      {rows.length > 0 && (
        <ul className="booking-list">
          {rows.map((row) => {
            const pkg = packages.find((item) => item.id === row.package_id);
            return (
              <li className="booking-card" key={row.id}>
                <div className="booking-main">
                  <span className={`status status-${row.status}`}>
                    {labels[row.status] || row.status}
                  </span>
                  <h2>{pkg?.name || row.package_id}</h2>
                  <p className="booking-place">
                    {pkg?.place || "Destination"}
                    {pkg ? ` · ${pkg.tier}` : ""}
                  </p>
                  <dl className="booking-facts">
                    <div>
                      <dt>Preferred date</dt>
                      <dd>{formatDate(row.requested_date)}</dd>
                    </div>
                    <div>
                      <dt>Price shown</dt>
                      <dd>
                        {formatMoney(row.price, row.currency)} per person
                      </dd>
                    </div>
                    <div>
                      <dt>Requested</dt>
                      <dd>{formatDate(row.created_at.slice(0, 10))}</dd>
                    </div>
                  </dl>
                  <CancelRequest
                    id={row.id}
                    alreadyRequested={Boolean(row.cancellation_requested_at)}
                  />
                </div>
                <div className="booking-side">
                  <p>
                    Reference
                    <br />
                    <code>{row.id.slice(0, 8)}</code>
                  </p>
                  {pkg && (
                    <a
                      className="booking-source"
                      href={pkg.source}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Official package page ↗
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <p className="demo-fine">
        Demo data only. Do not treat these records as Greedy Adventures
        confirmations, payments or live inventory.
      </p>
    </main>
  );
}

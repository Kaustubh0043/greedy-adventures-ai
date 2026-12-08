import "server-only";
import type { z } from "zod";
import { booking } from "@/lib/booking/request";
import { packages } from "@/content/verified/catalog";
export async function save(
  input: z.infer<typeof booking>,
  userId?: string | null,
) {
  const token = process.env.SUPABASE_SERVICE_ROLE_KEY,
    base =
      process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  if (!base || !token) throw Error("Storage unavailable");
  const url = new URL("/rest/v1/booking_requests", base);
  // New-format secret keys (sb_secret_…) must not be sent as a Bearer token;
  // GoTrue rejects them and PostgREST only needs the apikey header. Legacy
  // service_role JWTs still require the Bearer form.
  const headers: Record<string, string> = {
    apikey: token,
    "Content-Type": "application/json",
    Prefer: "resolution=ignore-duplicates,return=minimal",
  };
  if (!token.startsWith("sb_secret_"))
    headers.Authorization = "Bearer " + token;
  const p = packages.find((item) => item.id === input.packageId)!;
  url.searchParams.set("on_conflict", "idempotency_key");
  const write = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({
      idempotency_key: input.key,
      package_id: p.id,
      price: p.price,
      currency: p.currency,
      requested_date: input.date,
      contact_name: input.name,
      contact_email: input.email,
      confirmed: true,
      user_id: userId ?? null,
    }),
  });
  if (!write.ok) throw Error("Write failed");
  url.search = "";
  url.searchParams.set(
    "select",
    "id,requested_date,contact_name,contact_email,package_id",
  );
  url.searchParams.set("idempotency_key", "eq." + input.key);
  const read = await fetch(url, { headers, cache: "no-store" });
  if (!read.ok) throw Error("Read failed");
  const [row] = await read.json();
  if (!row) throw Error("Reference unavailable");
  if (
    row.requested_date !== input.date ||
    row.contact_name !== input.name ||
    row.contact_email !== input.email ||
    row.package_id !== p.id
  )
    return null;
  return zUuid(row.id);
}
function zUuid(id: unknown) {
  if (typeof id !== "string" || !id.length) throw Error("Invalid reference");
  return id;
}

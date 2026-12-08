import { z } from "zod";
import { currentUser } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

const note = z
  .object({ note: z.string().trim().max(500).optional() })
  .catch({ note: "" });

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success)
    return Response.json({ error: "Unknown booking." }, { status: 404 });

  const { supabase, user } = await currentUser();
  if (!supabase || !user)
    return Response.json(
      { error: "Sign in to manage this booking request." },
      { status: 401 },
    );

  // Ownership is read through the user's session. RLS also restricts which
  // rows the browser-facing client can see at all.
  const { data: row, error: readError } = await supabase
    .from("booking_requests")
    .select("id,cancellation_requested_at")
    .eq("id", id)
    .maybeSingle();
  if (readError)
    return Response.json({ error: "Booking lookup failed." }, { status: 503 });
  if (!row)
    return Response.json({ error: "Unknown booking." }, { status: 404 });
  if (row.cancellation_requested_at)
    return Response.json({
      alreadyRequested: true,
      message: "A cancellation request is already recorded for this booking.",
    });

  const body = note.parse(await req.json().catch(() => ({})));
  const admin = supabaseAdmin();
  if (!admin)
    return Response.json(
      { error: "The demo database is not configured." },
      { status: 503 },
    );

  const { error } = await admin
    .from("booking_requests")
    .update({
      cancellation_requested_at: new Date().toISOString(),
      cancellation_note: body.note || null,
    })
    .eq("id", id)
    .is("cancellation_requested_at", null);
  if (error)
    return Response.json({ error: "Could not save the request." }, { status: 503 });

  return Response.json({
    requested: true,
    demoSaved: true,
    message:
      "Cancellation request recorded in this assignment's database. It does not cancel a real Greedy Adventures reservation or trigger a refund.",
  });
}

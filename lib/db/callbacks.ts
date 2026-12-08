import "server-only";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { formatDialPhone, type CallbackRequest } from "@/lib/validation/callback";

/**
 * Stores a demonstration callback request in this assignment's own Supabase
 * project. Nothing is sent to the real Greedy Adventures backend or team.
 */
export async function saveCallback(
  input: CallbackRequest,
  meta: { userAgent?: string | null },
) {
  const admin = supabaseAdmin();
  if (!admin) throw Error("Callback storage is not configured");
  const { data, error } = await admin
    .from("callback_requests")
    .insert({
      country: input.country,
      dial_code: input.dial,
      phone: formatDialPhone(input),
      interest: input.interest || "Not sure yet",
      question: input.question || null,
      user_agent: meta.userAgent?.slice(0, 300) || null,
      delivery_status: "demo_only",
    })
    .select("id")
    .single();
  if (error || !data?.id) throw Error("Callback storage failed");
  return String(data.id);
}

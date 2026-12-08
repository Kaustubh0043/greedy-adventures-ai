import { booking } from "@/lib/booking/request";
import { save } from "@/lib/db/save";
import { currentUser } from "@/lib/supabase/server";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const limited = rateLimit("booking:" + clientKey(req), 6, 60_000);
  if (!limited.allowed)
    return Response.json(
      { error: "Too many requests. Try again in a minute." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfter) } },
    );
  const data = booking.safeParse(await req.json().catch(() => null));
  if (!data.success)
    return Response.json(
      { error: "Check your details and confirm the request." },
      { status: 400 },
    );
  try {
    const { user } = await currentUser();
    const reference = await save(data.data, user?.id);
    return reference
      ? Response.json({ reference, attachedToAccount: Boolean(user) })
      : Response.json(
          { error: "This request key was already used." },
          { status: 409 },
        );
  } catch {
    return Response.json(
      {
        error:
          "We could not verify a saved request. Retry with the same details or contact the team.",
      },
      { status: 503 },
    );
  }
}

import { clientKey, rateLimit } from "@/lib/rate-limit";
import { saveCallback } from "@/lib/db/callbacks";
import { callbackRequest } from "@/lib/validation/callback";
import { isStorageConfigured } from "@/lib/supabase/config";

export async function POST(req: Request) {
  const limited = rateLimit("callback:" + clientKey(req), 4, 60_000);
  if (!limited.allowed)
    return Response.json(
      { error: "Too many requests. Try again in a minute." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfter) } },
    );

  const data = callbackRequest.safeParse(await req.json().catch(() => null));
  if (!data.success)
    return Response.json(
      {
        error:
          data.error.issues[0]?.message ||
          "Check your phone number and try again.",
        fields: data.error.flatten().fieldErrors,
      },
      { status: 400 },
    );

  if (!isStorageConfigured())
    return Response.json(
      {
        error:
          "The demo database is not configured in this build, so the callback request was not saved.",
      },
      { status: 503 },
    );

  try {
    const reference = await saveCallback(data.data, {
      userAgent: req.headers.get("user-agent"),
    });
    return Response.json({
      reference,
      demo: true,
      message:
        "Demo request saved in this assignment's local database. It was not sent to Greedy Adventures and no employee has received it.",
    });
  } catch {
    return Response.json(
      {
        error:
          "The demo database could not store the request. Nothing was sent to Greedy Adventures.",
      },
      { status: 503 },
    );
  }
}

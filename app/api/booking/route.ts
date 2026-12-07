import { booking } from "@/lib/booking/request";
import { save } from "@/lib/db/save";
export async function POST(req: Request) {
  const data = booking.safeParse(await req.json().catch(() => null));
  if (!data.success)
    return Response.json(
      { error: "Check your details and confirm the request." },
      { status: 400 },
    );
  try {
    const reference = await save(data.data);
    return reference
      ? Response.json({ reference })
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

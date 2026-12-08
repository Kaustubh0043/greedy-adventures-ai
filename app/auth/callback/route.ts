import { NextResponse, type NextRequest } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { safeNext } from "@/lib/validation/next";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const next = safeNext(url.searchParams.get("next"));
  if (!isSupabaseConfigured())
    return NextResponse.redirect(
      new URL("/sign-in?notice=authentication-unavailable", url),
    );

  const supabase = await supabaseServer();
  if (!supabase) return NextResponse.redirect(new URL("/sign-in", url));

  if (url.searchParams.get("error"))
    return NextResponse.redirect(new URL("/sign-in?notice=oauth-failed", url));

  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error)
      return NextResponse.redirect(
        new URL("/sign-in?notice=link-expired", url),
      );
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: type as
        | "signup"
        | "invite"
        | "magiclink"
        | "recovery"
        | "email_change"
        | "email",
    });
    if (error)
      return NextResponse.redirect(
        new URL("/sign-in?notice=link-expired", url),
      );
  } else {
    return NextResponse.redirect(new URL("/sign-in", url));
  }

  return NextResponse.redirect(new URL(next, url));
}

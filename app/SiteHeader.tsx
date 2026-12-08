import { connection } from "next/server";
import { currentUser } from "@/lib/supabase/server";
import SiteHeaderClient from "./SiteHeaderClient";

export default async function SiteHeader() {
  // The header changes with the session cookie. Mark the route request-time
  // even when Supabase is unconfigured at build time so a later deployment
  // cannot serve a prerendered anonymous header to a signed-in user.
  await connection();
  const { user } = await currentUser();
  return (
    <SiteHeaderClient
      user={
        user
          ? {
              name:
                (typeof user.user_metadata?.full_name === "string" &&
                  user.user_metadata.full_name) ||
                user.email?.split("@")[0] ||
                "Account",
              email: user.email || "",
            }
          : null
      }
    />
  );
}

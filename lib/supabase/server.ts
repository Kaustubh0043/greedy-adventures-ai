import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import {
  isSupabaseConfigured,
  publicUrl,
  supabaseAnonKey,
} from "./config";

/**
 * Cookie-bound Supabase client for Server Components, route handlers and
 * Server Functions. Returns null when the project is not configured so the
 * rest of the site can render a clear "authentication unavailable" state
 * instead of crashing.
 */
export async function supabaseServer() {
  if (!isSupabaseConfigured()) return null;
  const store = await cookies();
  return createServerClient(publicUrl, supabaseAnonKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (items) => {
        try {
          for (const { name, value, options } of items)
            store.set(name, value, options);
        } catch {
          // Server Components cannot write cookies. The proxy refreshes the
          // session before render, so ignoring this here is safe.
        }
      },
    },
  });
}

export async function currentUser() {
  const supabase = await supabaseServer();
  if (!supabase) return { supabase: null, user: null };
  const { data } = await supabase.auth.getUser();
  return { supabase, user: data.user ?? null };
}

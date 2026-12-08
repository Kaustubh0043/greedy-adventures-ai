"use client";
import { createBrowserClient } from "@supabase/ssr";
import {
  isSupabaseConfigured,
  publicUrl,
  supabaseAnonKey,
} from "./config";

/**
 * The browser client must be a singleton so it does not open a new auth
 * listener on every render.
 */
let client: ReturnType<typeof createBrowserClient> | null = null;

export function supabaseBrowser() {
  if (!isSupabaseConfigured()) return null;
  if (!client)
    client = createBrowserClient(publicUrl, supabaseAnonKey, {
      isSingleton: true,
    });
  return client;
}

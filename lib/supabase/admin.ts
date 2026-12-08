import "server-only";
import { createClient } from "@supabase/supabase-js";
import {
  isStorageConfigured,
  publicUrl,
  supabaseServiceKey,
} from "./config";

/**
 * Service-role client used only inside route handlers. It is never exposed to
 * the browser. Every caller must validate ownership or input before writing.
 */
export function supabaseAdmin() {
  if (!isStorageConfigured()) return null;
  return createClient(publicUrl, supabaseServiceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

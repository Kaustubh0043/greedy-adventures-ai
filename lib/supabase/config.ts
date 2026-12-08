export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";

export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

/**
 * The public project URL is also accepted under the server-only names so a
 * deployment that already used the earlier API-only template still works.
 */
export const publicUrl =
  supabaseUrl || process.env.SUPABASE_URL || "";

export const isSupabaseConfigured = () =>
  Boolean(publicUrl && supabaseAnonKey);

export const isStorageConfigured = () =>
  Boolean(
    (process.env.SUPABASE_URL || publicUrl) && supabaseServiceKey,
  );

export const googleAuthEnabled =
  process.env.NEXT_PUBLIC_ENABLE_GOOGLE_AUTH === "true";

"use client";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | undefined;

/** Call from browser event handlers/effects, never at module scope or during static build. */
export function getSupabaseBrowserClient() {
  if (typeof window === "undefined") throw new Error("Supabase browser client requires a browser.");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Set the public Supabase URL and publishable key in .env.local.");
  client ??= createClient(url, key);
  return client;
}
// After provisioning, generate src/types/database.ts and use createClient<Database>.
// Do not invent a database schema merely to satisfy this starter.

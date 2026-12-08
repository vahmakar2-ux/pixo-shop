import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env } from "./env";

let client: SupabaseClient | null = null;

/**
 * Серверный клиент Supabase с service_role ключом.
 * Используется ТОЛЬКО на сервере — ключ никогда не попадает в браузер.
 */
export function getSupabase() {
  if (!client) {
    client = createClient(env.supabaseUrl, env.supabaseServiceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}

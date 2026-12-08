import "server-only";

export const env = {
  supabaseUrl: process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  supabaseServiceKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  storageBucket: process.env.SUPABASE_STORAGE_BUCKET || "product-images",
  adminPasswordHash: process.env.ADMIN_PASSWORD_HASH || "",
  sessionSecret: process.env.ADMIN_SESSION_SECRET || "",
};

/** true — подключена настоящая база Supabase, false — работает демо-режим */
export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseServiceKey);

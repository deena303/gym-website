import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface SupabaseInquiryInsert {
  id: string;
  source: 'contact_form' | 'quick_whatsapp';
  full_name: string;
  phone: string;
  goal: string;
  workout_time: string;
  plan: string;
  message: string;
  delivery_mode: 'cloud_api' | 'whatsapp_handoff';
  created_at: string;
}

let cachedClient: SupabaseClient | null | undefined;

export function getSupabaseServerClient(): SupabaseClient | null {
  if (cachedClient !== undefined) {
    return cachedClient;
  }

  const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL)?.trim();
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY
  )?.trim();

  if (!url || !key) {
    cachedClient = null;
    return null;
  }

  cachedClient = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return cachedClient;
}

export async function insertInquiryToSupabase(
  inquiry: SupabaseInquiryInsert
): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseServerClient();
  if (!client) {
    return { ok: false, error: 'Supabase is not configured' };
  }

  // Insert without .select() so the public INSERT RLS policy works without exposing PII via SELECT
  const { error } = await client.from('inquiries').insert(inquiry);
  if (error) {
    return { ok: false, error: error.message };
  }

  return { ok: true };
}

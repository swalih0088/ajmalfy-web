import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL ||
  import.meta.env.VITE_SUPABASE_URL ||
  'https://thhjblrfzotbwxmvgfil.supabase.co';

const supabaseKey =
  import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_u-5l_SKUVmgFrxOr2YS9jg_irAjp2pI';

export const ADMIN_EMAIL = (
  import.meta.env.VITE_ADMIN_EMAIL || 'eduthooo@gmail.com'
).toLowerCase();

export const ADMIN_SECRET_PATH =
  import.meta.env.VITE_ADMIN_SECRET_PATH || '/ajmal-ctrl-vault';

export const WHATSAPP_NUMBER =
  import.meta.env.VITE_WHATSAPP_NUMBER || '919497600131';

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export function isAdminEmail(email?: string | null): boolean {
  return Boolean(email && email.trim().toLowerCase() === ADMIN_EMAIL);
}

export function getOrCreateVisitorId(): string {
  const key = 'ajmalfy_visitor_id';
  try {
    const existing = localStorage.getItem(key);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(key, generated);
    return generated;
  } catch {
    return `v_${Date.now()}`;
  }
}

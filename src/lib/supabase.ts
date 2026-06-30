import { createClient } from '@supabase/supabase-js';

// Lazy-loaded client initialization to prevent crash-loops during startup if keys are missing
let supabaseClientInstance: ReturnType<typeof createClient> | null = null;

export function getSupabaseClient() {
  if (supabaseClientInstance) {
    return supabaseClientInstance;
  }

  // Next.js uses process.env.NEXT_PUBLIC_*, Vite uses import.meta.env.VITE_*, 
  // and fullstack Express servers use process.env.*. We support fallback matching for all.
  const supabaseUrl = 
    (typeof window !== 'undefined' ? ((import.meta as any).env?.VITE_SUPABASE_URL || (window as any)?.__ENV__?.SUPABASE_URL) : '') || 
    process.env.SUPABASE_URL || 
    process.env.NEXT_PUBLIC_SUPABASE_URL || 
    'https://your-project.supabase.co'; // Fallback to prevent crash on compile

  const supabaseAnonKey = 
    (typeof window !== 'undefined' ? ((import.meta as any).env?.VITE_SUPABASE_ANON_KEY || (window as any)?.__ENV__?.SUPABASE_ANON_KEY) : '') || 
    process.env.SUPABASE_ANON_KEY || 
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
    'your-anon-key-placeholder';

  if (!supabaseUrl || supabaseUrl.includes('your-project')) {
    console.warn('Supabase URL or Anon Key is missing or using placeholders. Please set SUPABASE_URL and SUPABASE_ANON_KEY in your env settings.');
  }

  supabaseClientInstance = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });

  return supabaseClientInstance;
}

// Client Export
export const supabase = getSupabaseClient();

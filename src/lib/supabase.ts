import { createClient } from '@supabase/supabase-js';

const FALLBACK_URL = 'https://guuscloaawpxrynxjwlv.supabase.co';
const FALLBACK_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd1dXNjbG9hYXdweHJ5bnhqd2x2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3Njk3NzcsImV4cCI6MjExMjM0NTc3N30.Ihi-mmDK9YzxbIPRG3EtyfEeoi_khFKW2qTfbaT-exI';

export const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || FALLBACK_URL;
export const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || FALLBACK_ANON_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  global: {
    fetch: async (input: RequestInfo | URL, init?: RequestInit) => {
      try {
        return await fetch(input, init);
      } catch (err) {
        const detail = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
        console.error(
          `[Supabase bağlantı hatası] ${new Date().toISOString()} url=${String(input)} sebep=${detail}`,
          err,
        );
        throw err;
      }
    },
  },
});

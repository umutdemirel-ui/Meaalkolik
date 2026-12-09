import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export { supabaseUrl, supabaseKey } from './config';
import { supabaseUrl, supabaseKey } from './config';

export async function serverClient() {
  const store = await cookies();
  return createServerClient(supabaseUrl, supabaseKey, {
    cookieOptions: { name: 'meaalkolik-auth', httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/' },
    cookies: {
      getAll() { return store.getAll(); },
      setAll(values) { try { values.forEach(({name, value, options}) => store.set(name, value, options)); } catch { /* Server Components cannot set cookies. */ } },
    },
  });
}

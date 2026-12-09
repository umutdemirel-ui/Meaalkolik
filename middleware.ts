import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { supabaseUrl, supabaseKey } from './lib/config';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({request});
  if (!request.cookies.getAll().some(cookie => cookie.name.startsWith('meaalkolik-auth'))) return response;
  const client = createServerClient(supabaseUrl, supabaseKey, {
    cookieOptions: {name:'meaalkolik-auth', httpOnly:true, sameSite:'lax', secure:process.env.NODE_ENV === 'production', path:'/'},
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(values) {
        values.forEach(({name,value}) => request.cookies.set(name,value));
        response = NextResponse.next({request});
        values.forEach(({name,value,options}) => response.cookies.set(name,value,options));
      },
    },
  });
  // Validate and refresh the session, rather than trusting cookie claims.
  await client.auth.getUser();
  return response;
}
export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };

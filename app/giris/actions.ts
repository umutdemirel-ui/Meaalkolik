'use server';
import { redirect } from 'next/navigation';
import { serverClient } from '../../lib/supabase';

type State = { error: string };
export async function login(_state: State, form: FormData): Promise<State> {
  const email = String(form.get('email') || '').trim();
  const password = String(form.get('password') || '');
  if (!email || email.length > 254 || !password || password.length > 1024) return {error:'E-posta ve şifreni kontrol et.'};
  try {
    const db = await serverClient();
    const { data, error } = await db.auth.signInWithPassword({email, password});
    if (error || !data.user) return {error:'Giriş yapılamadı. Bilgilerini ve bağlantını kontrol et.'};
    const {data: member, error: membershipError} = await db.from('meaalkolik_members').select('approved').eq('user_id', data.user.id).maybeSingle();
    if (membershipError || !member?.approved) {
      await db.auth.signOut({scope:'local'});
      return {error:'Kampüs erişimi doğrulanamadı. Hesabın için okul yönetimiyle görüş.'};
    }
  } catch {
    return {error:'Giriş servisine erişilemedi. Lütfen daha sonra tekrar dene.'};
  }
  redirect('/');
}
export async function logout() {
  const db = await serverClient();
  await db.auth.signOut({scope:'local'});
  redirect('/');
}

'use client';
import { useActionState } from 'react';
import Link from 'next/link';
import { login } from './actions';

export default function LoginPage() {
 const [state, action, pending] = useActionState(login, {error:''});
 return <main className="login-shell"><div className="login-card"><Link href="/" className="login-logo">meaal<span>kolik.</span></Link><div className="eyebrow"><span className="live-dot"/> DİJİTAL KAMPÜS</div><h1>Yeniden merhaba!</h1><p>Onaylı okul hesabınla kampüse giriş yap.</p><form action={action}><label>E-posta<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label>Şifre<input name="password" type="password" autoComplete="current-password" required maxLength={1024}/></label>{state.error&&<p className="login-error" role="alert">{state.error}</p>}<button disabled={pending}>{pending?'Giriş yapılıyor…':'Giriş yap'}</button></form><div className="login-help">Kayıt ve hesap onayı henüz çevrim içi kullanıma açık değil. Okul yönetimiyle görüş.</div><Link href="/" className="login-back">← Kampüse dön</Link></div></main>
}

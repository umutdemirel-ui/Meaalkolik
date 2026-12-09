import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { serverClient } from '../../lib/supabase';
import Forms from './forms';
export const dynamic='force-dynamic';
export default async function AdminPage(){
 const store=await cookies(); if(!store.getAll().some(c=>c.name.startsWith('meaalkolik-auth'))) redirect('/giris');
 const db=await serverClient(); const {data:{user},error}=await db.auth.getUser(); if(error||!user) redirect('/giris');
 const {data:member,error:memberError}=await db.from('meaalkolik_members').select('approved,role').eq('user_id',user.id).maybeSingle();
 if(memberError || !member?.approved || !['admin','super_admin'].includes(member.role)) return <main className="private-shell"><section className="panel standalone"><h1>Yetki doğrulanamadı</h1><p>Yönetim paneli yalnızca onaylı yöneticilere açıktır.</p><Link href="/">Kampüse dön</Link></section></main>;
 return <main className="private-shell"><div className="private-inner"><Link className="back" href="/">← Kampüse dön</Link><div className="eyebrow"><span className="live-dot"/> YETKİLİ ALANI</div><h1>Yönetim paneli</h1><p className="private-intro">Duyuru ve etkinlik yayınla. Diğer yönetim araçları henüz kullanıma açık değil.</p><Forms/></div></main>;
}

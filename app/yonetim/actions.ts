'use server';
import { revalidatePath } from 'next/cache';
import { serverClient } from '../../lib/supabase';

export type FormState = { message:string; ok:boolean };
const categories = ['Yazılı sınavlar','Denemeler','Projeler','Etkinlikler','Yarışmalar','Tatiller','Kulüp faaliyetleri'];
async function adminClient() {
 const db=await serverClient();
 const {data:{user},error}=await db.auth.getUser();
 if(error || !user) return null;
 const {data:member,error:memberError}=await db.from('meaalkolik_members').select('role,approved').eq('user_id',user.id).maybeSingle();
 if(memberError || !member?.approved || !['admin','super_admin'].includes(member.role)) return null;
 return db;
}
export async function addAnnouncement(_state:FormState,form:FormData):Promise<FormState> {
 const title=String(form.get('title')||'').trim(), body=String(form.get('body')||'').trim();
 if(!title || title.length>200 || !body || body.length>5000) return {ok:false,message:'Başlık ve duyuru metnini kontrol et.'};
 try { const db=await adminClient(); if(!db) return {ok:false,message:'Bu işlem için yetkin yok.'};
 const {error}=await db.from('meaalkolik_announcements').insert({title,body});
 if(error) return {ok:false,message:'Duyuru kaydedilemedi. Lütfen tekrar dene.'};
 revalidatePath('/'); return {ok:true,message:'Duyuru eklendi.'};
 } catch { return {ok:false,message:'Servise erişilemedi. Lütfen tekrar dene.'}; }
}
export async function addEvent(_state:FormState,form:FormData):Promise<FormState> {
 const title=String(form.get('title')||'').trim(), category=String(form.get('category')||''), raw=String(form.get('starts_at')||''), description=String(form.get('description')||'').trim();
 if(!title || title.length>200 || !categories.includes(category) || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(raw) || !Number.isFinite(Date.parse(raw+':00+03:00')) || description.length>2000) return {ok:false,message:'Etkinlik bilgilerini kontrol et.'};
 try { const db=await adminClient(); if(!db) return {ok:false,message:'Bu işlem için yetkin yok.'};
 const {error}=await db.from('meaalkolik_events').insert({title,category,starts_at:raw+':00+03:00',description:description||null});
 if(error) return {ok:false,message:'Etkinlik kaydedilemedi. Lütfen tekrar dene.'};
 revalidatePath('/'); return {ok:true,message:'Etkinlik eklendi.'};
 } catch { return {ok:false,message:'Servise erişilemedi. Lütfen tekrar dene.'}; }
}

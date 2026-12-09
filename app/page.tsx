import Dashboard from './ui';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { serverClient, supabaseUrl, supabaseKey } from '../lib/supabase';
export const dynamic = 'force-dynamic';
type Event = { id:string; title:string; category:string; starts_at:string; description:string|null };
type Announcement = { id:string; title:string; body:string; created_at:string };
type SchoolClass = { id:string; name:string; grade:number };
type Schedule = { id:string; class_id:string; weekday:number; period:number; subject:string; teacher:string|null; starts_at:string; ends_at:string; classroom:string|null };
type Score = { id:string; class_name:string; points:number; change:number; grade:number };
export default async function Home() {
 let events:Event[]=[], announcements:Announcement[]=[], scores:Score[]=[], classes:SchoolClass[]=[], schedules:Schedule[]=[]; let status='not-configured';
 // Public project URL and publishable key identify the project; authorization is enforced by RLS.
 const url=supabaseUrl, key=supabaseKey;
 if(url && key){ try { const db=createClient(url,key); const [e,a,s,c,t]=await Promise.all([db.from('meaalkolik_events').select('id,title,category,starts_at,description').gte('starts_at',new Date().toISOString()).order('starts_at').limit(200),db.from('meaalkolik_announcements').select('id,title,body,created_at').order('created_at',{ascending:false}).limit(3),db.from('meaalkolik_league_scores').select('id,class_name,points,change,grade').order('points',{ascending:false}).limit(200),db.from('meaalkolik_classes').select('id,name,grade').order('name').limit(200),db.from('meaalkolik_schedules').select('id,class_id,weekday,period,subject,teacher,starts_at,ends_at,classroom').order('period').limit(2000)]); if(e.error||a.error||s.error||c.error||t.error) status='error'; else {events=e.data||[];announcements=a.data||[];scores=s.data||[];classes=c.data||[];schedules=t.data||[];status='connected'} } catch {status='error'} }
 let member: {display_name:string; role:string} | null = null;
 const store=await cookies();
 if (store.getAll().some(c => c.name.startsWith('meaalkolik-auth'))) {
  try { const auth=await serverClient(); const {data:{user}}=await auth.auth.getUser(); if(user) { const {data}=await auth.from('meaalkolik_members').select('display_name,approved,role').eq('user_id',user.id).maybeSingle(); if(data?.approved) member={display_name:data.display_name,role:data.role}; } } catch { /* Fail closed when Auth is unavailable. */ }
 }
 return <Dashboard member={member} events={events} announcements={announcements} scores={scores} classes={classes} schedules={schedules} status={status}/>;
}

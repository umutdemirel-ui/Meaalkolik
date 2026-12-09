import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { serverClient } from '../../lib/supabase';

export const dynamic = 'force-dynamic';
type Result = {id:string;total_net:number;score:number|null;meaalkolik_exams:{title:string;kind:string;exam_date:string}|null;meaalkolik_result_subjects:{id:string;subject:string;correct:number;incorrect:number;net:number}[]};

export default async function ExamsPage() {
 const store=await cookies();
 if (!store.getAll().some(c=>c.name.startsWith('meaalkolik-auth'))) redirect('/giris');
 const db=await serverClient();
 const {data:{user},error:authError}=await db.auth.getUser();
 if(authError || !user) redirect('/giris');
 const {data:member,error:memberError}=await db.from('meaalkolik_members').select('approved').eq('user_id',user.id).maybeSingle();
 if(memberError || !member?.approved) return <main className="private-shell"><section className="panel standalone"><h1>Erişim doğrulanamadı</h1><p>Kampüs üyeliğini doğrulayamadık. Lütfen daha sonra tekrar dene veya yönetimle görüş.</p><Link href="/">Ana sayfaya dön</Link></section></main>;
 const {data,error}=await db.from('meaalkolik_exam_results').select('id,total_net,score,meaalkolik_exams(title,kind,exam_date),meaalkolik_result_subjects(id,subject,correct,incorrect,net)').eq('student_id',user.id).limit(100);
 const results=(data || []) as unknown as Result[];
 results.sort((a,b)=>(b.meaalkolik_exams?.exam_date || '').localeCompare(a.meaalkolik_exams?.exam_date || ''));
 return <main className="private-shell"><div className="private-inner"><Link className="back" href="/">← Kampüse dön</Link><div className="eyebrow"><span className="live-dot"/> YALNIZCA SANA ÖZEL</div><h1>Deneme merkezi</h1><p className="private-intro">Kişisel sonuçların sadece senin hesabında görüntülenir.</p>{error?<section className="panel standalone"><p>Sonuçlar şu anda yüklenemedi. Lütfen daha sonra tekrar dene.</p></section>:results.length===0?<section className="panel standalone"><div className="empty-table"><b>Henüz sonuç bulunmuyor</b><span>Sonuçların yetkili kişilerce eklendiğinde burada görünecek.</span></div></section>:<div className="results-list">{results.map(r=><section className="panel result-card" key={r.id}><div className="result-header"><div><span className="exam-kind">{r.meaalkolik_exams?.kind || 'Deneme'}</span><h2>{r.meaalkolik_exams?.title || 'Sınav bilgisi kullanılamıyor'}</h2><small>{r.meaalkolik_exams?.exam_date || 'Tarih belirtilmedi'}</small></div><div className="result-metrics"><div><small>TOPLAM NET</small><b>{r.total_net}</b></div><div><small>PUAN</small><b>{r.score ?? '—'}</b></div></div></div>{r.meaalkolik_result_subjects.length>0&&<div className="result-table"><div className="result-row result-label"><span>DERS</span><span>DOĞRU</span><span>YANLIŞ</span><span>NET</span></div>{r.meaalkolik_result_subjects.map(s=><div className="result-row" key={s.id}><b>{s.subject}</b><span>{s.correct}</span><span>{s.incorrect}</span><b>{s.net}</b></div>)}</div>}</section>)}</div>}</div></main>;
}

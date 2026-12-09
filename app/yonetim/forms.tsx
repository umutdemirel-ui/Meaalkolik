'use client';
import { useActionState } from 'react';
import { addAnnouncement, addEvent } from './actions';
const initial={message:'',ok:false};
export default function Forms(){
 const [announcement,announcementAction,announcementPending]=useActionState(addAnnouncement,initial);
 const [event,eventAction,eventPending]=useActionState(addEvent,initial);
 return <div className="admin-grid"><section className="panel standalone admin-form"><h2>Duyuru ekle</h2><p>Duyurular tüm ziyaretçilere görünür. Kişisel bilgi ekleme.</p><form action={announcementAction}><label>Başlık<input name="title" maxLength={200} required/></label><label>Metin<textarea name="body" maxLength={5000} required rows={5}/></label><button disabled={announcementPending}>{announcementPending?'Kaydediliyor…':'Duyuru yayınla'}</button>{announcement.message&&<p role="status" className={announcement.ok?'form-success':'form-error'}>{announcement.message}</p>}</form></section><section className="panel standalone admin-form"><h2>Etkinlik ekle</h2><p>Tarih ve saat Türkiye saatine göre girilir.</p><form action={eventAction}><label>Etkinlik adı<input name="title" maxLength={200} required/></label><label>Kategori<select name="category" required>{['Yazılı sınavlar','Denemeler','Projeler','Etkinlikler','Yarışmalar','Tatiller','Kulüp faaliyetleri'].map(c=><option key={c}>{c}</option>)}</select></label><label>Tarih ve saat<input name="starts_at" type="datetime-local" required/></label><label>Açıklama<textarea name="description" maxLength={2000} rows={3}/></label><button disabled={eventPending}>{eventPending?'Kaydediliyor…':'Etkinlik yayınla'}</button>{event.message&&<p role="status" className={event.ok?'form-success':'form-error'}>{event.message}</p>}</form></section></div>
}

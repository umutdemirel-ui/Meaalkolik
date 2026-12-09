# MEAALKOLİK

Mustafa Elmas Arıcı Anadolu Lisesi için bağımsız dijital kampüs projesi; resmî MEB uygulaması değildir.

## Çalıştırma

Node.js 20+ ile `npm install` ve `npm run dev`. Uygulama varsayılan olarak kullanıcının `ders-rehberi` Supabase projesine, yalnızca herkese açık publishable anahtarla bağlanır. Başka bir proje için `.env.example` dosyasını `.env.local` olarak kopyalayıp URL ve **anon/publishable** anahtarı girin. MEAALKOLİK tabloları mevcut projedeki diğer tablolardan isim önekiyle ayrılmıştır. Migration dosyalarını yalnızca yeni bir veritabanı kurarken uygulayın; mevcut projeye uygulanmışlardır. Service role anahtarını asla istemciye koymayın. Veriler girilene kadar boş durumlar gösterilir; seed veya sahte öğrenci verisi yoktur.

## Kapsam ve sonraki aşamalar

Bu ilk aşama responsive kampüs arayüzü ve RLS ile herkese açık salt okunur etkinlik, duyuru, sınıf puanı ve sınıf bazlı ders programı verilerini içerir. Ders programı ve fikstür filtreleri gerçek veriler eklendiğinde kullanılır. Onaylı admin/super_admin hesaplar uygulamada duyuru ve etkinlik ekleyebilir; diğer içerik Supabase panelinden yönetilebilir. İçerik düzenleme/silme, çevrim içi kayıt/davet ve onay akışı, sonuç girişi ve yönetimi, forum, otomatik sınıf ataması ve bildirimler henüz uygulanmadı. Onaylı mevcut Auth kullanıcıları için giriş temeli eklendi; üyelik kaydı ve onayı yalnızca güvenilir veritabanı yöneticisi tarafından oluşturulabilir. Hesap oluşturma ve onay arayüzü henüz yoktur; uçtan uca giriş testi ağ kısıtlaması nedeniyle yapılmadı. Hassas öğrenci verilerini bu şemaya girmeyin. Üretime almadan önce öğrenci mahremiyeti, yönetim rolleri, denetim kayıtları, sınıf bazlı erişim ve moderasyon politikaları ayrıca uygulanmalı ve test edilmelidir. Lig puanlarının kaynağı, hesaplanması ve dönemleri henüz modellenmemiştir.


Deneme merkezi kişisel sonuç ve ders bazlı verileri yalnızca onaylı kullanıcıya ait satırlarla sınırlar. Sonuç oluşturma/yönetme arayüzü ve sınıf/okul ortalamaları henüz yoktur; bu özellik gerçek öğrenci verileriyle kullanılmadan önce farklı hesaplarla RLS izolasyon testleri ve KVKK değerlendirmesi yapılmalıdır.

Yönetim paneli yalnızca duyuru ve etkinlik eklemeyi destekler. RLS rol kontrolü ve ekleme denetim kayıtları uygulanmıştır; gerçek yönetici hesabıyla uçtan uca deneme henüz yapılmamıştır.

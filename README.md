# 🦸 Siber Kahraman Akademisi

7-10 yaş çocuklara **internet ve bilgi güvenliğini** korkutmadan, eğlenceli ve oyunlaştırılmış mini görevlerle öğreten Türkçe bir eğitim uygulaması.

> Tek sayfa · Kurulum yok · Veri toplamaz · Reklam/takip yok

## 🚀 Nasıl çalıştırılır?
`index.html` dosyasını bir tarayıcıda aç (internet bağlantısı gerekir; React ve Tailwind CDN'den yüklenir). Build adımına gerek yoktur — `index.html` hazır üretilmiştir.

## 📚 İçindekiler
- 8 eğitim bölümü ve mini oyunlar: Başlangıç, Şifre Kalesi, Kişisel Bilgi Sandığı, Sahte Mesaj Dedektifi, Link Labirenti, Uygulama İzinleri, Siber Zorbalık Kalkanı, Bilgi Doğruluk Dedektifi
- 10 soruluk Final Görevi ve **Siber Kahraman Sertifikası**
- Ebeveyn/öğretmenler için **Büyüklere Notlar** bölümü

## 🎮 İnteraktif öğeler
- 🦸 **Kahraman/avatar seçimi** (cihazda kalır, istenince değişir)
- 🔐 **Canlı Şifre Atölyesi** — çocuk şifre yazar, güç ölçer anında hareket eder, ipuçları güncellenir (girilen şifre kaydedilmez)
- 🔎 **Yanlış Harfi Yakala** — sahte adreste değiştirilen karaktere dokunma oyunu (y0utube.com gibi)
- 🎉 **Konfeti** kutlaması ve 🔊 **ses efektleri** (sessize alma düğmesiyle; harici ses dosyası yok, Web Audio ile üretilir)
- 💡 Sorularda **ipucu** düğmesi, yıldız, rozetler ve ilerleme çubuğu

## 🔒 Mahremiyet
- Gerçek kişisel bilgi (isim, adres, okul, telefon, fotoğraf, konum) istenmez.
- Gerçek phishing linki yoktur; tüm örnekler eğitim amaçlı uydurmadır.
- İlerleme yalnızca cihazda `localStorage` ile saklanır; hiçbir veri sunucuya gönderilmez.
- Sertifikadaki takma ad ve Şifre Atölyesi'ne yazılan şifre yalnızca ekranda kalır, kaydedilmez.

## 🛠️ Geliştirme (kaynaktan derleme)
Uygulamanın kaynağı `src/app.jsx` (JSX). Tarayıcıda Babel'e gerek kalmaması için JSX, derleme sırasında düz JavaScript'e çevrilip `index.html` içine gömülür.

```bash
npm i -D @babel/core @babel/preset-react
node build.js   # src/app.jsx -> index.html
```

Yeni bölüm/soru eklemek için `src/app.jsx` içindeki `SECTIONS` veya `FINAL_QUESTIONS` dizilerine bir nesne ekleyip yeniden derlemen yeterli.

## 🌐 Yayınlama (Vercel)
Statik site olduğu için doğrudan yayınlanabilir: Vercel'de bu repoyu içe aktar, ayarları varsayılan bırak (Framework: Other, build komutu boş) ve **Deploy**. `index.html` otomatik ana sayfa olur.

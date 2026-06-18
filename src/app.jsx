const { useState, useEffect, useMemo, useRef, useContext, createContext } = React;

/* =========================================================================
   SİBER KAHRAMAN AKADEMİSİ
   7-10 yaş için internet & bilgi güvenliği eğitimi.
   - Tek dosya, React + Tailwind (CDN), localStorage ile ilerleme.
   - Harici API / backend / takip kodu YOK. Veri cihazdan çıkmaz.
   - İnteraktif: avatar seçimi, canlı şifre atölyesi, "yanlış harfi yakala"
     oyunu, konfeti, ses efektleri, ipuçları.
   ========================================================================= */

const STORAGE_KEY = "siber_kahraman_v2";

const AVATARS = ["🦸‍♀️", "🦸‍♂️", "🦊", "🐯", "🐲", "🦉", "🐱", "🚀", "🌟", "🦄", "🐼", "🐧"];

/* -------------------- VERİ: BÖLÜMLER & MİNİ OYUNLAR -------------------- */
const SECTIONS = [
  {
    id: "start",
    title: "Siber Kahraman Başlangıcı",
    emoji: "🚀",
    color: "from-sky-400 to-indigo-500",
    badge: { id: "badge_start", name: "İlk Adım Kahramanı", emoji: "🌟" },
    intro:
      "Merhaba kahraman! İnternet; oyun oynadığımız, video izlediğimiz, arkadaşlarla konuştuğumuz kocaman bir dijital dünya. " +
      "Çoğu şey çok eğlenceli. Bazen de dikkatli olmamız gerekir. Doğru kuralları bilirsek hep güvende kalırız. " +
      "Şüpheli bir şey görürsen büyüğünden yardım istemek çok akıllıca bir harekettir. Hadi başlayalım: Güvenli mi, dikkatli mi?",
    questions: [
      {
        prompt: "Yeni bir oyun açtın ve sana 'adını, okulunu yaz' diyor. Ne yaparsın?",
        options: [
          { label: "Hemen hepsini yazarım", correct: false },
          { label: "Önce büyüğüme sorarım", correct: true },
        ],
        hint: "Adın ve okulun seni tanıtan özel bilgilerdir.",
        explainCorrect: "Harika! Kişisel bilgileri yazmadan önce büyüğüne sormak en güvenli seçim.",
        explainWrong: "Güzel deneme. Adın ve okulun kişisel bilgidir. Yazmadan önce büyüğüne sormak daha güvenli olur.",
      },
      {
        prompt: "İnternette tanımadığın biri 'seninle arkadaş olalım, nerede oturuyorsun?' diyor.",
        options: [
          { label: "Adresimi söylerim", correct: false },
          { label: "Söylemem, büyüğüme haber veririm", correct: true },
        ],
        hint: "Tanımadığımız birinin nerede oturduğumuzu bilmesi gerekmez.",
        explainCorrect: "Aferin! Tanımadığımız kişilere adres söylemeyiz, büyüğümüze haber veririz.",
        explainWrong: "Dur bir düşünelim: Tanımadığımız kişilere ev adresimizi söylemeyiz. Büyüğüne haber vermek doğru olur.",
      },
      {
        prompt: "Ekranda tuhaf, korkutucu bir şey gördün. En iyi davranış hangisi?",
        options: [
          { label: "Kimseye söylemem", correct: false },
          { label: "Güvendiğim bir büyüğe söylerim", correct: true },
        ],
        hint: "Bir şeyi paylaşmak seni güçlü yapar, suçlu değil.",
        explainCorrect: "Süper! Tuhaf bir şey görünce büyüğüne söylemek seni güçlü ve güvende yapar.",
        explainWrong: "Sorun değil! Tuhaf bir şey görünce saklamak yerine büyüğüne söylemek en doğrusu.",
      },
    ],
  },
  {
    id: "passwords",
    title: "Şifre Kalesi",
    emoji: "🏰",
    color: "from-amber-400 to-orange-500",
    badge: { id: "badge_password", name: "Şifre Ustası", emoji: "🔐" },
    extra: "passwordLab",
    intro:
      "Şifre, kalemizin anahtarı gibidir! Kısa ve kolay şifreler zayıftır. İsmimiz, doğum tarihimiz ya da takım adımız " +
      "şifrede olursa kolay tahmin edilir. Uzun ve karışık şifreler çok daha güçlüdür. Ve unutma: Şifremizi kimseyle paylaşmayız! " +
      "Önce birkaç şifreyi inceleyelim, sonra kendi süper şifreni atölyede tasarlayacaksın!",
    questions: [
      {
        prompt: "Bu şifre güçlü mü, zayıf mı?  →  'ali123'",
        options: [
          { label: "Güçlü 💪", correct: false },
          { label: "Zayıf 😟", correct: true },
        ],
        hint: "İçinde bir isim ve sadece birkaç rakam var.",
        explainCorrect: "Doğru! Kısa ve isim içeren şifreler kolay tahmin edilir, zayıftır.",
        explainWrong: "Burada dikkat: 'ali123' kısa ve isim içeriyor. Bu yüzden zayıf bir şifredir.",
      },
      {
        prompt: "Bu şifre güçlü mü, zayıf mı?  →  '123456'",
        options: [
          { label: "Güçlü 💪", correct: false },
          { label: "Zayıf 😟", correct: true },
        ],
        explainCorrect: "Aynen öyle! '123456' herkesin ilk denediği şifredir, çok zayıftır.",
        explainWrong: "Güzel deneme. '123456' çok bilinen bir şifre, bu yüzden çok zayıftır.",
      },
      {
        prompt: "Bu şifre güçlü mü, zayıf mı?  →  'KediMaviAyakkabi77!'",
        options: [
          { label: "Güçlü 💪", correct: true },
          { label: "Zayıf 😟", correct: false },
        ],
        hint: "Uzunluğuna ve içindeki farklı karakterlere bak.",
        explainCorrect: "Süper! Uzun, karışık ve tahmini zor. İşte güçlü şifre böyle olur.",
        explainWrong: "Aslında bu güçlü bir şifre! Uzun ve karışık olduğu için tahmin etmesi çok zordur.",
      },
      {
        prompt: "Arkadaşın 'şifreni bana söyler misin?' dedi. Ne yaparsın?",
        options: [
          { label: "Söylerim, o benim arkadaşım", correct: false },
          { label: "Söylemem, şifre gizli kalır", correct: true },
        ],
        hint: "Şifre, diş fırçası gibidir: paylaşılmaz!",
        explainCorrect: "Harika! Şifre en yakın arkadaşımızla bile paylaşılmaz. Sadece bize aittir.",
        explainWrong: "Şunu unutmayalım: Şifremizi kimseyle, en yakın arkadaşımızla bile paylaşmayız.",
      },
    ],
  },
  {
    id: "personal",
    title: "Kişisel Bilgi Sandığı",
    emoji: "🧰",
    color: "from-emerald-400 to-teal-500",
    badge: { id: "badge_personal", name: "Güvenli Paylaşım Kahramanı", emoji: "🛡️" },
    type: "sort",
    intro:
      "Bazı bilgiler özeldir, onlara 'kişisel bilgi' deriz. Bunları paylaşmadan önce büyüğümüze sormak en güvenli yoldur. " +
      "Bazı şeyler ise genelde paylaşması daha rahattır. Emin değilsen kural basit: önce büyüğüme sorarım! Hadi kartları doğru kutuya yerleştir.",
    sortQuestion: "Bu bilgi için ne yapmalıyız?",
    options: [
      { key: "ask", label: "Önce büyüğüme sorarım", emoji: "🙋" },
      { key: "ok", label: "Paylaşması daha rahat", emoji: "😊" },
    ],
    cards: [
      { text: "Ad soyad", emoji: "📛", answer: "ask" },
      { text: "Ev adresi", emoji: "🏠", answer: "ask" },
      { text: "Okul adı", emoji: "🏫", answer: "ask" },
      { text: "Telefon numarası", emoji: "📞", answer: "ask" },
      { text: "Şifre", emoji: "🔑", answer: "ask" },
      { text: "Konum bilgisi", emoji: "📍", answer: "ask" },
      { text: "Aile fotoğrafı", emoji: "👨‍👩‍👧", answer: "ask" },
      { text: "Sevdiğin renk", emoji: "🎨", answer: "ok" },
      { text: "Favori çizgi film", emoji: "📺", answer: "ok" },
      { text: "Oyundaki takma ad", emoji: "🎮", answer: "ok" },
    ],
    explainAsk: "Bu kişisel bir bilgi. Paylaşmadan önce büyüğüne sormak en güvenlisi.",
    explainOk: "Bu bilgiyi paylaşmak genelde daha rahattır. Yine de emin değilsen sorabilirsin!",
  },
  {
    id: "messages",
    title: "Sahte Mesaj Dedektifi",
    emoji: "🕵️",
    color: "from-fuchsia-400 to-pink-500",
    badge: { id: "badge_message", name: "Mesaj Dedektifi", emoji: "🔎" },
    intro:
      "Bazı mesajlar çok güzel şeyler vaat eder ama aslında tuzaktır. 'Hemen tıkla, bedava kazandın!' gibi. " +
      "Bir dedektif gibi bakalım: Mesaj bizden şifre, para ya da gizli bilgi istiyorsa şüphelenmek akıllıcadır. Hadi inceleyelim!",
    questions: [
      {
        prompt: "Mesaj: 'Tebrikler! Bedava oyun kazandın, hemen tıkla!' 🎁",
        options: [
          { label: "Güvenli görünüyor", correct: false },
          { label: "Şüpheli, büyüğüme sorarım", correct: true },
        ],
        hint: "'Hemen tıkla' diye acele ettiren mesajlara dikkat.",
        explainCorrect: "Dedektif gibisin! 'Bedava kazandın, hemen tıkla' çoğu zaman tuzaktır.",
        explainWrong: "Dikkat: 'Bedava kazandın, hemen tıkla' mesajları genelde tuzaktır. Büyüğüne sor.",
      },
      {
        prompt: "Mesaj: 'Şifreni yazarsan sana oyunda elmas vereceğiz.' 💎",
        options: [
          { label: "Güvenli görünüyor", correct: false },
          { label: "Şüpheli, büyüğüme sorarım", correct: true },
        ],
        hint: "Gerçek bir oyun senden şifreni asla istemez.",
        explainCorrect: "Süper! Kimse senden şifreni istememeli. Bu kesinlikle şüpheli.",
        explainWrong: "Unutma: Şifreni isteyen her mesaj şüphelidir. Şifre kimseyle paylaşılmaz.",
      },
      {
        prompt: "Mesaj: 'Annenin banka kart numarasını bana gönder.' 💳",
        options: [
          { label: "Güvenli görünüyor", correct: false },
          { label: "Şüpheli, büyüğüme sorarım", correct: true },
        ],
        explainCorrect: "Aferin! Kart numarası çok özeldir, kimseye gönderilmez. Büyüğüne haber ver.",
        explainWrong: "Dur bakalım: Kart bilgisi istemek çok şüphelidir. Hemen büyüğüne söyle.",
      },
      {
        prompt: "Mesaj: Arkadaşın gibi görünen biri senden fotoğrafını istiyor. 📸",
        options: [
          { label: "Hemen gönderirim", correct: false },
          { label: "Şüpheli, büyüğüme sorarım", correct: true },
        ],
        hint: "İnternette biri 'arkadaşın gibi' görünebilir ama emin olamayız.",
        explainCorrect: "Harika düşünce! Gerçekten arkadaşın mı emin olamayız. Önce büyüğüne sor.",
        explainWrong: "Düşünelim: O kişi gerçekten arkadaşın olmayabilir. Fotoğraf göndermeden önce büyüğüne sor.",
      },
      {
        prompt: "Mesaj: 'Bu yarışmayı kazanmak için telefon numaranı yaz.' 📱",
        options: [
          { label: "Yazarım, kazanmak isterim", correct: false },
          { label: "Şüpheli, büyüğüme sorarım", correct: true },
        ],
        explainCorrect: "Doğru! Telefon numarası kişisel bilgidir, yarışma için bile paylaşmadan önce sor.",
        explainWrong: "Dikkat: Telefon numarası kişisel bilgidir. Yazmadan önce büyüğüne danış.",
      },
    ],
  },
  {
    id: "links",
    title: "Link Labirenti",
    emoji: "🔗",
    color: "from-violet-400 to-purple-600",
    badge: { id: "badge_link", name: "Link Dedektifi", emoji: "🧭" },
    extra: "spot",
    intro:
      "Bağlantılar (linkler) bizi bir sayfaya götüren yollardır. Bazı linkler tanıdık ve düzgün yazılır. " +
      "Bazıları ise garip yazılır ya da 'bedava hediye' gibi sözler verir. Dolandırıcılar bazen bir harfi gizlice değiştirir! " +
      "Önce garip linkleri seçeceğiz, sonra 'yanlış harfi yakala' oyununu oynayacağız!",
    spotRounds: [
      { fake: "y0utube.com", badIndex: 1, real: "youtube.com", note: "'o' harfi yerine sıfır (0) konmuş!" },
      { fake: "netfl1x.com", badIndex: 5, real: "netflix.com", note: "'i' harfi yerine bir (1) konmuş!" },
      { fake: "amaz0n.com", badIndex: 4, real: "amazon.com", note: "'o' harfi yerine sıfır (0) konmuş!" },
    ],
    questions: [
      {
        prompt: "Hangisi garip / şüpheli görünüyor?",
        options: [
          { label: "oyunlar.com", correct: false },
          { label: "oyunlar-bedava-hediye.xyz", correct: true },
        ],
        hint: "'bedava-hediye' gibi sözler tuzak işareti olabilir.",
        explainCorrect: "Yakaladın! 'bedava-hediye' ve garip uzantı şüphe uyandırır.",
        explainWrong: "Bak: 'oyunlar-bedava-hediye.xyz' içindeki 'bedava-hediye' sözü tuzak işareti olabilir.",
      },
      {
        prompt: "Bir link sana 'tıkla, hemen 1000 elmas kazan!' diyor.",
        options: [
          { label: "Hemen tıklarım", correct: false },
          { label: "Tıklamam, büyüğüme sorarım", correct: true },
        ],
        explainCorrect: "Süper! Çok güzel vaatler veren linkler genelde tuzaktır.",
        explainWrong: "Şunu hatırla: '1000 elmas' gibi vaatler tuzaktır. Tıklamadan önce büyüğüne sor.",
      },
    ],
  },
  {
    id: "permissions",
    title: "Uygulama İzinleri",
    emoji: "🎛️",
    color: "from-cyan-400 to-blue-500",
    badge: { id: "badge_permission", name: "İzin Kontrolcüsü", emoji: "✅" },
    intro:
      "Uygulamalar bazen kamera, mikrofon ya da konum izni ister. Eğer izin uygulamanın işine uyuyorsa mantıklıdır. " +
      "Ama bir oyun nedensiz yere konumunu ya da mikrofonunu istiyorsa önce büyüğüne sormak akıllıcadır. Hadi karar verelim!",
    questions: [
      {
        prompt: "Görüntülü konuşma uygulaması KAMERA izni istiyor. 📷",
        options: [
          { label: "Mantıklı", correct: true },
          { label: "Önce büyüğüme sorarım", correct: false },
        ],
        hint: "Görüntülü konuşmak için neye ihtiyaç var?",
        explainCorrect: "Doğru! Görüntülü konuşma için kamera gereklidir, bu mantıklı.",
        explainWrong: "Aslında bu mantıklı: Görüntülü konuşmak için kamera gerekir. Yine de sorman da güzel!",
      },
      {
        prompt: "Basit bir boyama oyunu MİKROFON izni istiyor. 🎨🎤",
        options: [
          { label: "Mantıklı", correct: false },
          { label: "Önce büyüğüme sorarım", correct: true },
        ],
        hint: "Boyama yapmak için mikrofona gerek var mı?",
        explainCorrect: "Aferin! Boyama oyununun mikrofona ihtiyacı yok, bu yüzden sormak doğru.",
        explainWrong: "Düşünelim: Boyama oyunu neden mikrofon istesin? Bu garip, büyüğüne sor.",
      },
      {
        prompt: "Harita uygulaması KONUM izni istiyor. 🗺️📍",
        options: [
          { label: "Mantıklı", correct: true },
          { label: "Önce büyüğüme sorarım", correct: false },
        ],
        explainCorrect: "Doğru! Harita yol göstermek için konumu kullanır, bu mantıklı.",
        explainWrong: "Aslında mantıklı: Harita yol göstermek için konumu kullanır. Sorman yine de güzel!",
      },
      {
        prompt: "Bir fener (el feneri) uygulaması KONUM izni istiyor. 🔦📍",
        options: [
          { label: "Mantıklı", correct: false },
          { label: "Önce büyüğüme sorarım", correct: true },
        ],
        hint: "Fenerin ışık vermek için konuma ihtiyacı olur mu?",
        explainCorrect: "Süper! Fenerin konuma ihtiyacı yok. Garip izinlerde büyüğüne sormak doğru.",
        explainWrong: "Dikkat: Fener uygulamasının konuma ihtiyacı yok. Bu garip, büyüğüne sor.",
      },
    ],
  },
  {
    id: "bullying",
    title: "Siber Zorbalık Kalkanı",
    emoji: "🛡️",
    color: "from-rose-400 to-red-500",
    badge: { id: "badge_bully", name: "Kalkan Kahramanı", emoji: "💗" },
    intro:
      "Bazen biri internette kötü söz söyleyebilir, alay edebilir ya da dışlayabilir. Bunu yaşarsan şunu bil: Bu senin suçun değil. " +
      "Kalkanımızın adımları: 1) Dur, hemen cevap verme. 2) Mesajı sakla. 3) Güvendiğin bir büyüğe söyle. 4) Gerekirse engelle ve bildir. Hadi pratik yapalım!",
    questions: [
      {
        prompt: "Bir oyun sohbetinde biri sana kötü sözler yazıyor. İlk ne yaparsın?",
        options: [
          { label: "Ona daha kötü cevap yazarım", correct: false },
          { label: "Dururum ve hemen cevap vermem", correct: true },
        ],
        hint: "Sakin kalmak en güçlü ilk adımdır.",
        explainCorrect: "Harika! Önce durmak ve sakin kalmak en güçlü ilk adımdır.",
        explainWrong: "Düşünelim: Kötü cevap durumu büyütür. En iyisi durmak ve hemen cevap vermemek.",
      },
      {
        prompt: "Kötü mesajları gördün. Sonra ne yapmak iyi olur?",
        options: [
          { label: "Hemen silerim, unuturum", correct: false },
          { label: "Ekran görüntüsü alır / saklarım", correct: true },
        ],
        hint: "Büyüğüne göstermek için bir kanıt kalmalı.",
        explainCorrect: "Süper! Mesajı saklamak, büyüğüne durumu anlatmana yardım eder.",
        explainWrong: "İpucu: Silmek yerine saklamak iyi olur. Böylece büyüğüne durumu gösterebilirsin.",
      },
      {
        prompt: "Bu durumu kiminle paylaşmak en doğrusu?",
        options: [
          { label: "Kimseyle, kendim hallederim", correct: false },
          { label: "Güvendiğim bir büyüğe söylerim", correct: true },
        ],
        explainCorrect: "Aferin! Güvendiğin bir büyüğe söylemek seni yalnız bırakmaz, güçlendirir.",
        explainWrong: "Unutma: Bunu tek başına taşımak zorunda değilsin. Güvendiğin bir büyüğe söyle.",
      },
      {
        prompt: "Kötü davranan kişi devam ediyor. Ne yapabilirsin?",
        options: [
          { label: "Hiçbir şey yapamam", correct: false },
          { label: "Engelle ve bildir butonunu kullanırım", correct: true },
        ],
        hint: "Çoğu uygulamada özel bir düğme vardır.",
        explainCorrect: "Harika! Engelle ve bildir özellikleri tam bu durumlar için vardır.",
        explainWrong: "İpucu: Çoğu uygulamada 'engelle' ve 'bildir' vardır. Büyüğünle birlikte kullanabilirsin.",
      },
    ],
  },
  {
    id: "truth",
    title: "Bilgi Doğruluk Dedektifi",
    emoji: "🔬",
    color: "from-lime-400 to-green-600",
    badge: { id: "badge_truth", name: "Bilgi Dedektifi", emoji: "🧠" },
    intro:
      "İnternette gördüğümüz her şey gerçek olmayabilir. Bazı bilgiler şaka, bazıları yanlış olabilir. " +
      "Bir bilgi çok şaşırtıcıysa, kontrol etmek ve büyüğüne sormak çok iyi bir fikirdir. Hadi gerçeği arayalım!",
    questions: [
      {
        prompt: "İnternette okudun: 'Ay aslında peynirden yapılmıştır.' 🧀🌙",
        options: [
          { label: "Gerçek olabilir", correct: false },
          { label: "Kontrol etmek gerekir", correct: true },
        ],
        hint: "Çok şaşırtıcı bilgiler genelde kontrol ister.",
        explainCorrect: "Doğru! Bu komik bir efsane. Şaşırtıcı bilgileri kontrol etmek akıllıcadır.",
        explainWrong: "Aslında bu bir efsane! Ay peynirden değildir. Şaşırtıcı bilgileri kontrol etmek gerekir.",
      },
      {
        prompt: "Çok şaşırtıcı bir video gördün ve gerçek mi emin değilsin.",
        options: [
          { label: "Kesin gerçektir, paylaşırım", correct: false },
          { label: "Büyüğüme sorar, kontrol ederim", correct: true },
        ],
        explainCorrect: "Süper! Her video gerçek olmayabilir. Kontrol etmek en doğrusu.",
        explainWrong: "Hatırla: Videolar her zaman gerçek olmayabilir. Önce kontrol et ve büyüğüne sor.",
      },
      {
        prompt: "Bir haber 'çok şaşırtıcı bir şey oldu!' diyor ama emin değilsin.",
        options: [
          { label: "Hemen herkese yayarım", correct: false },
          { label: "Doğru mu diye büyüğüme sorarım", correct: true },
        ],
        hint: "Yaymadan önce doğruluğunu bilmek iyi olur.",
        explainCorrect: "Aferin! Şaşırtıcı haberleri yaymadan önce doğruluğunu sormak çok akıllıca.",
        explainWrong: "İpucu: Şaşırtıcı haberler her zaman doğru değildir. Yaymadan önce büyüğüne sor.",
      },
    ],
  },
];

const FINAL_QUESTIONS = [
  { prompt: "En güçlü şifre hangisi?", options: [{ label: "1234", correct: false }, { label: "MaviFilÇorap58!", correct: true }, { label: "adim2017", correct: false }], explainCorrect: "Doğru! Uzun ve karışık şifreler en güçlüsüdür.", explainWrong: "Hatırla: Uzun ve karışık olan 'MaviFilÇorap58!' en güçlü olanıdır." },
  { prompt: "Şifreni kiminle paylaşırsın?", options: [{ label: "En yakın arkadaşımla", correct: false }, { label: "Hiç kimseyle", correct: true }], explainCorrect: "Süper! Şifre kimseyle paylaşılmaz.", explainWrong: "Unutma: Şifre kimseyle, en yakın arkadaşınla bile paylaşılmaz." },
  { prompt: "Hangisi kişisel bilgidir?", options: [{ label: "Sevdiğin renk", correct: false }, { label: "Ev adresin", correct: true }, { label: "Favori çizgi filmin", correct: false }], explainCorrect: "Doğru! Ev adresi kişisel bir bilgidir.", explainWrong: "Hatırla: Ev adresin kişisel bilgidir, paylaşmadan önce büyüğüne sor." },
  { prompt: "Mesaj: 'Şifreni yaz, sana elmas verelim!' Ne yaparsın?", options: [{ label: "Şifremi yazarım", correct: false }, { label: "Şüpheli, büyüğüme sorarım", correct: true }], explainCorrect: "Aferin! Şifre isteyen mesaj her zaman şüphelidir.", explainWrong: "Dikkat: Şifre isteyen mesajlar tuzaktır. Büyüğüne sor." },
  { prompt: "Hangi link daha şüpheli görünüyor?", options: [{ label: "okulum.com", correct: false }, { label: "bedava-elmas-hediye.xyz", correct: true }], explainCorrect: "Yakaladın! 'bedava-hediye' sözleri tuzak işaretidir.", explainWrong: "Bak: 'bedava-elmas-hediye.xyz' tuzak işaretleri taşıyor." },
  { prompt: "Boyama oyunu mikrofon izni istiyor. Ne yaparsın?", options: [{ label: "Mantıklı, izin veririm", correct: false }, { label: "Garip, büyüğüme sorarım", correct: true }], explainCorrect: "Süper! Boyama oyununun mikrofona ihtiyacı yok.", explainWrong: "Düşün: Boyama oyunu neden mikrofon istesin? Büyüğüne sor." },
  { prompt: "Biri oyunda sana kötü sözler yazıyor. İlk adım?", options: [{ label: "Daha kötü cevap yazarım", correct: false }, { label: "Dururum ve büyüğüme söylerim", correct: true }], explainCorrect: "Harika! Durmak ve büyüğüne söylemek en güçlü adımdır.", explainWrong: "Hatırla: Önce dur, sakin kal ve güvendiğin büyüğe söyle. Bu senin suçun değil." },
  { prompt: "Kötü mesajları ne yaparsın?", options: [{ label: "Hemen silerim", correct: false }, { label: "Saklarım / ekran görüntüsü alırım", correct: true }], explainCorrect: "Doğru! Saklamak büyüğüne anlatmana yardım eder.", explainWrong: "İpucu: Silmek yerine saklamak iyi olur, böylece büyüğüne gösterebilirsin." },
  { prompt: "'Ay peynirden yapılmıştır' bilgisini gördün.", options: [{ label: "Gerçektir", correct: false }, { label: "Kontrol etmek gerekir", correct: true }], explainCorrect: "Süper! Şaşırtıcı bilgileri her zaman kontrol ederiz.", explainWrong: "Bu bir efsane! Şaşırtıcı bilgileri kontrol etmek gerekir." },
  { prompt: "İnternette tuhaf bir şey gördün. En iyisi?", options: [{ label: "Saklarım, kimseye söylemem", correct: false }, { label: "Güvendiğim bir büyüğe söylerim", correct: true }], explainCorrect: "Aferin kahraman! Büyüğüne söylemek seni güçlü ve güvende yapar.", explainWrong: "Unutma: Tuhaf bir şey görünce büyüğüne söylemek en doğrusu." },
];

/* -------------------- localStorage -------------------- */
function loadProgress() {
  try { const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
}
function defaultProgress() {
  return { stars: 0, badges: [], completed: [], finalDone: false, finalScore: 0, avatar: null, muted: false };
}
function saveProgress(p) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch (e) {} }

/* -------------------- SES + KONFETİ (FX) -------------------- */
const FX = createContext({ confetti: function () {}, sound: {}, muted: false });
function useFX() { return useContext(FX); }

function makeSound(getMuted) {
  let ctx = null;
  function tone(freqs, dur, type, gain) {
    if (getMuted()) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const now = ctx.currentTime;
      freqs.forEach(function (f, i) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type || "sine"; o.frequency.value = f;
        o.connect(g); g.connect(ctx.destination);
        const t = now + i * (dur * 0.9);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(gain || 0.06, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.start(t); o.stop(t + dur);
      });
    } catch (e) {}
  }
  return {
    correct: function () { tone([523.25, 659.25, 783.99], 0.13, "sine", 0.06); },
    wrong: function () { tone([311.13, 246.94], 0.18, "triangle", 0.05); },
    win: function () { tone([523.25, 659.25, 783.99, 1046.5], 0.16, "sine", 0.07); },
    badge: function () { tone([659.25, 830.61, 987.77, 1318.51], 0.15, "sine", 0.07); },
    tap: function () { tone([440], 0.07, "sine", 0.04); },
  };
}

function Confetti({ fireKey }) {
  const [pieces, setPieces] = useState([]);
  useEffect(function () {
    if (!fireKey) return;
    const emojis = ["⭐", "🎉", "✨", "🌟", "🎊", "💫", "🏅"];
    const arr = [];
    for (let i = 0; i < 26; i++) {
      arr.push({
        id: fireKey + "-" + i,
        left: Math.random() * 100,
        delay: Math.random() * 0.35,
        dur: 1.6 + Math.random() * 1.3,
        em: emojis[Math.floor(Math.random() * emojis.length)],
        size: 18 + Math.random() * 20,
      });
    }
    setPieces(arr);
    const t = setTimeout(function () { setPieces([]); }, 3400);
    return function () { clearTimeout(t); };
  }, [fireKey]);
  if (!pieces.length) return null;
  return (
    <div aria-hidden="true" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 60, overflow: "hidden" }}>
      {pieces.map(function (p) {
        return <span key={p.id} style={{ position: "absolute", left: p.left + "vw", top: 0, fontSize: p.size, animation: "skfall " + p.dur + "s " + p.delay + "s ease-in forwards" }}>{p.em}</span>;
      })}
    </div>
  );
}

/* -------------------- ORTAK UI -------------------- */
function Stars({ count }) {
  return (
    <div className="flex items-center gap-1 font-bold text-amber-600" aria-label={count + " yıldız"}>
      <span className="text-2xl">⭐</span><span className="text-xl">{count}</span>
    </div>
  );
}

function ProgressBar({ value, max }) {
  const pct = max === 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div className="w-full">
      <div className="flex justify-between text-sm font-semibold text-slate-600 mb-1">
        <span>İlerleme</span><span>{value} / {max} bölüm</span>
      </div>
      <div className="w-full h-5 bg-slate-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500" style={{ width: pct + "%" }}></div>
      </div>
    </div>
  );
}

function BigButton({ onClick, children, className, ariaLabel }) {
  return (
    <button onClick={onClick} aria-label={ariaLabel}
      className={"focus-ring select-none active:scale-95 transition-transform font-extrabold rounded-2xl shadow-lg px-6 py-4 text-lg " + (className || "")}>
      {children}
    </button>
  );
}

function HintButton({ hint }) {
  const [show, setShow] = useState(false);
  if (!hint) return null;
  return (
    <div className="mt-4">
      <button onClick={function () { setShow(!show); }}
        className="focus-ring text-sm font-bold text-indigo-600 bg-indigo-50 rounded-xl px-4 py-2 active:scale-95 transition">
        💡 {show ? "İpucunu gizle" : "Yardım ister misin?"}
      </button>
      {show && <div className="animate-pop mt-2 text-slate-600 bg-indigo-50/60 border border-indigo-100 rounded-xl px-4 py-3 font-medium">{hint}</div>}
    </div>
  );
}

/* -------------------- QUIZ MOTORU -------------------- */
function Quiz({ questions, onFinish, accent }) {
  const fx = useFX();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const q = questions[idx];
  const answered = picked !== null;
  const isCorrect = answered && q.options[picked].correct;

  function choose(i) {
    if (answered) return;
    setPicked(i);
    if (q.options[i].correct) { setScore(function (s) { return s + 1; }); fx.sound.correct && fx.sound.correct(); fx.confetti(); }
    else { fx.sound.wrong && fx.sound.wrong(); }
  }
  function next() {
    if (idx + 1 < questions.length) { setIdx(idx + 1); setPicked(null); }
    else onFinish(score, questions.length);
  }

  return (
    <div className="animate-pop">
      <div className="flex justify-between items-center mb-3 text-sm font-bold text-slate-500">
        <span>Soru {idx + 1} / {questions.length}</span><span>⭐ {score}</span>
      </div>
      <div className={"rounded-3xl p-6 text-white shadow-lg bg-gradient-to-br " + (accent || "from-indigo-500 to-purple-600")}>
        <p className="text-xl md:text-2xl font-extrabold leading-snug">{q.prompt}</p>
      </div>
      <div className="grid gap-3 mt-5">
        {q.options.map(function (opt, i) {
          let style = "bg-white border-2 border-slate-200 hover:border-indigo-400 text-slate-800";
          if (answered) {
            if (opt.correct) style = "bg-green-100 border-2 border-green-500 text-green-800";
            else if (i === picked) style = "bg-rose-100 border-2 border-rose-400 text-rose-800";
            else style = "bg-white border-2 border-slate-200 text-slate-400";
          }
          return (
            <button key={i} onClick={function () { choose(i); }} disabled={answered}
              className={"focus-ring text-left active:scale-[0.99] transition rounded-2xl px-5 py-4 text-lg font-bold shadow-sm " + style + (answered && i === picked && !opt.correct ? " animate-shake" : "")}>
              {answered && opt.correct ? "✅ " : answered && i === picked ? "↪️ " : ""}{opt.label}
            </button>
          );
        })}
      </div>
      {!answered && <HintButton hint={q.hint} />}
      {answered && (
        <div className={"animate-pop mt-5 rounded-2xl p-5 text-lg font-semibold " + (isCorrect ? "bg-green-50 text-green-800 border-2 border-green-200" : "bg-amber-50 text-amber-800 border-2 border-amber-200")}>
          <div className="text-2xl mb-1">{isCorrect ? "🎉 Harika!" : "🤔 Güzel deneme!"}</div>
          {isCorrect ? q.explainCorrect : q.explainWrong}
        </div>
      )}
      {answered && (
        <div className="mt-5 flex justify-end">
          <BigButton onClick={next} className="bg-indigo-600 text-white">{idx + 1 < questions.length ? "Sonraki ➜" : "Devam 🏁"}</BigButton>
        </div>
      )}
    </div>
  );
}

/* -------------------- SIRALAMA OYUNU -------------------- */
function SortGame({ section, onFinish }) {
  const fx = useFX();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const card = section.cards[idx];
  const answered = picked !== null;
  const isCorrect = answered && picked === card.answer;

  function choose(key) {
    if (answered) return;
    setPicked(key);
    if (key === card.answer) { setScore(function (s) { return s + 1; }); fx.sound.correct && fx.sound.correct(); fx.confetti(); }
    else fx.sound.wrong && fx.sound.wrong();
  }
  function next() {
    if (idx + 1 < section.cards.length) { setIdx(idx + 1); setPicked(null); }
    else onFinish(score, section.cards.length);
  }

  return (
    <div className="animate-pop">
      <div className="flex justify-between items-center mb-3 text-sm font-bold text-slate-500">
        <span>Kart {idx + 1} / {section.cards.length}</span><span>⭐ {score}</span>
      </div>
      <div className="rounded-3xl p-8 text-white shadow-lg bg-gradient-to-br from-emerald-400 to-teal-500 text-center">
        <div className="text-6xl mb-3 animate-floaty">{card.emoji}</div>
        <p className="text-2xl font-extrabold">{card.text}</p>
        <p className="mt-2 text-emerald-50 font-semibold">{section.sortQuestion}</p>
      </div>
      <div className="grid gap-3 mt-5 md:grid-cols-2">
        {section.options.map(function (opt) {
          let style = "bg-white border-2 border-slate-200 hover:border-emerald-400 text-slate-800";
          if (answered) {
            if (opt.key === card.answer) style = "bg-green-100 border-2 border-green-500 text-green-800";
            else if (opt.key === picked) style = "bg-rose-100 border-2 border-rose-400 text-rose-800";
            else style = "bg-white border-2 border-slate-200 text-slate-400";
          }
          return (
            <button key={opt.key} onClick={function () { choose(opt.key); }} disabled={answered}
              className={"focus-ring active:scale-[0.99] transition rounded-2xl px-5 py-5 text-lg font-bold shadow-sm " + style}>
              <span className="text-2xl mr-2">{opt.emoji}</span>{opt.label}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className={"animate-pop mt-5 rounded-2xl p-5 text-lg font-semibold " + (isCorrect ? "bg-green-50 text-green-800 border-2 border-green-200" : "bg-amber-50 text-amber-800 border-2 border-amber-200")}>
          <div className="text-2xl mb-1">{isCorrect ? "🎉 Harika!" : "🤔 Birlikte bakalım!"}</div>
          {card.answer === "ask" ? section.explainAsk : section.explainOk}
        </div>
      )}
      {answered && (
        <div className="mt-5 flex justify-end">
          <BigButton onClick={next} className="bg-emerald-600 text-white">{idx + 1 < section.cards.length ? "Sonraki ➜" : "Devam 🏁"}</BigButton>
        </div>
      )}
    </div>
  );
}

/* -------------------- ŞİFRE ATÖLYESİ (canlı) -------------------- */
function PasswordLab({ onFinish, accent }) {
  const fx = useFX();
  const [pw, setPw] = useState("");
  const [done, setDone] = useState(false);

  const checks = useMemo(function () {
    const lengthOk = pw.length >= 12;
    const upper = /[A-ZÇĞİÖŞÜ]/.test(pw);
    const lower = /[a-zçğıöşü]/.test(pw);
    const digit = /[0-9]/.test(pw);
    const symbol = /[^A-Za-z0-9çğıöşüÇĞİÖŞÜ ]/.test(pw);
    const weak = /^(123|sifre|şifre|password|qwe|abc|111|000)/i.test(pw) || pw.length < 4;
    return { lengthOk: lengthOk, upper: upper, lower: lower, digit: digit, symbol: symbol, weak: weak };
  }, [pw]);

  let points = 0;
  if (checks.lengthOk) points += 2; else if (pw.length >= 8) points += 1;
  if (checks.upper) points += 1;
  if (checks.lower) points += 1;
  if (checks.digit) points += 1;
  if (checks.symbol) points += 1;
  if (checks.weak) points = Math.max(0, points - 3);

  let level, levelColor, levelPct;
  if (points <= 1) { level = "Zayıf"; levelColor = "bg-rose-400"; levelPct = 25; }
  else if (points <= 3) { level = "Orta"; levelColor = "bg-amber-400"; levelPct = 55; }
  else if (points <= 5) { level = "Güçlü"; levelColor = "bg-lime-500"; levelPct = 80; }
  else { level = "Süper Güçlü"; levelColor = "bg-emerald-500"; levelPct = 100; }

  const strongEnough = points >= 4 && !checks.weak;

  const tips = [
    { ok: checks.lengthOk, txt: "En az 12 karakter uzunluğunda" },
    { ok: checks.upper && checks.lower, txt: "Büyük ve küçük harf birlikte" },
    { ok: checks.digit, txt: "İçinde rakam var" },
    { ok: checks.symbol, txt: "İçinde işaret var (! ? * gibi)" },
    { ok: !checks.weak, txt: "Çok bilinen bir şifre değil" },
  ];

  function finish() {
    if (done) return;
    setDone(true);
    fx.sound.win && fx.sound.win();
    fx.confetti();
    onFinish(strongEnough ? 3 : 1, 3);
  }

  return (
    <div className="animate-pop">
      <div className={"rounded-3xl p-6 text-white shadow-lg bg-gradient-to-br " + (accent || "from-amber-400 to-orange-500")}>
        <div className="text-5xl mb-1 animate-floaty">🔐</div>
        <h3 className="text-2xl font-extrabold">Şifre Atölyesi</h3>
        <p className="text-amber-50 font-semibold mt-1">Kendi süper şifreni tasarla! Yazdıkça güç ölçer hareket edecek.</p>
      </div>

      <div className="bg-white rounded-3xl p-5 mt-5 shadow border border-slate-100">
        <label htmlFor="pw-lab" className="block font-bold text-slate-700 mb-2">Bir şifre dene:</label>
        <input id="pw-lab" type="text" value={pw} maxLength={40} autoComplete="off"
          onChange={function (e) { setPw(e.target.value); }}
          placeholder="Örnek fikir: 3 kelime + rakam + işaret"
          className="focus-ring w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-lg" />

        <div className="mt-4">
          <div className="flex justify-between text-sm font-bold mb-1">
            <span className="text-slate-600">Güç</span>
            <span className="text-slate-800">{pw ? level : "—"}</span>
          </div>
          <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
            <div className={"h-full transition-all duration-300 " + levelColor} style={{ width: (pw ? levelPct : 0) + "%" }}></div>
          </div>
        </div>

        <ul className="mt-4 grid gap-2">
          {tips.map(function (t, i) {
            return (
              <li key={i} className={"flex items-center gap-2 font-semibold " + (t.ok ? "text-green-700" : "text-slate-400")}>
                <span className="text-xl">{t.ok ? "✅" : "⬜"}</span>{t.txt}
              </li>
            );
          })}
        </ul>

        <p className="text-xs text-slate-400 mt-4">🔒 Bu şifre hiçbir yere kaydedilmez, internetten dışarı gönderilmez. Sadece denemek için.</p>
        <p className="text-sm text-slate-500 mt-2">💡 İpucu: Sevdiğin 3 kelimeyi birleştir, araya bir rakam ve bir işaret ekle. Gerçek şifren bu olmasın, sadece nasıl yapıldığını öğreniyoruz!</p>
      </div>

      {!done && (
        <div className="mt-5 flex justify-end">
          <BigButton onClick={finish} className={strongEnough ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-600"}>
            {strongEnough ? "Süper şifre! Devam ➜" : "Yine de devam et ➜"}
          </BigButton>
        </div>
      )}
      {done && (
        <div className="animate-pop mt-5 rounded-2xl p-5 bg-green-50 text-green-800 border-2 border-green-200 font-semibold">
          <div className="text-2xl mb-1">🎉 {strongEnough ? "Harika bir şifre oluşturdun!" : "Güzel deneme!"}</div>
          {strongEnough ? "Uzun ve karışık şifreler en güvenlisidir. Şifre Ustası olmaya bir adım daha yakınsın!" : "Daha güçlü yapmak için yukarıdaki ✅'leri tamamlamayı dene. Önemli olan denemen!"}
        </div>
      )}
    </div>
  );
}

/* -------------------- YANLIŞ HARFİ YAKALA -------------------- */
function SpotGame({ rounds, onFinish, accent }) {
  const fx = useFX();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const r = rounds[idx];
  const answered = picked !== null;
  const isCorrect = answered && picked === r.badIndex;

  function choose(i) {
    if (answered) return;
    setPicked(i);
    if (i === r.badIndex) { setScore(function (s) { return s + 1; }); fx.sound.correct && fx.sound.correct(); fx.confetti(); }
    else fx.sound.wrong && fx.sound.wrong();
  }
  function next() {
    if (idx + 1 < rounds.length) { setIdx(idx + 1); setPicked(null); }
    else onFinish(score, rounds.length);
  }

  return (
    <div className="animate-pop">
      <div className="flex justify-between items-center mb-3 text-sm font-bold text-slate-500">
        <span>Tur {idx + 1} / {rounds.length}</span><span>⭐ {score}</span>
      </div>
      <div className={"rounded-3xl p-6 text-white shadow-lg bg-gradient-to-br " + (accent || "from-violet-400 to-purple-600")}>
        <div className="text-4xl mb-1">🔎</div>
        <p className="text-xl font-extrabold">Bu adreste bir harf gizlice değiştirilmiş. Yanlış olana dokun!</p>
      </div>
      <div className="bg-white rounded-3xl p-6 mt-5 shadow border border-slate-100 text-center">
        <div className="flex flex-wrap justify-center gap-1">
          {r.fake.split("").map(function (ch, i) {
            let style = "bg-slate-100 text-slate-800 hover:bg-violet-100";
            if (answered) {
              if (i === r.badIndex) style = "bg-green-200 text-green-800 ring-2 ring-green-500";
              else if (i === picked) style = "bg-rose-200 text-rose-800 ring-2 ring-rose-400";
            }
            return (
              <button key={i} onClick={function () { choose(i); }} disabled={answered}
                aria-label={"Karakter " + ch}
                className={"focus-ring font-mono text-2xl md:text-3xl font-extrabold rounded-lg px-2.5 py-2 active:scale-95 transition " + style}>
                {ch}
              </button>
            );
          })}
        </div>
      </div>
      {answered && (
        <div className={"animate-pop mt-5 rounded-2xl p-5 text-lg font-semibold " + (isCorrect ? "bg-green-50 text-green-800 border-2 border-green-200" : "bg-amber-50 text-amber-800 border-2 border-amber-200")}>
          <div className="text-2xl mb-1">{isCorrect ? "🎉 Süper göz!" : "🤔 Birlikte bakalım!"}</div>
          {r.note} Doğru adres <span className="font-mono font-bold">{r.real}</span> olmalıydı.
        </div>
      )}
      {answered && (
        <div className="mt-5 flex justify-end">
          <BigButton onClick={next} className="bg-violet-600 text-white">{idx + 1 < rounds.length ? "Sonraki ➜" : "Devam 🏁"}</BigButton>
        </div>
      )}
    </div>
  );
}

/* -------------------- BÖLÜM OYUN AKIŞI (çok aşamalı) -------------------- */
function SectionPlay({ section, onFinish }) {
  const stages = useMemo(function () {
    const s = section.type === "sort" ? ["sort"] : ["quiz"];
    if (section.extra === "spot") s.push("spot");
    if (section.extra === "passwordLab") s.push("passwordLab");
    return s;
  }, [section]);
  const [i, setI] = useState(0);
  const [total, setTotal] = useState(0);

  function done(score) {
    const ns = total + score;
    if (i + 1 < stages.length) { setTotal(ns); setI(i + 1); window.scrollTo(0, 0); }
    else onFinish(ns);
  }

  const cur = stages[i];
  if (cur === "quiz") return <Quiz questions={section.questions} onFinish={function (sc) { done(sc); }} accent={section.color} />;
  if (cur === "sort") return <SortGame section={section} onFinish={function (sc) { done(sc); }} />;
  if (cur === "spot") return <SpotGame rounds={section.spotRounds} onFinish={function (sc) { done(sc); }} accent={section.color} />;
  if (cur === "passwordLab") return <PasswordLab onFinish={function (sc) { done(sc); }} accent={section.color} />;
  return null;
}

/* -------------------- SONUÇ -------------------- */
function SectionResult({ section, score, newBadge, onHome }) {
  return (
    <div className="animate-pop text-center">
      <div className="text-7xl mb-3 animate-floaty">{section.badge.emoji}</div>
      <h2 className="text-3xl font-extrabold text-slate-800">Bölüm Tamamlandı!</h2>
      <p className="text-xl text-slate-600 mt-2">Bu bölümde <span className="font-bold text-amber-600">{score} ⭐</span> kazandın!</p>
      {newBadge && (
        <div className="mt-6 inline-block bg-gradient-to-br from-amber-100 to-yellow-200 border-2 border-amber-300 rounded-3xl px-8 py-5 shadow-lg animate-wiggle">
          <div className="text-sm font-bold text-amber-700 uppercase tracking-wide">Yeni Rozet!</div>
          <div className="text-5xl my-1">{section.badge.emoji}</div>
          <div className="text-xl font-extrabold text-amber-800">{section.badge.name}</div>
        </div>
      )}
      <div className="mt-8"><BigButton onClick={onHome} className="bg-indigo-600 text-white">🏠 Ana Menüye Dön</BigButton></div>
    </div>
  );
}

/* -------------------- SERTİFİKA -------------------- */
function Certificate({ progress, onHome, onRestart }) {
  const [name, setName] = useState("");
  const today = new Date().toLocaleDateString("tr-TR");
  return (
    <div className="animate-pop">
      <div className="rounded-3xl p-1 bg-gradient-to-br from-amber-300 via-yellow-200 to-amber-400 shadow-2xl">
        <div className="rounded-3xl bg-white p-6 md:p-10 text-center border-4 border-dashed border-amber-300">
          <div className="text-6xl mb-2 animate-floaty">{progress.avatar || "🏅"}</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-amber-700">Siber Kahraman Sertifikası</h2>
          <p className="text-slate-500 mt-2 font-semibold">Bu sertifika, güvenli internet kahramanlığını başaranlara verilir.</p>
          <div className="my-6">
            <div className="text-5xl font-extrabold text-indigo-700 min-h-[3rem] break-words">{name.trim() ? name.trim() : "Siber Kahraman"}</div>
            <p className="text-slate-500 mt-1">unvanını kazandı! 🎉</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 my-6">
            <div className="bg-amber-50 rounded-2xl px-5 py-3 border border-amber-200"><div className="text-2xl font-extrabold text-amber-600">⭐ {progress.stars}</div><div className="text-xs font-bold text-slate-500">Yıldız</div></div>
            <div className="bg-indigo-50 rounded-2xl px-5 py-3 border border-indigo-200"><div className="text-2xl font-extrabold text-indigo-600">🏅 {progress.badges.length}</div><div className="text-xs font-bold text-slate-500">Rozet</div></div>
            <div className="bg-green-50 rounded-2xl px-5 py-3 border border-green-200"><div className="text-2xl font-extrabold text-green-600">📚 {progress.finalScore}/{FINAL_QUESTIONS.length}</div><div className="text-xs font-bold text-slate-500">Final</div></div>
          </div>
          <p className="text-slate-400 text-sm">Tarih: {today}</p>
        </div>
      </div>
      <div className="mt-6 bg-white rounded-2xl p-5 shadow border border-slate-100">
        <label htmlFor="cert-name" className="block font-bold text-slate-700 mb-2">İstersen takma adını yazabilirsin (zorunlu değil):</label>
        <input id="cert-name" type="text" value={name} maxLength={20} onChange={function (e) { setName(e.target.value); }}
          placeholder="Örnek: Kaplan, Yıldız, Şimşek..." className="focus-ring w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-lg" />
        <p className="text-xs text-slate-400 mt-2">🔒 Bu ad hiçbir yere kaydedilmez, internetten dışarı gönderilmez. Sadece bu ekranda görünür.</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        <BigButton onClick={onHome} className="bg-indigo-600 text-white">🏠 Ana Menü</BigButton>
        <BigButton onClick={onRestart} className="bg-rose-100 text-rose-700">🔄 Baştan Başla</BigButton>
      </div>
    </div>
  );
}

/* -------------------- BÜYÜKLERE NOTLAR -------------------- */
function ParentNotes({ onHome }) {
  const items = [
    { q: "Bu uygulamanın amacı nedir?", a: "7-10 yaş çocuklara internet ve bilgi güvenliğini korkutmadan, oyunlaştırılmış mini görevlerle öğretmektir. Güçlü şifre, kişisel bilgi, şüpheli mesaj ve link, uygulama izinleri, siber zorbalık ve bilginin doğruluğu gibi konuları kapsar." },
    { q: "Çocukla nasıl konuşmalıyım?", a: "Suçlayıcı olmadan, merak uyandırarak konuşun. 'Bunu yapma' yerine 'Böyle yaparsan daha güvende olursun' yaklaşımı kullanın. Çocuğun anlattıklarını sakin karşılayın; böylece tuhaf bir durumda size gelmekten çekinmez." },
    { q: "Şüpheli bir durumda çocuğa nasıl yaklaşmalıyım?", a: "Önce sakin kalın ve çocuğun suçlu hissetmemesini sağlayın. 'İyi ki bana söyledin' deyin. Mesaj/ekran görüntüsünü birlikte inceleyin, gerekirse engelle ve bildir özelliklerini birlikte kullanın." },
    { q: "Çocuğu korkutmadan güvenlik nasıl öğretilir?", a: "Küçük, somut örnekler ve oyunlarla. Karanlık siber suç anlatımları yerine 'kahraman olma' temasını kullanın. Doğru davranışı övün, yanlışta 'bir daha deneyelim' deyin." },
    { q: "Veri ve mahremiyet (KVKK) açısından durum nedir?", a: "Bu uygulama hiçbir kişisel veri toplamaz. Gerçek isim, adres, okul, telefon, fotoğraf veya konum istenmez. İlerleme yalnızca cihazın tarayıcısında (localStorage) saklanır; hiçbir veri sunucuya gönderilmez, reklam ve takip kodu yoktur." },
    { q: "Şifre Atölyesi güvenli mi?", a: "Evet. Çocuğun denediği şifre yalnızca o an ekranda değerlendirilir; kaydedilmez ve dışarı gönderilmez. Amaç, gerçek şifresini girmek değil, güçlü şifrenin nasıl oluşturulduğunu öğrenmektir." },
    { q: "Evde pekiştirmek için ipuçları", a: "• Şifreleri birlikte oluşturun (uzun ve karışık).\n• Yeni uygulamaların izinlerine birlikte bakın.\n• 'Tuhaf bir şey görürsen bana söyle' kuralını tekrar edin.\n• İnternette gördüğü şaşırtıcı bilgileri birlikte sorgulayın." },
  ];
  return (
    <div className="animate-pop">
      <div className="rounded-3xl p-6 text-white shadow-lg bg-gradient-to-br from-slate-700 to-slate-900">
        <h2 className="text-2xl md:text-3xl font-extrabold">👨‍👩‍👧 Büyüklere Notlar</h2>
        <p className="text-slate-200 mt-1">Ebeveyn ve öğretmenler için kısa rehber.</p>
      </div>
      <div className="grid gap-4 mt-5">
        {items.map(function (it, i) {
          return (
            <div key={i} className="bg-white rounded-2xl p-5 shadow border border-slate-100">
              <h3 className="font-extrabold text-slate-800 text-lg">{it.q}</h3>
              <p className="text-slate-600 mt-2 whitespace-pre-line leading-relaxed">{it.a}</p>
            </div>
          );
        })}
      </div>
      <div className="mt-6"><BigButton onClick={onHome} className="bg-indigo-600 text-white">🏠 Ana Menüye Dön</BigButton></div>
    </div>
  );
}

/* -------------------- ROZET ALANI -------------------- */
function BadgeShelf({ progress }) {
  const allBadges = SECTIONS.map(function (s) { return s.badge; });
  return (
    <div className="bg-white rounded-2xl p-5 shadow border border-slate-100">
      <h3 className="font-extrabold text-slate-800 text-lg mb-3">🏅 Rozetlerim</h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {allBadges.map(function (b) {
          const earned = progress.badges.indexOf(b.id) !== -1;
          return (
            <div key={b.id} title={b.name}
              className={"rounded-2xl p-3 text-center border-2 " + (earned ? "bg-amber-50 border-amber-300" : "bg-slate-50 border-slate-200 opacity-50")}>
              <div className="text-3xl">{earned ? b.emoji : "🔒"}</div>
              <div className="text-[11px] font-bold text-slate-600 mt-1 leading-tight">{b.name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------- AVATAR SEÇİCİ -------------------- */
function AvatarPicker({ current, onPick, onClose, canClose }) {
  return (
    <div className="animate-pop text-center">
      <div className="rounded-3xl p-6 md:p-8 text-white shadow-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500">
        <div className="text-6xl mb-2 animate-floaty">{current || "🦸"}</div>
        <h1 className="text-3xl font-extrabold">Kahramanını Seç!</h1>
        <p className="text-indigo-100 mt-2 font-semibold">Hangi kahraman olmak istersin? (İstediğin zaman değiştirebilirsin)</p>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 mt-6">
        {AVATARS.map(function (a) {
          return (
            <button key={a} onClick={function () { onPick(a); }}
              className={"focus-ring text-4xl rounded-2xl p-3 shadow active:scale-95 transition border-2 " + (current === a ? "bg-amber-100 border-amber-400" : "bg-white border-slate-200 hover:border-indigo-300")}
              aria-label={"Avatar " + a}>
              {a}
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex justify-center gap-3">
        {canClose && <BigButton onClick={onClose} className="bg-slate-100 text-slate-700">⬅️ Geri</BigButton>}
        {current && <BigButton onClick={canClose ? onClose : function () { onPick(current); }} className="bg-indigo-600 text-white">Hadi Başlayalım! ▶️</BigButton>}
      </div>
    </div>
  );
}

/* -------------------- ANA MENÜ -------------------- */
function Home({ progress, onOpenSection, onOpenFinal, onOpenParents, onRestart, onChangeAvatar, muted, onToggleMute }) {
  const completedCount = progress.completed.length;
  const allDone = completedCount === SECTIONS.length;
  return (
    <div className="animate-pop">
      <div className="rounded-3xl p-6 md:p-8 text-white shadow-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 text-center relative">
        <div className="absolute top-3 right-3 flex gap-2">
          <button onClick={onToggleMute} aria-label={muted ? "Sesi aç" : "Sesi kapat"} className="focus-ring bg-white/20 rounded-full w-10 h-10 text-xl active:scale-90 transition">{muted ? "🔇" : "🔊"}</button>
        </div>
        <button onClick={onChangeAvatar} className="focus-ring text-6xl mb-2 animate-floaty active:scale-90 transition" aria-label="Avatarı değiştir">{progress.avatar || "🦸"}</button>
        <h1 className="text-3xl md:text-4xl font-extrabold">Siber Kahraman Akademisi</h1>
        <p className="text-indigo-100 mt-2 font-semibold">Güvenli internetin kahramanı sensin! Bölümleri tamamla, yıldız ve rozet topla.</p>
        <div className="flex justify-center gap-4 mt-4">
          <div className="bg-white/20 rounded-2xl px-4 py-2"><Stars count={progress.stars} /></div>
          <div className="bg-white/20 rounded-2xl px-4 py-2 flex items-center gap-1 font-bold">🏅 {progress.badges.length}</div>
        </div>
      </div>
      <div className="mt-5"><ProgressBar value={completedCount} max={SECTIONS.length} /></div>
      <div className="grid gap-4 mt-6 sm:grid-cols-2">
        {SECTIONS.map(function (s, i) {
          const dn = progress.completed.indexOf(s.id) !== -1;
          return (
            <button key={s.id} onClick={function () { onOpenSection(s.id); }}
              className={"focus-ring text-left active:scale-[0.98] transition rounded-3xl p-5 shadow-lg text-white bg-gradient-to-br " + s.color}>
              <div className="flex items-start justify-between">
                <div className="text-4xl">{s.emoji}</div>
                {dn && <span className="bg-white/30 rounded-full px-3 py-1 text-sm font-bold">✅ Bitti</span>}
              </div>
              <div className="mt-3 text-xs font-bold opacity-90">BÖLÜM {i + 1}</div>
              <div className="text-xl font-extrabold leading-tight">{s.title}</div>
            </button>
          );
        })}
      </div>
      <button onClick={onOpenFinal} disabled={!allDone}
        className={"focus-ring w-full mt-5 active:scale-[0.99] transition rounded-3xl p-6 shadow-lg text-center font-extrabold text-white " + (allDone ? "bg-gradient-to-br from-amber-500 to-orange-600" : "bg-slate-300 cursor-not-allowed")}>
        <div className="text-4xl mb-1">{allDone ? "🏆" : "🔒"}</div>
        <div className="text-2xl">Final Görevi</div>
        <div className="text-sm font-semibold opacity-90 mt-1">
          {allDone ? "Tüm bölümler bitti! Sertifikanı kazanmaya hazır mısın?" : "Önce tüm bölümleri tamamla, sonra burası açılacak."}
          {progress.finalDone ? " (Tamamlandı ✅)" : ""}
        </div>
      </button>
      <div className="mt-6"><BadgeShelf progress={progress} /></div>
      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        <BigButton onClick={onOpenParents} className="bg-slate-800 text-white">👨‍👩‍👧 Büyüklere Notlar</BigButton>
        <BigButton onClick={onRestart} className="bg-rose-100 text-rose-700" ariaLabel="İlerlemeyi sıfırla ve baştan başla">🔄 Baştan Başla</BigButton>
      </div>
      <p className="text-center text-xs text-slate-400 mt-6 leading-relaxed">
        🔒 Bu uygulama hiçbir kişisel bilgi toplamaz. İlerlemen yalnızca bu cihazda saklanır.<br />
        Reklam yok • Takip yok • Veri dışarı gönderilmez.
      </p>
    </div>
  );
}

/* -------------------- BÖLÜM AKIŞI (intro → oyun → sonuç) -------------------- */
function SectionFlow({ section, onComplete, onHome }) {
  const [stage, setStage] = useState("intro");
  const [score, setScore] = useState(0);
  const [newBadge, setNewBadge] = useState(false);

  function handleFinish(total) {
    setScore(total);
    const earned = onComplete(section, total);
    setNewBadge(earned);
    setStage("result");
    window.scrollTo(0, 0);
  }

  if (stage === "intro") {
    return (
      <div className="animate-pop">
        <div className={"rounded-3xl p-6 md:p-8 text-white shadow-lg bg-gradient-to-br " + section.color}>
          <div className="text-6xl mb-2 animate-floaty">{section.emoji}</div>
          <h2 className="text-2xl md:text-3xl font-extrabold">{section.title}</h2>
        </div>
        <div className="bg-white rounded-3xl p-6 mt-5 shadow border border-slate-100">
          <p className="text-lg text-slate-700 leading-relaxed">{section.intro}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 justify-between">
          <BigButton onClick={onHome} className="bg-slate-100 text-slate-700">⬅️ Geri</BigButton>
          <BigButton onClick={function () { setStage("play"); window.scrollTo(0, 0); }} className="bg-indigo-600 text-white">Hadi Başlayalım! ▶️</BigButton>
        </div>
      </div>
    );
  }
  if (stage === "play") return <SectionPlay section={section} onFinish={handleFinish} />;
  return <SectionResult section={section} score={score} newBadge={newBadge} onHome={onHome} />;
}

/* -------------------- FINAL -------------------- */
function FinalFlow({ onComplete, onHome, onCertificate }) {
  const fx = useFX();
  const [stage, setStage] = useState("intro");
  const [result, setResult] = useState({ score: 0, total: 0 });

  function handleFinish(score, total) {
    setResult({ score: score, total: total });
    onComplete(score, total);
    fx.sound.win && fx.sound.win();
    fx.confetti();
    setStage("result");
    window.scrollTo(0, 0);
  }

  if (stage === "intro") {
    return (
      <div className="animate-pop text-center">
        <div className="rounded-3xl p-8 text-white shadow-lg bg-gradient-to-br from-amber-500 to-orange-600">
          <div className="text-6xl mb-2 animate-floaty">🏆</div>
          <h2 className="text-3xl font-extrabold">Final Görevi</h2>
          <p className="text-amber-50 mt-2 font-semibold">10 soru seni bekliyor. Öğrendiğin her şeyi göster, gerçek bir Siber Kahraman ol!</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <BigButton onClick={onHome} className="bg-slate-100 text-slate-700">⬅️ Geri</BigButton>
          <BigButton onClick={function () { setStage("play"); window.scrollTo(0, 0); }} className="bg-amber-600 text-white">Göreve Başla! ▶️</BigButton>
        </div>
      </div>
    );
  }
  if (stage === "play") return <Quiz questions={FINAL_QUESTIONS} onFinish={handleFinish} accent="from-amber-500 to-orange-600" />;
  return (
    <div className="animate-pop text-center">
      <div className="text-7xl mb-3 animate-floaty">🎉</div>
      <h2 className="text-3xl font-extrabold text-slate-800">Final Tamamlandı!</h2>
      <p className="text-xl text-slate-600 mt-2">{result.score} / {result.total} doğru! Sen artık bir <span className="font-bold text-amber-600">Siber Kahraman</span>'sın.</p>
      <div className="mt-8 flex flex-wrap gap-3 justify-center">
        <BigButton onClick={onCertificate} className="bg-amber-500 text-white">🏅 Sertifikamı Gör</BigButton>
        <BigButton onClick={onHome} className="bg-indigo-600 text-white">🏠 Ana Menü</BigButton>
      </div>
    </div>
  );
}

/* -------------------- ANA UYGULAMA -------------------- */
function App() {
  const [progress, setProgress] = useState(function () { return loadProgress() || defaultProgress(); });
  const [view, setView] = useState(function () {
    const p = loadProgress();
    return { name: (p && p.avatar) ? "home" : "onboard" };
  });
  const [confettiKey, setConfettiKey] = useState(0);
  const mutedRef = useRef(progress.muted);
  mutedRef.current = progress.muted;

  const soundRef = useRef(null);
  if (!soundRef.current) soundRef.current = makeSound(function () { return mutedRef.current; });

  const fx = useMemo(function () {
    return {
      confetti: function () { setConfettiKey(function (k) { return k + 1; }); },
      sound: soundRef.current,
      muted: progress.muted,
    };
  }, [progress.muted]);

  useEffect(function () { saveProgress(progress); }, [progress]);

  function goHome() { setView({ name: "home" }); window.scrollTo(0, 0); }

  function completeSection(section, score) {
    let earnedNew = false;
    setProgress(function (p) {
      earnedNew = p.badges.indexOf(section.badge.id) === -1;
      const badges = earnedNew ? p.badges.concat([section.badge.id]) : p.badges;
      const completed = p.completed.indexOf(section.id) !== -1 ? p.completed : p.completed.concat([section.id]);
      return Object.assign({}, p, { stars: p.stars + score, badges: badges, completed: completed });
    });
    if (earnedNew) { if (soundRef.current) soundRef.current.badge(); }
    return earnedNew;
  }

  function completeFinal(score) {
    setProgress(function (p) { return Object.assign({}, p, { finalDone: true, finalScore: score, stars: p.stars + score }); });
  }

  function restart() {
    if (!window.confirm("İlerlemen sıfırlanacak ve baştan başlayacaksın. Emin misin?")) return;
    const fresh = defaultProgress();
    setProgress(fresh); saveProgress(fresh);
    setView({ name: "onboard" }); window.scrollTo(0, 0);
  }

  function pickAvatar(a) {
    setProgress(function (p) { return Object.assign({}, p, { avatar: a }); });
  }
  function toggleMute() {
    setProgress(function (p) { return Object.assign({}, p, { muted: !p.muted }); });
  }

  let content;
  if (view.name === "onboard") {
    content = <AvatarPicker current={progress.avatar} onPick={function (a) { pickAvatar(a); goHome(); }} canClose={false} />;
  } else if (view.name === "avatar") {
    content = <AvatarPicker current={progress.avatar} onPick={pickAvatar} canClose={true} onClose={goHome} />;
  } else if (view.name === "home") {
    content = <Home progress={progress}
      onOpenSection={function (id) { setView({ name: "section", sectionId: id }); window.scrollTo(0, 0); }}
      onOpenFinal={function () { setView({ name: "final" }); window.scrollTo(0, 0); }}
      onOpenParents={function () { setView({ name: "parents" }); window.scrollTo(0, 0); }}
      onRestart={restart}
      onChangeAvatar={function () { setView({ name: "avatar" }); window.scrollTo(0, 0); }}
      muted={progress.muted} onToggleMute={toggleMute} />;
  } else if (view.name === "section") {
    const section = SECTIONS.filter(function (s) { return s.id === view.sectionId; })[0];
    content = <SectionFlow section={section} onComplete={completeSection} onHome={goHome} />;
  } else if (view.name === "final") {
    content = <FinalFlow onComplete={completeFinal} onHome={goHome} onCertificate={function () { setView({ name: "certificate" }); window.scrollTo(0, 0); }} />;
  } else if (view.name === "certificate") {
    content = <Certificate progress={progress} onHome={goHome} onRestart={restart} />;
  } else if (view.name === "parents") {
    content = <ParentNotes onHome={goHome} />;
  }

  return (
    <FX.Provider value={fx}>
      <Confetti fireKey={confettiKey} />
      <div className="min-h-full bg-gradient-to-b from-sky-100 via-indigo-50 to-purple-100">
        <div className="max-w-2xl mx-auto px-4 py-6 md:py-10">{content}</div>
      </div>
    </FX.Provider>
  );
}

/* -------------------- GÜVENLİ RENDER -------------------- */
try {
  if (typeof React === "undefined" || typeof ReactDOM === "undefined") {
    throw new Error("React kütüphaneleri yüklenemedi.");
  }
  var mount = document.getElementById("root");
  mount.innerHTML = "";
  ReactDOM.createRoot(mount).render(<App />);
  window.__sk_loaded = true;
} catch (e) {
  if (window.__sk_err) window.__sk_err(e && e.message ? e.message : String(e));
}

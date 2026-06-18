/* build.js — src/app.jsx içindeki JSX'i classic runtime ile derleyip
   index.html üretir. Tarayıcıda Babel'e gerek kalmaması için.
   Çalıştırma:  npm i -D @babel/core @babel/preset-react  &&  node build.js
   (Bu repoda node_modules yok; gerekirse yukarıdaki komutla kurulur.) */

const fs = require("fs");
const path = require("path");
const babel = require("@babel/core");

const jsx = fs.readFileSync(path.join(__dirname, "src", "app.jsx"), "utf8");
const compiled = babel.transformSync(jsx, {
  presets: [["@babel/preset-react", { runtime: "classic" }]],
}).code;

const html = `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Siber Kahraman Akademisi 🦸</title>
  <meta name="description" content="7-10 yaş çocuklar için eğlenceli, oyunlaştırılmış internet ve bilgi güvenliği eğitimi." />
  <script>
    // Beyaz sayfa yerine teşhis: bir hata olursa ekranda göster.
    window.__sk_err = function (msg) {
      var r = document.getElementById("root");
      if (r) r.innerHTML =
        '<div style="max-width:640px;margin:40px auto;padding:24px;font-family:sans-serif;' +
        'background:#fff;border:2px solid #fecaca;border-radius:16px;color:#991b1b;line-height:1.5">' +
        '<div style="font-size:40px">😕</div>' +
        '<h2 style="margin:8px 0">Uygulama yüklenemedi</h2>' +
        '<p>İnternet bağlantısı gerekiyor (React ve Tailwind dosyaları internetten yüklenir).</p>' +
        '<p style="color:#64748b;font-size:13px;margin-top:12px">Teknik bilgi: ' + msg + '</p></div>';
    };
    window.addEventListener("error", function (e) {
      if (window.__sk_loaded) return;
      window.__sk_err((e && e.message) ? e.message : "Bilinmeyen hata");
    });
  </script>
  <script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js" crossorigin
          onerror="window.__sk_err('React yuklenemedi (unpkg engellenmis olabilir).')"></script>
  <script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js" crossorigin
          onerror="window.__sk_err('ReactDOM yuklenemedi (unpkg engellenmis olabilir).')"></script>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    html, body, #root { height: 100%; }
    body { margin: 0; -webkit-tap-highlight-color: transparent; font-family: ui-rounded, "Segoe UI", system-ui, -apple-system, sans-serif; }
    @keyframes pop { 0% { transform: scale(0.6); opacity: 0; } 60% { transform: scale(1.08); } 100% { transform: scale(1); opacity: 1; } }
    @keyframes floaty { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
    @keyframes skfall { 0% { transform: translateY(-12vh) rotate(0deg); } 100% { transform: translateY(112vh) rotate(720deg); } }
    @keyframes wiggle { 0%,100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }
    @keyframes shake { 0%,100% { transform: translateX(0); } 20%,60% { transform: translateX(-6px); } 40%,80% { transform: translateX(6px); } }
    .animate-pop { animation: pop .35s ease-out both; }
    .animate-floaty { animation: floaty 3s ease-in-out infinite; }
    .animate-wiggle { animation: wiggle .5s ease-in-out 2; }
    .animate-shake { animation: shake .4s ease-in-out 1; }
    .focus-ring:focus-visible { outline: 4px solid #1d4ed8; outline-offset: 3px; border-radius: 1rem; }
  </style>
</head>
<body>
  <div id="root">
    <div style="display:flex;height:100%;align-items:center;justify-content:center;font-family:sans-serif;color:#6366f1;font-size:22px;font-weight:700">
      🦸 Yükleniyor…
    </div>
  </div>
  <noscript>
    <div style="padding:24px;font-family:sans-serif">Bu uygulama için tarayıcıda JavaScript açık olmalıdır.</div>
  </noscript>
  <script>
${compiled}
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, "index.html"), html);
console.log("index.html üretildi (" + html.length + " bayt).");

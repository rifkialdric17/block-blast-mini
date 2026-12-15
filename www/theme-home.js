(() => {
  const css = document.createElement("style");
  css.textContent = `
    #mHome{background:radial-gradient(circle at 20% 18%,rgba(56,189,248,.28),transparent 42%),radial-gradient(circle at 82% 24%,rgba(192,132,252,.26),transparent 40%),linear-gradient(180deg,#0f1f4b 0%,#0b132b 58%,#060a17 100%)!important;backdrop-filter:none!important}
    #mHome .card{background:linear-gradient(180deg,rgba(30,41,59,.86),rgba(15,23,42,.94))!important;border:1px solid rgba(148,163,184,.28)!important;border-radius:26px!important;padding:24px 18px 20px!important;gap:10px!important;box-shadow:0 24px 60px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.16)!important}
    .hero-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:2px}
    .hero-logo{display:grid;grid-template-columns:repeat(2,22px);gap:4px;padding:8px;border-radius:16px;background:rgba(15,23,42,.75);border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 24px rgba(0,0,0,.4);animation:heroFloat 2.8s ease-in-out infinite}
    .hero-cube{width:22px;height:22px;border-radius:6px;box-shadow:inset 0 3px 0 rgba(255,255,255,.42),inset 0 -3px 0 rgba(0,0,0,.3)}
    @keyframes heroFloat{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-6px) rotate(3deg)}}
    #mHome h2{font-size:26px!important;font-weight:900!important;letter-spacing:.03em;line-height:1.05;background:linear-gradient(180deg,#ffffff 0%,#fde047 62%,#fb923c 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 rgba(15,23,42,.85))}
    .hero-sub{font-size:10px;font-weight:800;letter-spacing:.24em;color:#93c5fd;text-transform:uppercase}
    .hero-stats{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin:2px 0 4px}
    #mCoin,#mLvlInfo{background:rgba(15,23,42,.75);border:1px solid rgba(250,204,21,.35);color:#fef08a;padding:5px 10px;border-radius:999px;font-size:11px;font-weight:800;opacity:1!important}
    #mLvlInfo{border-color:rgba(56,189,248,.4);color:#bae6fd}
    #mHome .btn{border-radius:15px!important;padding:13px 14px!important;font-size:15px!important;font-weight:800!important;background:rgba(51,65,85,.72)!important;border:1px solid rgba(148,163,184,.26)!important;color:#f8fafc!important;box-shadow:0 4px 0 rgba(2,6,23,.55);transition:transform .08s ease,box-shadow .08s ease}
    #mHome .btn:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(2,6,23,.55)}
    #mPlay{background:linear-gradient(180deg,#4ade80 0%,#16a34a 100%)!important;color:#052e16!important;border:none!important;font-size:17px!important;padding:15px!important;letter-spacing:.03em;box-shadow:0 5px 0 #14532d,0 12px 24px rgba(34,197,94,.32)!important}
    #mPlay:active{transform:translateY(4px)!important;box-shadow:0 1px 0 #14532d!important}
  `;
  document.head.appendChild(css);

  const card = document.querySelector("#mHome .card");
  if (!card) return;
  const title = card.querySelector("h2");
  if (title) {
    const hero = document.createElement("div");
    hero.className = "hero-wrap";
    hero.innerHTML = `<div class="hero-logo"><span class="hero-cube" style="background:#38bdf8"></span><span class="hero-cube" style="background:#fb7185"></span><span class="hero-cube" style="background:#facc15"></span><span class="hero-cube" style="background:#4ade80"></span></div>`;
    title.textContent = "BLOCK BLAST";
    const sub = document.createElement("div");
    sub.className = "hero-sub";
    sub.textContent = "MINI EDITION";
    card.insertBefore(hero, title);
    hero.appendChild(title);
    hero.appendChild(sub);
  }
  const coin = document.getElementById("mCoin");
  const lvl = document.getElementById("mLvlInfo");
  if (coin || lvl) {
    const row = document.createElement("div");
    row.className = "hero-stats";
    const anchor = coin || lvl;
    card.insertBefore(row, anchor);
    if (coin) row.appendChild(coin);
    if (lvl) row.appendChild(lvl);
  }
  const labels = [
    ["mShop", "🎨 Belanja Warna"],
    ["mDaily", "🎯 Misi Harian"],
    ["mSet", "⚙️ Pengaturan"]
  ];
  labels.forEach(([id, text]) => {
    const btn = document.getElementById(id);
    if (btn) btn.textContent = text;
  });
})();

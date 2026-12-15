(() => {
  const META_KEY = "block_blast_mini_meta_v1";
  const SKINS = [
    { id: "klasik", name: "Klasik", price: 0, colors: ["#38bdf8", "#fb7185", "#4ade80", "#facc15", "#c084fc", "#fb923c"] },
    { id: "neon", name: "Neon", price: 40, colors: ["#22d3ee", "#f472b6", "#a3e635", "#fde047", "#a78bfa", "#fb7185"] },
    { id: "pastel", name: "Pastel", price: 80, colors: ["#93c5fd", "#fda4af", "#86efac", "#fde68a", "#d8b4fe", "#fdba74"] },
    { id: "sunset", name: "Sunset", price: 120, colors: ["#fb7185", "#f97316", "#facc15", "#e879f9", "#f43f5e", "#fbbf24"] },
    { id: "galaxy", name: "Galaxy", price: 160, colors: ["#818cf8", "#38bdf8", "#c084fc", "#2dd4bf", "#f472b6", "#60a5fa"] }
  ];
  const loadMeta = () => {
    try {
      const m = JSON.parse(localStorage.getItem(META_KEY) || "null");
      if (m && Array.isArray(m.owned)) return m;
    } catch (e) {}
    return { coins: 0, owned: ["klasik"], skin: "klasik", vib: true, lastScore: 0 };
  };
  let meta = loadMeta();
  const saveMeta = () => { try { localStorage.setItem(META_KEY, JSON.stringify(meta)); } catch (e) {} };
  const applySkin = (id) => {
    const sk = SKINS.find((s) => s.id === id) || SKINS[0];
    if (typeof COLORS !== "undefined") COLORS.splice(0, COLORS.length, ...sk.colors);
    if (typeof renderBoard === "function") renderBoard();
    if (typeof renderTray === "function") renderTray();
  };
  const css = document.createElement("style");
  css.textContent = `.ov{position:fixed;inset:0;z-index:120;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(2,6,23,.82);backdrop-filter:blur(6px)}.ov.hide{display:none}.card{width:100%;max-width:320px;max-height:86vh;overflow-y:auto;background:var(--modal-bg);color:var(--text);border:1px solid var(--border);border-radius:20px;padding:20px 16px;display:flex;flex-direction:column;gap:9px;text-align:center}.btn{border:1px solid var(--border);border-radius:12px;padding:11px;font-size:14px;font-weight:800;cursor:pointer;background:rgba(148,163,184,.2);color:var(--text)}.btn.main{background:#22c55e;color:#052e16;border:none}.row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:12px;background:rgba(148,163,184,.12);font-size:13px;text-align:left}.dots{display:flex;gap:3px;margin-top:3px}.dot{width:11px;height:11px;border-radius:3px}.pill{font-size:12px;font-weight:700;opacity:.85}.pbar{width:100%;display:grid;grid-template-columns:auto 1fr 1fr;gap:6px;align-items:center}.cpill{border:1px solid var(--border);border-radius:11px;padding:8px 9px;font-size:12px;font-weight:800;background:var(--panel);color:#facc15;white-space:nowrap}.pbtn{border:1px solid var(--border);border-radius:11px;padding:8px 6px;font-size:12px;font-weight:800;background:var(--panel);color:var(--text);cursor:pointer}`;
  document.head.appendChild(css);
  const el = document.createElement("div");
  el.innerHTML = `<div id="mHome" class="ov"><div class="card"><h2>Block Blast Mini</h2><div id="mCoin" class="pill">Koin: 0</div><button id="mPlay" class="btn main" type="button">Bermain</button><button id="mShop" class="btn" type="button">Belanja</button><button id="mSet" class="btn" type="button">Pengaturan</button></div></div><div id="mShopBox" class="ov hide"><div class="card"><h3>Belanja Warna</h3><div id="sCoin" class="pill">Koin: 0</div><div id="sList" style="display:flex;flex-direction:column;gap:7px"></div><button id="sBack" class="btn" type="button">Kembali</button></div></div><div id="mSetBox" class="ov hide"><div class="card"><h3>Pengaturan</h3><button id="setSnd" class="btn" type="button">Suara: Aktif</button><button id="setVib" class="btn" type="button">Getar: Aktif</button><button id="setThm" class="btn" type="button">Tema: Gelap</button><button id="setBack" class="btn" type="button">Kembali</button></div></div>`;
  document.body.appendChild(el);
  const q = (id) => document.getElementById(id);
  const pbar = document.createElement("div");
  pbar.className = "pbar";
  pbar.innerHTML = `<div id="gCoin" class="cpill">🪙 30</div><button id="pReroll" class="pbtn" type="button">🎲 Acak 3 (25)</button><button id="pBomb" class="pbtn" type="button">💣 Bom Tengah (45)</button>`;
  if (trayEl && trayEl.parentNode) trayEl.parentNode.insertBefore(pbar, trayEl);
  const hasProgress = () => {
    try {
      const d = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
      return Boolean(d && (d.score > 0 || (d.grid && d.grid.some((r) => r.some(Boolean)))));
    } catch (e) { return false; }
  };
  const syncCoin = () => {
    meta = loadMeta();
    const cur = Number(scoreEl.textContent) || 0;
    if (cur < meta.lastScore) meta.lastScore = cur;
    else if (cur > meta.lastScore) meta.coins += Math.floor((cur - meta.lastScore) / 5);
    if (cur > meta.lastScore) meta.lastScore = cur;
    saveMeta();
    q("mCoin").textContent = `Koin: ${meta.coins}`;
    q("sCoin").textContent = `Koin: ${meta.coins}`;
    q("gCoin").textContent = `🪙 ${meta.coins}`;
  };
  const buyPower = (id, price) => {
    syncCoin();
    if (meta.coins < price) { if (typeof showBanner === "function") showBanner(`BUTUH ${price} KOIN`); return; }
    meta.coins -= price; saveMeta(); syncCoin();
    if (id === "reroll" && typeof refillTray === "function") {
      refillTray();
      if (typeof showBanner === "function") showBanner("BALOK DIACAK!");
    } else if (id === "bomb" && typeof grid !== "undefined") {
      for (let r = 2; r <= 5; r++) for (let c = 2; c <= 5; c++) if (grid[r]) grid[r][c] = null;
      if (typeof renderBoard === "function") renderBoard();
      if (typeof showBanner === "function") showBanner("AREA TENGAH BERSIH!");
    }
    if (typeof saveState === "function") saveState();
    if (typeof playTone === "function") playTone(620, 0.14, "triangle", 0.15);
  };
  const openHome = () => {
    syncCoin();
    q("mPlay").textContent = hasProgress() ? "Lanjutkan" : "Bermain";
    q("mHome").classList.remove("hide");
    q("mShopBox").classList.add("hide");
    q("mSetBox").classList.add("hide");
  };
  const renderShop = () => {
    syncCoin();
    const list = q("sList"); list.innerHTML = "";
    SKINS.forEach((sk) => {
      const owned = meta.owned.includes(sk.id), active = meta.skin === sk.id;
      const row = document.createElement("div"); row.className = "row";
      const dots = sk.colors.slice(0, 4).map((c) => `<span class="dot" style="background:${c}"></span>`).join("");
      row.innerHTML = `<div><strong>${sk.name}</strong><div class="dots">${dots}</div></div>`;
      const b = document.createElement("button"); b.className = active ? "btn main" : "btn"; b.type = "button";
      b.style.padding = "7px 10px"; b.style.fontSize = "12px";
      b.textContent = active ? "Dipakai" : owned ? "Pakai" : `${sk.price} Koin`;
      b.onclick = () => {
        if (!owned) { if (meta.coins < sk.price) return; meta.coins -= sk.price; meta.owned.push(sk.id); }
        meta.skin = sk.id; saveMeta(); applySkin(sk.id); renderShop();
      };
      row.appendChild(b); list.appendChild(row);
    });
  };
  const syncSet = () => {
    q("setSnd").textContent = `Suara: ${soundBtn.textContent === "🔇" ? "Mati" : "Aktif"}`;
    q("setVib").textContent = `Getar: ${meta.vib ? "Aktif" : "Mati"}`;
    q("setThm").textContent = `Tema: ${document.body.classList.contains("light") ? "Terang" : "Gelap"}`;
  };
  const origVib = navigator.vibrate ? navigator.vibrate.bind(navigator) : null;
  if (origVib) navigator.vibrate = (ms) => (meta.vib ? origVib(ms) : false);
  const homeBtn = document.createElement("button");
  homeBtn.className = "icon-btn"; homeBtn.type = "button"; homeBtn.textContent = "🏠";
  homeBtn.onclick = openHome;
  document.querySelector(".actions").prepend(homeBtn);
  q("pReroll").onclick = () => buyPower("reroll", 25);
  q("pBomb").onclick = () => buyPower("bomb", 45);
  q("mPlay").onclick = () => { syncCoin(); q("mHome").classList.add("hide"); };
  q("mShop").onclick = () => { q("mHome").classList.add("hide"); q("mShopBox").classList.remove("hide"); renderShop(); };
  q("sBack").onclick = openHome;
  q("mSet").onclick = () => { q("mHome").classList.add("hide"); q("mSetBox").classList.remove("hide"); syncSet(); };
  q("setBack").onclick = openHome;
  q("setSnd").onclick = () => { soundBtn.click(); syncSet(); };
  q("setVib").onclick = () => { meta.vib = !meta.vib; saveMeta(); syncSet(); };
  q("setThm").onclick = () => { themeBtn.click(); syncSet(); };
  new MutationObserver(syncCoin).observe(scoreEl, { childList: true, characterData: true, subtree: true });
  applySkin(meta.skin);
  openHome();
})();

(() => {
  const META_KEY = "block_blast_mini_meta_v1";
  const FX_OWNED_KEY = "block_blast_mini_fx_owned_v1";
  const FX_SKINS = [
    { id: "aurora", name: "Aurora ✨", price: 200, cls: "fx-aurora", colors: ["#2dd4bf", "#38bdf8", "#818cf8", "#c084fc", "#34d399", "#60a5fa"] },
    { id: "lava", name: "Lava 🔥", price: 240, cls: "fx-lava", colors: ["#ef4444", "#f97316", "#facc15", "#dc2626", "#fb923c", "#fde047"] },
    { id: "cyber", name: "Cyber ⚡", price: 280, cls: "fx-cyber", colors: ["#06b6d4", "#ec4899", "#8b5cf6", "#22d3ee", "#f43f5e", "#a855f7"] },
    { id: "kristal", name: "Kristal 💎", price: 320, cls: "fx-kristal", colors: ["#e0f2fe", "#7dd3fc", "#bae6fd", "#a5f3fc", "#c4b5fd", "#93c5fd"] }
  ];
  const ALL_CLS = FX_SKINS.map((s) => s.cls);
  const q = (id) => document.getElementById(id);
  const loadFxOwned = () => {
    try {
      const a = JSON.parse(localStorage.getItem(FX_OWNED_KEY) || "[]");
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  };
  const saveFxOwned = (arr) => {
    try { localStorage.setItem(FX_OWNED_KEY, JSON.stringify([...new Set(arr)])); } catch (e) {}
  };
  const loadMeta = () => {
    let m = { coins: 30, owned: ["klasik"], skin: "klasik", vib: true, lastScore: 0 };
    try {
      const parsed = JSON.parse(localStorage.getItem(META_KEY) || "null");
      if (parsed && Array.isArray(parsed.owned)) m = parsed;
    } catch (e) {}
    const fxOwned = loadFxOwned();
    FX_SKINS.forEach((s) => {
      if (m.owned.includes(s.id) && !fxOwned.includes(s.id)) fxOwned.push(s.id);
      if (fxOwned.includes(s.id) && !m.owned.includes(s.id)) m.owned.push(s.id);
    });
    saveFxOwned(fxOwned);
    return m;
  };
  const saveMeta = (m) => {
    const fxOwned = loadFxOwned();
    FX_SKINS.forEach((s) => {
      if (m.owned.includes(s.id) && !fxOwned.includes(s.id)) fxOwned.push(s.id);
    });
    saveFxOwned(fxOwned);
    try { localStorage.setItem(META_KEY, JSON.stringify(m)); } catch (e) {}
  };
  const css = document.createElement("style");
  css.textContent = `
    body.fx-aurora .cell.filled,body.fx-aurora .mini-cell.on,body.fx-aurora .ghost-cell.on,.pv-grid.fx-aurora i{animation:fxAurora 2.6s ease-in-out infinite;box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 0 10px rgba(45,212,191,.55)}
    @keyframes fxAurora{0%,100%{filter:hue-rotate(0deg) brightness(1.05)}50%{filter:hue-rotate(28deg) brightness(1.22)}}
    body.fx-lava .cell.filled,body.fx-lava .mini-cell.on,body.fx-lava .ghost-cell.on,.pv-grid.fx-lava i{animation:fxLava 1.5s ease-in-out infinite;box-shadow:inset 0 2px 0 rgba(254,240,138,.65),0 0 11px rgba(249,115,22,.65)}
    @keyframes fxLava{0%,100%{filter:brightness(1) saturate(1.1)}50%{filter:brightness(1.28) saturate(1.35)}}
    body.fx-cyber .cell.filled,body.fx-cyber .mini-cell.on,body.fx-cyber .ghost-cell.on,.pv-grid.fx-cyber i{animation:fxCyber 1.8s linear infinite;outline:1px solid rgba(255,255,255,.45);box-shadow:0 0 10px rgba(236,72,153,.55),inset 0 0 8px rgba(34,211,238,.45)}
    @keyframes fxCyber{0%,100%{filter:brightness(1.06)}48%{filter:brightness(1.28)}50%{filter:brightness(.92)}}
    body.fx-kristal .cell.filled,body.fx-kristal .mini-cell.on,body.fx-kristal .ghost-cell.on,.pv-grid.fx-kristal i{position:relative;overflow:hidden;box-shadow:inset 0 3px 4px rgba(255,255,255,.8),inset 0 -3px 4px rgba(14,116,144,.45),0 0 9px rgba(186,230,253,.55)}
    body.fx-kristal .cell.filled::before,.pv-grid.fx-kristal i::before{content:"";position:absolute;inset:-40%;background:linear-gradient(120deg,transparent 35%,rgba(255,255,255,.72) 50%,transparent 65%);animation:fxShine 2.4s ease-in-out infinite;pointer-events:none}
    @keyframes fxShine{0%{transform:translateX(-70%)}60%,100%{transform:translateX(70%)}}
  `;
  document.head.appendChild(css);

  const syncBaseButtons = () => {
    const list = q("sList");
    if (!list) return;
    const activeId = loadMeta().skin;
    const fxActive = FX_SKINS.some((s) => s.id === activeId);
    list.querySelectorAll(".row:not([data-fx]) button").forEach((b) => {
      if (fxActive) b.classList.remove("main");
    });
  };

  const applyFx = (id) => {
    document.body.classList.remove(...ALL_CLS);
    const sk = FX_SKINS.find((s) => s.id === id);
    if (!sk) return;
    document.body.classList.add(sk.cls);
    if (typeof COLORS !== "undefined") COLORS.splice(0, COLORS.length, ...sk.colors);
    if (typeof renderBoard === "function") renderBoard();
    if (typeof renderTray === "function") renderTray();
  };

  const injectRows = () => {
    const list = q("sList");
    if (!list) return;
    const meta = loadMeta();
    FX_SKINS.forEach((sk) => {
      if (list.querySelector(`[data-fx="${sk.id}"]`)) return;
      const owned = meta.owned.includes(sk.id), active = meta.skin === sk.id;
      const row = document.createElement("div");
      row.className = "row";
      row.dataset.fx = sk.id;
      const dots = sk.colors.slice(0, 4).map((c) => `<span class="dot" style="background:${c}"></span>`).join("");
      row.innerHTML = `<div><strong>${sk.name}</strong><div class="dots">${dots}</div></div>`;
      const b = document.createElement("button");
      b.className = active ? "btn main" : "btn";
      b.type = "button";
      b.style.padding = "7px 10px";
      b.style.fontSize = "12px";
      b.textContent = active ? "Dipakai" : owned ? "Pakai" : `${sk.price} Koin`;
      b.onclick = () => {
        const cur = loadMeta();
        if (!cur.owned.includes(sk.id)) {
          if (cur.coins < sk.price) {
            if (typeof showBanner === "function") showBanner(`BUTUH ${sk.price} KOIN`);
            return;
          }
          cur.coins -= sk.price;
          cur.owned.push(sk.id);
        }
        cur.skin = sk.id;
        saveMeta(cur);
        ["mCoin", "sCoin"].forEach((id) => { if (q(id)) q(id).textContent = q(id).textContent.replace(/\d+/, String(cur.coins)); });
        if (q("gCoin")) q("gCoin").textContent = `🪙 ${cur.coins}`;
        applyFx(sk.id);
        list.querySelectorAll("[data-fx]").forEach((n) => n.remove());
        injectRows();
        syncBaseButtons();
      };
      row.appendChild(b);
      list.appendChild(row);
    });
    syncBaseButtons();
  };

  const sList = q("sList");
  if (sList) {
    sList.addEventListener("click", (e) => {
      const row = e.target.closest(".row");
      if (!row) return;
      if (e.target.tagName !== "BUTTON") {
        const pv = document.querySelector(".pv-grid");
        if (!pv) return;
        pv.classList.remove(...ALL_CLS);
        const sk = FX_SKINS.find((s) => s.id === row.dataset.fx);
        if (!sk) return;
        pv.innerHTML = Array.from({ length: 9 }, (_, i) => `<i style="background:${sk.colors[i % sk.colors.length]}"></i>`).join("");
        pv.classList.add(sk.cls, "on");
        clearTimeout(pv._t);
        pv._t = setTimeout(() => pv.classList.remove("on", ...ALL_CLS), 3000);
        return;
      }
      if (!row.dataset.fx) {
        setTimeout(() => {
          saveMeta(loadMeta());
          document.body.classList.remove(...ALL_CLS);
          sList.querySelectorAll("[data-fx]").forEach((n) => n.remove());
          injectRows();
        }, 25);
      }
    });
    new MutationObserver(() => {
      if (!sList.querySelector("[data-fx]")) injectRows();
      else syncBaseButtons();
    }).observe(sList, { childList: true });
  }

  applyFx(loadMeta().skin);
  injectRows();
})();

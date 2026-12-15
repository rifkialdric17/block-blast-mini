(() => {
  const META_KEY = "block_blast_mini_meta_v1";
  const TITLE_KEY = "block_blast_mini_title_v1";
  const TITLES = [
    { id: "rookie", name: "Gelar: Pemula", badge: "🌱 Pemula", price: 0, bg: "rgba(56,189,248,.18)", bd: "rgba(56,189,248,.5)", col: "#bae6fd", glow: "" },
    { id: "architect", name: "Gelar: Arsitek Balok", badge: "🧱 Arsitek Balok", price: 100, bg: "rgba(74,222,128,.18)", bd: "rgba(74,222,128,.55)", col: "#bbf7d0", glow: "" },
    { id: "combo", name: "Gelar: Raja Combo", badge: "⚡ Raja Combo", price: 160, bg: "rgba(192,132,252,.22)", bd: "rgba(192,132,252,.6)", col: "#e9d5ff", glow: "0 0 10px rgba(192,132,252,.4)" },
    { id: "sultan", name: "Gelar: Sultan Koin", badge: "👑 Sultan Koin", price: 240, bg: "rgba(250,204,21,.2)", bd: "rgba(250,204,21,.65)", col: "#fef08a", glow: "0 0 12px rgba(250,204,21,.45)" },
    { id: "warlord", name: "Gelar: Penakluk Grid", badge: "⚔️ Penakluk Grid", price: 300, bg: "linear-gradient(90deg,rgba(14,165,233,.28),rgba(59,130,246,.28))", bd: "#38bdf8", col: "#e0f2fe", glow: "0 0 12px rgba(56,189,248,.5)" },
    { id: "inferno", name: "Gelar: Penguasa Bara", badge: "🔥 Penguasa Bara", price: 360, bg: "linear-gradient(90deg,rgba(220,38,38,.34),rgba(234,88,12,.34))", bd: "#fb923c", col: "#ffedd5", glow: "0 0 14px rgba(249,115,22,.6)" },
    { id: "dragon", name: "Gelar: Naga Puzzle", badge: "🐉 Naga Puzzle", price: 440, bg: "linear-gradient(90deg,rgba(16,185,129,.3),rgba(234,179,8,.28))", bd: "#34d399", col: "#fef9c3", glow: "0 0 14px rgba(52,211,153,.55)" },
    { id: "reaper", name: "Gelar: Legenda Abadi", badge: "💀 Legenda Abadi", price: 540, bg: "linear-gradient(90deg,rgba(15,23,42,.9),rgba(136,19,55,.65))", bd: "#fb7185", col: "#ffe4e6", glow: "0 0 15px rgba(244,63,94,.65)" },
    { id: "cosmos", name: "Gelar: Dewa Kosmos", badge: "🌌 Dewa Kosmos", price: 680, bg: "linear-gradient(90deg,rgba(79,70,229,.45),rgba(236,72,153,.4),rgba(6,182,212,.4))", bd: "#e879f9", col: "#ffffff", glow: "0 0 16px rgba(232,121,249,.7)" }
  ];
  const q = (id) => document.getElementById(id);
  const loadSt = () => {
    try {
      const d = JSON.parse(localStorage.getItem(TITLE_KEY) || "null");
      if (d && Array.isArray(d.owned)) return d;
    } catch (e) {}
    return { active: "rookie", owned: ["rookie"] };
  };
  let st = loadSt();
  const saveSt = () => { try { localStorage.setItem(TITLE_KEY, JSON.stringify(st)); } catch (e) {} };
  const getCoins = () => {
    try { return Number((JSON.parse(localStorage.getItem(META_KEY) || "{}")).coins) || 0; } catch (e) { return 0; }
  };
  const spendCoins = (amt) => {
    try {
      const m = JSON.parse(localStorage.getItem(META_KEY) || "null") || { coins: 30, owned: ["klasik"], skin: "klasik", vib: true, lastScore: 0 };
      if ((Number(m.coins) || 0) < amt) return false;
      m.coins = Number(m.coins) - amt;
      localStorage.setItem(META_KEY, JSON.stringify(m));
      ["mCoin", "sCoin"].forEach((id) => { if (q(id)) q(id).textContent = q(id).textContent.replace(/\d+/, String(m.coins)); });
      if (q("gCoin")) q("gCoin").textContent = `🪙 ${m.coins}`;
      return true;
    } catch (e) { return false; }
  };

  const css = document.createElement("style");
  css.textContent = `@keyframes badgePulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}#homeTitleBadge.epic{animation:badgePulse 2.2s ease-in-out infinite}`;
  document.head.appendChild(css);

  const badgeEl = document.createElement("div");
  badgeEl.id = "homeTitleBadge";
  badgeEl.style.cssText = "display:inline-block;margin:2px auto 0;padding:5px 13px;border-radius:999px;font-size:11px;font-weight:900;letter-spacing:.04em;border:1px solid transparent";
  const heroWrap = document.querySelector("#mHome .hero-wrap");
  const homeCard = document.querySelector("#mHome .card");
  if (heroWrap) heroWrap.appendChild(badgeEl);
  else if (homeCard) homeCard.insertBefore(badgeEl, homeCard.children[1] || null);

  const applyTitle = (id) => {
    const t = TITLES.find((x) => x.id === id) || TITLES[0];
    badgeEl.textContent = t.badge;
    badgeEl.style.background = t.bg;
    badgeEl.style.borderColor = t.bd;
    badgeEl.style.color = t.col;
    badgeEl.style.boxShadow = t.glow || "none";
    badgeEl.classList.toggle("epic", t.price >= 300);
  };

  const shelf = document.createElement("div");
  shelf.id = "titleShelf";
  shelf.style.cssText = "display:flex;flex-direction:column;gap:7px;margin-top:4px;padding-top:8px;border-top:1px solid var(--border)";
  const shopCard = document.querySelector("#mShopBox .card");
  const sBack = q("sBack");
  if (shopCard) shopCard.insertBefore(shelf, sBack || null);

  const refresh = () => {
    shelf.innerHTML = `<div class="pill">Gelar Profil</div>`;
    TITLES.forEach((t) => {
      const owned = st.owned.includes(t.id), active = st.active === t.id;
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `<div><strong>${t.badge}</strong></div>`;
      row.onclick = (e) => {
        if (e.target.tagName === "BUTTON") return;
        const pv = q("livePvName");
        if (pv) {
          pv.textContent = t.badge;
          pv.style.color = t.col;
        }
      };
      const btn = document.createElement("button");
      btn.className = active ? "btn main" : "btn";
      btn.type = "button";
      btn.style.padding = "7px 10px";
      btn.style.fontSize = "12px";
      btn.textContent = active ? "Dipakai" : owned ? "Pakai" : `${t.price} Koin`;
      btn.onclick = (e) => {
        e.stopPropagation();
        if (!st.owned.includes(t.id)) {
          if (getCoins() < t.price || !spendCoins(t.price)) {
            if (typeof showBanner === "function") showBanner(`BUTUH ${t.price} KOIN`);
            return;
          }
          st.owned.push(t.id);
        }
        st.active = t.id;
        saveSt();
        applyTitle(t.id);
        refresh();
      };
      row.appendChild(btn);
      shelf.appendChild(row);
    });
  };

  applyTitle(st.active);
  refresh();
})();

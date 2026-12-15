(() => {
  const META_KEY = "block_blast_mini_meta_v1";
  const WALL_KEY = "block_blast_mini_wall_v1";
  const WALLS = [
    { id: "default", name: "Arena: Bawaan", price: 0, bg: "" },
    { id: "dusk", name: "Arena: Senja Ungu", price: 110, bg: "radial-gradient(circle at 20% 15%,#7e22ce 0%,#311042 48%,#0f071a 100%)" },
    { id: "emerald", name: "Arena: Hutan Zamrud", price: 130, bg: "radial-gradient(circle at 80% 15%,#059669 0%,#064e3b 50%,#041f18 100%)" },
    { id: "crimson", name: "Arena: Bara Malam", price: 150, bg: "radial-gradient(circle at 50% 10%,#b91c1c 0%,#450a0a 52%,#120505 100%)" },
    { id: "starry", name: "Arena: Langit Bintang", price: 180, bg: "radial-gradient(2px 2px at 20% 25%,#fff,transparent),radial-gradient(2px 2px at 72% 18%,#fde047,transparent),radial-gradient(1.5px 1.5px at 45% 68%,#bae6fd,transparent),radial-gradient(2px 2px at 84% 74%,#fff,transparent),radial-gradient(circle at top,#1e3a8a 0%,#090d1e 65%,#02040a 100%)" }
  ];
  const q = (id) => document.getElementById(id);
  const loadSt = () => {
    try {
      const d = JSON.parse(localStorage.getItem(WALL_KEY) || "null");
      if (d && Array.isArray(d.owned)) return d;
    } catch (e) {}
    return { active: "default", owned: ["default"] };
  };
  let st = loadSt();
  const saveSt = () => { try { localStorage.setItem(WALL_KEY, JSON.stringify(st)); } catch (e) {} };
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

  const applyWall = (id) => {
    const w = WALLS.find((x) => x.id === id) || WALLS[0];
    if (w.bg) {
      document.documentElement.style.background = w.bg;
      document.body.style.background = w.bg;
    } else {
      document.documentElement.style.background = "";
      document.body.style.background = "";
    }
  };

  const shelf = document.createElement("div");
  shelf.id = "wallShelf";
  shelf.style.cssText = "display:flex;flex-direction:column;gap:7px;margin-top:4px;padding-top:8px;border-top:1px solid var(--border)";
  const shopCard = document.querySelector("#mShopBox .card");
  const sBack = q("sBack");
  if (shopCard) shopCard.insertBefore(shelf, sBack || null);

  const refresh = () => {
    shelf.innerHTML = `<div class="pill">Wallpaper Arena</div>`;
    WALLS.forEach((w) => {
      const owned = st.owned.includes(w.id), active = st.active === w.id;
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `<div><strong>${w.name}</strong></div>`;
      row.onclick = (e) => {
        if (e.target.tagName === "BUTTON") return;
        const pvBox = q("liveShopPv");
        if (pvBox) pvBox.style.background = w.bg || "var(--modal-bg)";
      };
      const btn = document.createElement("button");
      btn.className = active ? "btn main" : "btn";
      btn.type = "button";
      btn.style.padding = "7px 10px";
      btn.style.fontSize = "12px";
      btn.textContent = active ? "Dipakai" : owned ? "Pakai" : `${w.price} Koin`;
      btn.onclick = (e) => {
        e.stopPropagation();
        if (!st.owned.includes(w.id)) {
          if (getCoins() < w.price || !spendCoins(w.price)) {
            if (typeof showBanner === "function") showBanner(`BUTUH ${w.price} KOIN`);
            return;
          }
          st.owned.push(w.id);
        }
        st.active = w.id;
        saveSt();
        applyWall(w.id);
        refresh();
      };
      row.appendChild(btn);
      shelf.appendChild(row);
    });
  };

  applyWall(st.active);
  refresh();
})();

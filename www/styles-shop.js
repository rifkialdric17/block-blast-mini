(() => {
  const META_KEY = "block_blast_mini_meta_v1";
  const STYLE_KEY = "block_blast_mini_styles_v1";
  const BLOCKS = [
    { id: "std", name: "Bentuk: Standar", price: 0, cls: "" },
    { id: "bevel", name: "Bentuk: Permata", price: 90, cls: "bs-bevel" },
    { id: "round", name: "Bentuk: Kapsul", price: 110, cls: "bs-round" },
    { id: "outline", name: "Bentuk: Garis Neon", price: 140, cls: "bs-outline" }
  ];
  const BOARDS = [
    { id: "night", name: "Papan: Biru Malam", price: 0, cls: "" },
    { id: "wood", name: "Papan: Kayu Hangat", price: 100, cls: "bd-wood" },
    { id: "carbon", name: "Papan: Karbon", price: 130, cls: "bd-carbon" },
    { id: "glass", name: "Papan: Kaca Es", price: 160, cls: "bd-glass" }
  ];
  const q = (id) => document.getElementById(id);
  const loadSt = () => {
    try {
      const s = JSON.parse(localStorage.getItem(STYLE_KEY) || "null");
      if (s && Array.isArray(s.ownedB) && Array.isArray(s.ownedD)) return s;
    } catch (e) {}
    return { block: "std", board: "night", ownedB: ["std"], ownedD: ["night"] };
  };
  let st = loadSt();
  const saveSt = () => { try { localStorage.setItem(STYLE_KEY, JSON.stringify(st)); } catch (e) {} };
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
  css.textContent = `
    body.bs-bevel .cell.filled,body.bs-bevel .mini-cell.on,body.bs-bevel .ghost-cell.on{border-radius:3px!important;box-shadow:inset 4px 4px 0 rgba(255,255,255,.5),inset -4px -4px 0 rgba(0,0,0,.42)!important}
    body.bs-round .cell.filled,body.bs-round .mini-cell.on,body.bs-round .ghost-cell.on{border-radius:42%!important}
    body.bs-outline .cell.filled,body.bs-outline .mini-cell.on,body.bs-outline .ghost-cell.on{background:#0f172a!important;border:2.5px solid var(--block-color,#38bdf8)!important;box-shadow:inset 0 0 8px var(--block-color,#38bdf8),0 0 6px var(--block-color,#38bdf8)!important}
    body.bd-wood .board-wrap{background:linear-gradient(145deg,#4a2f1d,#2d1b10)!important;border-color:rgba(217,119,6,.45)!important}
    body.bd-wood .cell:not(.filled){background:#3c2516!important}
    body.bd-carbon .board-wrap{background:repeating-linear-gradient(45deg,#111827 0 6px,#1f2937 6px 12px)!important;border-color:rgba(148,163,184,.35)!important}
    body.bd-carbon .cell:not(.filled){background:rgba(15,23,42,.82)!important}
    body.bd-glass .board-wrap{background:linear-gradient(160deg,rgba(186,230,253,.28),rgba(30,58,138,.45))!important;border-color:rgba(224,242,254,.55)!important;backdrop-filter:blur(8px)}
    body.bd-glass .cell:not(.filled){background:rgba(255,255,255,.12)!important}
    #styleShelf{display:flex;flex-direction:column;gap:7px;margin-top:4px;padding-top:8px;border-top:1px solid var(--border)}
  `;
  document.head.appendChild(css);

  const applyAll = () => {
    document.body.classList.remove(...BLOCKS.map((x) => x.cls).filter(Boolean), ...BOARDS.map((x) => x.cls).filter(Boolean));
    const b = BLOCKS.find((x) => x.id === st.block);
    const d = BOARDS.find((x) => x.id === st.board);
    if (b && b.cls) document.body.classList.add(b.cls);
    if (d && d.cls) document.body.classList.add(d.cls);
    if (typeof renderBoard === "function") renderBoard();
    if (typeof renderTray === "function") renderTray();
  };

  const shelf = document.createElement("div");
  shelf.id = "styleShelf";
  const shopCard = document.querySelector("#mShopBox .card");
  const sBack = q("sBack");
  if (shopCard) shopCard.insertBefore(shelf, sBack || null);

  const renderGroup = (title, items, ownedKey, activeKey) => {
    const cap = document.createElement("div");
    cap.className = "pill";
    cap.textContent = title;
    shelf.appendChild(cap);
    items.forEach((it) => {
      const owned = st[ownedKey].includes(it.id), active = st[activeKey] === it.id;
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `<div><strong>${it.name}</strong></div>`;
      const btn = document.createElement("button");
      btn.className = active ? "btn main" : "btn";
      btn.type = "button";
      btn.style.padding = "7px 10px";
      btn.style.fontSize = "12px";
      btn.textContent = active ? "Dipakai" : owned ? "Pakai" : `${it.price} Koin`;
      btn.onclick = (e) => {
        e.stopPropagation();
        if (!st[ownedKey].includes(it.id)) {
          if (getCoins() < it.price || !spendCoins(it.price)) {
            if (typeof showBanner === "function") showBanner(`BUTUH ${it.price} KOIN`);
            return;
          }
          st[ownedKey].push(it.id);
        }
        st[activeKey] = it.id;
        saveSt();
        applyAll();
        refresh();
      };
      row.appendChild(btn);
      shelf.appendChild(row);
    });
  };

  const refresh = () => {
    shelf.innerHTML = "";
    renderGroup("Bentuk Balok", BLOCKS, "ownedB", "block");
    renderGroup("Latar Papan", BOARDS, "ownedD", "board");
  };

  applyAll();
  refresh();
})();

(() => {
  const META_KEY = "block_blast_mini_meta_v1";
  const STORE_KEY = "block_blast_mini_fxaudio_v1";
  const CLEAR_FX = [
    { id: "spark", name: "Ledakan: Percikan", price: 0 },
    { id: "ring", name: "Ledakan: Cincin Kejut", price: 95 },
    { id: "star", name: "Ledakan: Bintang Emas", price: 125 },
    { id: "bolt", name: "Ledakan: Kilat Vertikal", price: 150 }
  ];
  const SOUND_PACKS = [
    { id: "std", name: "Suara: Standar", price: 0, wave: null, mult: 1 },
    { id: "retro", name: "Suara: Arcade Retro", price: 85, wave: "square", mult: 0.92 },
    { id: "bell", name: "Suara: Lonceng Kaca", price: 115, wave: "sine", mult: 1.48 },
    { id: "wood", name: "Suara: Kayu Lembut", price: 135, wave: "sine", mult: 0.62 }
  ];
  const q = (id) => document.getElementById(id);
  const loadSt = () => {
    try {
      const d = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (d && Array.isArray(d.ownedFx) && Array.isArray(d.ownedSnd)) return d;
    } catch (e) {}
    return { fx: "spark", snd: "std", ownedFx: ["spark"], ownedSnd: ["std"] };
  };
  let st = loadSt();
  const saveSt = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (e) {} };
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
    #fxAudioShelf{display:flex;flex-direction:column;gap:7px;margin-top:4px;padding-top:8px;border-top:1px solid var(--border)}
    .fx-ring{position:fixed;width:16px;height:16px;border-radius:999px;border:3px solid #fde047;pointer-events:none;z-index:85;transform:translate(-50%,-50%) scale(.4);animation:fxRing .38s ease-out forwards}
    @keyframes fxRing{to{transform:translate(-50%,-50%) scale(3.4);opacity:0}}
    .fx-star{position:fixed;font-size:16px;pointer-events:none;z-index:85;color:#fde047;text-shadow:0 0 8px rgba(250,204,21,.85);transform:translate(-50%,-50%);animation:fxStar .52s ease-out forwards}
    @keyframes fxStar{to{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) rotate(160deg) scale(.35);opacity:0}}
    .fx-bolt{position:fixed;width:4px;height:44px;border-radius:99px;pointer-events:none;z-index:85;background:linear-gradient(180deg,#ffffff,#38bdf8,transparent);transform:translate(-50%,-50%) scaleY(.3);animation:fxBolt .3s ease-out forwards}
    @keyframes fxBolt{50%{transform:translate(-50%,-50%) scaleY(1.35);opacity:1}100%{transform:translate(-50%,-50%) scaleY(.6);opacity:0}}
  `;
  document.head.appendChild(css);

  if (typeof window.spawnSparks === "function") {
    const origSparks = window.spawnSparks;
    window.spawnSparks = (r, c, color) => {
      if (st.fx === "spark" || !cells?.[r]?.[c]) { origSparks(r, c, color); return; }
      const rect = cells[r][c].getBoundingClientRect();
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      if (st.fx === "ring") {
        const el = document.createElement("div");
        el.className = "fx-ring";
        el.style.left = `${cx}px`; el.style.top = `${cy}px`;
        el.style.borderColor = color || "#fde047";
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 400);
      } else if (st.fx === "star") {
        for (let i = 0; i < 3; i++) {
          const el = document.createElement("div");
          const a = Math.random() * Math.PI * 2, d = 24 + Math.random() * 34;
          el.className = "fx-star"; el.textContent = "★";
          el.style.left = `${cx}px`; el.style.top = `${cy}px`;
          el.style.setProperty("--dx", `${Math.cos(a) * d}px`);
          el.style.setProperty("--dy", `${Math.sin(a) * d - 16}px`);
          document.body.appendChild(el);
          setTimeout(() => el.remove(), 540);
        }
      } else if (st.fx === "bolt") {
        const el = document.createElement("div");
        el.className = "fx-bolt";
        el.style.left = `${cx}px`; el.style.top = `${cy}px`;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 320);
      }
    };
  }

  if (typeof window.playTone === "function") {
    const origTone = window.playTone;
    window.playTone = (freq, dur = 0.08, type = "triangle", vol = 0.12) => {
      const pack = SOUND_PACKS.find((p) => p.id === st.snd) || SOUND_PACKS[0];
      const nextVol = pack.wave === "square" ? Math.min(vol, 0.06) : vol;
      origTone(freq * pack.mult, dur, pack.wave || type, nextVol);
    };
  }

  const shelf = document.createElement("div");
  shelf.id = "fxAudioShelf";
  const shopCard = document.querySelector("#mShopBox .card");
  const sBack = q("sBack");
  if (shopCard) shopCard.insertBefore(shelf, sBack || null);

  const renderGroup = (title, items, ownedKey, activeKey, isSound) => {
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
        if (isSound && typeof window.playTone === "function") window.playTone(460, 0.12, "triangle", 0.12);
        refresh();
      };
      row.appendChild(btn);
      shelf.appendChild(row);
    });
  };

  const refresh = () => {
    shelf.innerHTML = "";
    renderGroup("Efek Ledakan Pecah", CLEAR_FX, "ownedFx", "fx", false);
    renderGroup("Paket Efek Suara", SOUND_PACKS, "ownedSnd", "snd", true);
  };
  refresh();
})();

(() => {
  const META_KEY = "block_blast_mini_meta_v1", LANG_KEY = "block_blast_mini_lang_v1", TBEST_KEY = "block_blast_mini_tbest_v1";
  const MAIN_SAVE = "block_blast_mini_state_v1", BLITZ_SAVE = "block_blast_mini_blitz_state_v1";
  const T = {
    id: ["Waktu 2 Menit","Rekor Waktu","Ulang permainan saat ini?","Sisa nyawa combo","Pratinjau","Keluar dari Waktu 2 Menit? Waktu akan diulang ke 2:00."],
    en: ["2-Min Blitz","Blitz Best","Restart current game?","Combo grace left","Preview","Exit 2-Min Blitz? Timer will reset to 2:00."],
    de: ["2-Min-Blitz","Blitz-Rekord","Aktuelles Spiel neu starten?","Combo-Schutz","Vorschau","2-Min-Blitz verlassen? Zeit wird auf 2:00 zurückgesetzt."],
    ja: ["2分タイム","タイム最高","今のゲームをやり直しますか？","コンボ猶予","プレビュー","2分タイムを終了しますか？時間は2:00に戻ります。"],
    zh: ["2分钟限时","限时最高","重新开始当前游戏？","连击缓冲","预览","退出2分钟限时？时间将重置为2:00。"],
    ms: ["Masa 2 Minit","Rekod Masa","Mula semula permainan ini?","Baki nyawa combo","Pratonton","Keluar dari Masa 2 Minit? Masa akan diulang ke 2:00."],
    ru: ["Блиц 2 мин","Рекорд блица","Начать игру заново?","Запас комбо","Превью","Выйти из блица? Время сбросится на 2:00."],
    ko: ["2분 타임어택","타임 최고","현재 게임을 다시 시작할까요?","콤보 유지","미리보기","2분 타임어택을 나갈까요? 시간이 2:00으로 초기화됩니다."],
    es: ["Relámpago 2m","Récord 2m","¿Reiniciar partida actual?","Margen combo","Vista previa","¿Salir de Relámpago 2m? El tiempo volverá a 2:00."],
    tr: ["2 Dk Süreli","Süre Rekoru","Mevcut oyun sıfırlansın mı?","Kombo hakkı","Önizleme","2 Dk Süreli moddan çıkılsın mı? Süre 2:00 olarak sıfırlanır."]
  };
  const PAL = {
    Klasik: ["#38bdf8","#fb7185","#4ade80","#facc15","#c084fc","#fb923c"],
    Neon: ["#22d3ee","#f472b6","#a3e635","#fde047","#a78bfa","#fb7185"],
    Pastel: ["#93c5fd","#fda4af","#86efac","#fde68a","#d8b4fe","#fdba74"],
    Sunset: ["#fb7185","#f97316","#facc15","#e879f9","#f43f5e","#fbbf24"],
    Galaxy: ["#818cf8","#38bdf8","#c084fc","#2dd4bf","#f472b6","#60a5fa"]
  };
  const q = (id) => document.getElementById(id), tr = () => T[localStorage.getItem(LANG_KEY) || "id"] || T.id;
  const css = document.createElement("style");
  css.textContent = `.sp-star{box-shadow:inset 0 0 0 2px #fde047!important;position:relative}.sp-star::after{content:"★";position:absolute;inset:0;display:grid;place-items:center;font-size:12px;color:#fef08a}.sp-bomb{box-shadow:inset 0 0 0 2px #fb7185!important;position:relative}.sp-bomb::after{content:"●";position:absolute;inset:0;display:grid;place-items:center;font-size:11px;color:#fecdd3}.pv-grid{display:none;grid-template-columns:repeat(3,18px);gap:3px;margin:4px auto}.pv-grid.on{display:grid}.pv-grid i{width:18px;height:18px;border-radius:4px;display:block}`;
  document.head.appendChild(css);
  const addCoins = (n) => {
    try {
      const m = JSON.parse(localStorage.getItem(META_KEY) || "null") || { coins: 30, owned: ["klasik"], skin: "klasik", vib: true, lastScore: 0 };
      m.coins = (Number(m.coins) || 0) + n;
      localStorage.setItem(META_KEY, JSON.stringify(m));
      ["mCoin","sCoin"].forEach((id) => { if (q(id)) q(id).textContent = q(id).textContent.replace(/\d+/, String(m.coins)); });
      if (q("gCoin")) q("gCoin").textContent = `🪙 ${m.coins}`;
    } catch (e) {}
  };
  const readJson = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const writeJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const clearBlitz = () => {
    blitzOn = false;
    timeLeft = 120;
    try { localStorage.removeItem(BLITZ_SAVE); } catch (e) {}
    paintBadge();
  };
  const applySnap = (snap) => {
    if (!snap || !Array.isArray(snap.grid) || snap.grid.length !== SIZE || !Array.isArray(snap.tray) || snap.tray.length !== 3) return false;
    grid = snap.grid.map((r) => r.slice());
    tray = JSON.parse(JSON.stringify(snap.tray));
    score = Number(snap.score) || 0;
    combo = Number(snap.combo) || 0;
    q("gameOver")?.classList.add("hidden");
    renderBoard(); renderTray(); updateHUD();
    return true;
  };
  let grace = 0, savedCombo = 0, specials = {}, blitzOn = false, timeLeft = 120;
  const origSave = window.saveState;
  window.saveState = () => {
    if (blitzOn) { writeJson(BLITZ_SAVE, { grid, tray, score, combo, timeLeft }); return; }
    if (typeof origSave === "function") origSave();
  };
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || !blitzOn) return;
    if (btn.textContent.trim() === "🏠" || btn.id === "pzHome") {
      if (!confirm(tr()[5])) {
        e.stopImmediatePropagation();
        e.preventDefault();
        return;
      }
      clearBlitz();
    }
  }, true);
  const rBtn = q("restartBtn");
  if (rBtn) rBtn.addEventListener("click", (e) => {
    if (!confirm(tr()[2])) { e.stopImmediatePropagation(); e.preventDefault(); return; }
    if (blitzOn) timeLeft = 120;
  }, true);
  const badge = document.createElement("div");
  badge.style.cssText = "font-size:11px;font-weight:800;color:#93c5fd;min-height:15px;text-align:center";
  const bWrap = document.querySelector(".board-wrap");
  if (bWrap && bWrap.parentNode) bWrap.parentNode.insertBefore(badge, bWrap);
  const paintBadge = () => {
    const t = tr(), parts = [];
    if (savedCombo >= 1 && grace > 0) parts.push(`${t[3]} x${savedCombo}: ${grace}`);
    if (blitzOn) parts.push(`⏱ ${timeLeft}s (${t[1]}: ${Number(localStorage.getItem(TBEST_KEY) || 0)})`);
    badge.textContent = parts.join("  •  ");
  };
  const markSpecials = () => {
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
      const k = `${r},${c}`, cell = cells[r]?.[c];
      if (!cell) continue;
      cell.classList.toggle("sp-star", Boolean(grid[r][c] && specials[k] === "star"));
      cell.classList.toggle("sp-bomb", Boolean(grid[r][c] && specials[k] === "bomb"));
      if (!grid[r][c]) delete specials[k];
    }
  };
  const origPlace = window.placePiece;
  if (typeof origPlace === "function") {
    window.placePiece = (idx, piece, sr, sc) => {
      const beforeBusy = isBusy;
      origPlace(idx, piece, sr, sc);
      if (Math.random() < 0.28) specials[`${sr},${sc}`] = Math.random() < 0.6 ? "star" : "bomb";
      if (!beforeBusy && isBusy) {
        savedCombo = combo; grace = 3;
        if (blitzOn) timeLeft += 5;
        let bonusCoins = 0;
        Object.keys(specials).forEach((k) => {
          const [r, c] = k.split(",").map(Number);
          if (!cells[r]?.[c]?.classList.contains("clearing")) return;
          if (specials[k] === "star") bonusCoins += 8;
          else if (specials[k] === "bomb") {
            [[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr, dc]) => {
              const nr = r + dr, nc = c + dc;
              if (grid[nr] && nc >= 0 && nc < SIZE) grid[nr][nc] = null;
            });
          }
          delete specials[k];
        });
        if (bonusCoins > 0) addCoins(bonusCoins);
      } else if (grace > 0) {
        grace -= 1;
        if (grace > 0) combo = savedCombo;
        else savedCombo = 0;
      }
      setTimeout(() => { markSpecials(); paintBadge(); }, 185);
    };
  }
  const mPlay = q("mPlay");
  if (mPlay) mPlay.addEventListener("click", () => {
    if (blitzOn) clearBlitz();
    if (!applySnap(readJson(MAIN_SAVE)) && typeof startGame === "function") startGame();
    paintBadge();
  }, true);
  const homeCard = document.querySelector("#mHome .card"), mShop = q("mShop");
  const blitzBtn = document.createElement("button");
  blitzBtn.id = "mBlitzBtn"; blitzBtn.className = "btn"; blitzBtn.type = "button";
  blitzBtn.onclick = () => {
    if (!blitzOn && typeof origSave === "function") origSave();
    blitzOn = true;
    timeLeft = 120;
    try { localStorage.removeItem(BLITZ_SAVE); } catch (e) {}
    q("mHome")?.classList.add("hide");
    if (typeof startGame === "function") startGame();
    paintBadge();
  };
  if (homeCard) homeCard.insertBefore(blitzBtn, mShop || null);
  setInterval(() => {
    blitzBtn.textContent = `⏱ ${tr()[0]}`;
    if (!blitzOn || document.hidden || !q("mHome")?.classList.contains("hide") || !q("gameOver")?.classList.contains("hidden")) return;
    timeLeft -= 1;
    const cur = Number(q("score")?.textContent) || 0, tb = Number(localStorage.getItem(TBEST_KEY) || 0);
    if (cur > tb) try { localStorage.setItem(TBEST_KEY, String(cur)); } catch (e) {}
    if (timeLeft <= 0) {
      clearBlitz();
      if (q("finalScore")) q("finalScore").textContent = String(cur);
      if (q("finalBest")) q("finalBest").textContent = String(Math.max(cur, tb));
      q("gameOver")?.classList.remove("hidden");
    } else {
      writeJson(BLITZ_SAVE, { grid, tray, score, combo, timeLeft });
    }
    paintBadge();
  }, 1000);
  const shopCard = document.querySelector("#mShopBox .card"), sList = q("sList");
  const pv = document.createElement("div"); pv.className = "pv-grid";
  if (shopCard && sList) {
    shopCard.insertBefore(pv, sList);
    sList.addEventListener("click", (e) => {
      const row = e.target.closest(".row");
      if (!row || e.target.tagName === "BUTTON") return;
      const name = row.querySelector("strong")?.textContent?.trim(), cols = PAL[name];
      if (!cols) return;
      pv.innerHTML = Array.from({ length: 9 }, (_, i) => `<i style="background:${cols[i % cols.length]}"></i>`).join("");
      pv.classList.add("on");
      clearTimeout(pv._t); pv._t = setTimeout(() => pv.classList.remove("on"), 3000);
    });
  }
})();

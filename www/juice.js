(() => {
  const META_KEY = "block_blast_mini_meta_v1", STREAK_KEY = "block_blast_mini_streak_v1", LANG_KEY = "block_blast_mini_lang_v1";
  const L = {
    id: ["Bonus Harian","Hari","Klaim","Sudah Diklaim","Pencapaian","Pemula (10 Baris)","Raja Kombo (x3)","Penjelajah (Lv 5)","Skor 500"],
    en: ["Daily Bonus","Day","Claim","Claimed","Achievements","Starter (10 Lines)","Combo King (x3)","Explorer (Lv 5)","Score 500"],
    de: ["Tagesbonus","Tag","Holen","Erhalten","Erfolge","Start (10 Reihen)","Combo-König (x3)","Entdecker (Lv 5)","500 Punkte"],
    ja: ["ログイン報酬","日目","受取","受取済","実績","入門 (10ライン)","コンボ王 (x3)","冒険者 (Lv 5)","スコア500"],
    zh: ["每日奖励","天","领取","已领取","成就","新手 (10行)","连击王 (x3)","探索者 (Lv 5)","500分"],
    ms: ["Bonus Harian","Hari","Tuntut","Dituntut","Pencapaian","Permulaan (10 Baris)","Raja Kombo (x3)","Peneroka (Lv 5)","Skor 500"],
    ru: ["Бонус дня","День","Забрать","Получено","Достижения","Новичок (10 линий)","Комбо (x3)","Уровень 5","Счёт 500"],
    ko: ["출석 보너스","일차","받기","완료","업적","입문 (10줄)","콤보왕 (x3)","탐험가 (Lv 5)","점수 500"],
    es: ["Bono Diario","Día","Reclamar","Listo","Logros","Inicio (10 Líneas)","Rey Combo (x3)","Explorador (Nv 5)","500 Puntos"],
    tr: ["Günlük Ödül","Gün","Al","Alındı","Başarımlar","Başlangıç (10 Satır)","Kombo (x3)","Seviye 5","500 Skor"]
  };
  const q = (id) => document.getElementById(id);
  const tr = () => L[localStorage.getItem(LANG_KEY) || "id"] || L.id;
  const dayKey = (offset = 0) => {
    const d = new Date(Date.now() + offset * 86400000);
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  };
  const css = document.createElement("style");
  css.textContent = `.flt-pts{position:fixed;z-index:180;pointer-events:none;font-size:17px;font-weight:900;color:#fde047;text-shadow:0 2px 6px rgba(0,0,0,.65);transform:translate(-50%,-50%);animation:fltUp .72s ease-out forwards}@keyframes fltUp{0%{opacity:1;transform:translate(-50%,-30%) scale(.9)}100%{opacity:0;transform:translate(-50%,-155%) scale(1.18)}}`;
  document.head.appendChild(css);
  const spawnFloat = (r, c, txt, color = "#fde047") => {
    if (typeof cells === "undefined" || !cells[r] || !cells[r][c]) return;
    const rect = cells[r][c].getBoundingClientRect();
    const el = document.createElement("div");
    el.className = "flt-pts"; el.textContent = txt; el.style.color = color;
    el.style.left = `${rect.left + rect.width / 2}px`;
    el.style.top = `${rect.top + rect.height / 2}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 740);
  };
  const origPlace = window.placePiece;
  if (typeof origPlace === "function") {
    window.placePiece = (idx, piece, sr, sc) => {
      const before = score;
      origPlace(idx, piece, sr, sc);
      const gain = score - before;
      if (gain > 0) spawnFloat(sr, sc, `+${gain}`, combo >= 2 ? "#4ade80" : "#fde047");
    };
  }
  const loadStreak = () => { try { return JSON.parse(localStorage.getItem(STREAK_KEY) || "null") || { day: 0, last: "" }; } catch (e) { return { day: 0, last: "" }; } };
  let sk = loadStreak();
  const saveStreak = () => { try { localStorage.setItem(STREAK_KEY, JSON.stringify(sk)); } catch (e) {} };
  const addCoins = (amt) => {
    try {
      const m = JSON.parse(localStorage.getItem(META_KEY) || "null") || { coins: 30, owned: ["klasik"], skin: "klasik", vib: true, lastScore: 0 };
      m.coins = (Number(m.coins) || 0) + amt;
      localStorage.setItem(META_KEY, JSON.stringify(m));
      ["mCoin", "sCoin"].forEach((id) => { if (q(id)) q(id).textContent = q(id).textContent.replace(/\d+/, String(m.coins)); });
      if (q("gCoin")) q("gCoin").textContent = `🪙 ${m.coins}`;
    } catch (e) {}
  };
  const homeCard = document.querySelector("#mHome .card"), mShop = q("mShop");
  const streakBtn = document.createElement("button");
  streakBtn.id = "mStreakBtn"; streakBtn.className = "btn"; streakBtn.type = "button";
  if (homeCard) homeCard.insertBefore(streakBtn, mShop || null);
  const stCard = document.querySelector("#mStatsBox .card"), stBack = q("stBack");
  const achWrap = document.createElement("div");
  achWrap.id = "achWrap";
  achWrap.style.cssText = "display:flex;flex-direction:column;gap:6px;margin-top:4px";
  if (stCard) stCard.insertBefore(achWrap, stBack || null);
  const sync = () => {
    const t = tr(), today = dayKey(0), claimed = sk.last === today;
    const nextDay = claimed ? sk.day : sk.last === dayKey(-1) ? (sk.day % 7) + 1 : 1;
    const reward = 5 + nextDay * 10;
    streakBtn.textContent = claimed ? `✅ ${t[0]} (${t[1]} ${sk.day} • ${t[3]})` : `🎁 ${t[0]} ${t[1]} ${nextDay}: +${reward}`;
    streakBtn.disabled = claimed;
    streakBtn.style.opacity = claimed ? "0.65" : "1";
    const stats = (() => { try { return JSON.parse(localStorage.getItem("block_blast_mini_stats_v1") || "{}"); } catch (e) { return {}; } })();
    const lvl = (() => { try { return JSON.parse(localStorage.getItem("block_blast_mini_lvl_v1") || "{}"); } catch (e) { return {}; } })();
    const bestScore = Number(localStorage.getItem("block_blast_mini_best_v1") || 0);
    const list = [
      [t[5], (stats.lines || 0) >= 10],
      [t[6], (stats.maxCombo || 0) >= 3],
      [t[7], (lvl.maxLevel || 1) >= 5],
      [t[8], bestScore >= 500]
    ];
    achWrap.innerHTML = `<div class="pill" style="margin-top:2px">${t[4]}</div>` + list.map(([name, ok]) => `<div class="row"><span>${name}</span><strong>${ok ? "🏅" : "🔒"}</strong></div>`).join("");
  };
  streakBtn.onclick = () => {
    const today = dayKey(0);
    if (sk.last === today) return;
    sk.day = sk.last === dayKey(-1) ? (sk.day % 7) + 1 : 1;
    sk.last = today;
    saveStreak();
    const reward = 5 + sk.day * 10;
    addCoins(reward);
    if (typeof playTone === "function") playTone(780, 0.18, "triangle", 0.16);
    if (typeof showBanner === "function") showBanner(`+${reward} KOIN`);
    sync();
  };
  setInterval(sync, 800);
  sync();
})();

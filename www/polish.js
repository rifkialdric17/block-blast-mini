(() => {
  const STAT_KEY = "block_blast_mini_stats_v1", BGM_KEY = "block_blast_mini_bgm_v1", LANG_KEY = "block_blast_mini_lang_v1";
  const T = {
    id: ["Statistik","Musik","Aktif","Mati","Main","Baris","Combo Maks","Tutup"],
    en: ["Stats","Music","On","Off","Games","Lines","Max Combo","Close"],
    de: ["Statistik","Musik","Ein","Aus","Spiele","Reihen","Max Combo","Schließen"],
    ja: ["統計","BGM","オン","オフ","回数","ライン","最大コンボ","閉じる"],
    zh: ["统计","音乐","开","关","局数","消除行","最高连击","关闭"],
    ms: ["Statistik","Muzik","Aktif","Mati","Main","Baris","Combo Maks","Tutup"],
    ru: ["Статистика","Музыка","Вкл","Выкл","Игры","Линии","Макс комбо","Закрыть"],
    ko: ["통계","배경음","켜짐","꺼짐","판수","줄","최대 콤보","닫기"],
    es: ["Estadísticas","Música","Sí","No","Partidas","Líneas","Combo máx","Cerrar"],
    tr: ["İstatistik","Müzik","Açık","Kapalı","Oyun","Satır","Maks Kombo","Kapat"]
  };
  const EXTRA_PATTERNS = [
    [[0,1],[0,6],[1,0],[1,7],[6,0],[6,7],[7,1],[7,6]],
    [[2,3],[2,4],[3,2],[4,2],[3,5],[4,5],[5,3],[5,4]],
    [[0,2],[1,3],[2,4],[3,5],[4,2],[5,3],[6,4],[7,5]],
    [[1,2],[1,5],[3,1],[3,6],[4,1],[4,6],[6,2],[6,5]]
  ];
  const q = (id) => document.getElementById(id);
  const tr = () => T[localStorage.getItem(LANG_KEY) || "id"] || T.id;
  const loadSt = () => { try { return JSON.parse(localStorage.getItem(STAT_KEY) || "null") || { games: 1, lines: 0, maxCombo: 0 }; } catch (e) { return { games: 1, lines: 0, maxCombo: 0 }; } };
  let st = loadSt(), bgmOn = localStorage.getItem(BGM_KEY) !== "0", bgmCtx = null, step = 0, lastLv = Number(q("lvlVal")?.textContent) || 1;
  const saveSt = () => { try { localStorage.setItem(STAT_KEY, JSON.stringify(st)); } catch (e) {} };
  const NOTES = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 392.0];
  setInterval(() => {
    if (!bgmOn || document.hidden || q("soundBtn")?.textContent === "🔇") return;
    if (!q("mHome")?.classList.contains("hide")) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!bgmCtx) bgmCtx = new Ctx();
      if (bgmCtx.state !== "running") return;
      const osc = bgmCtx.createOscillator(), g = bgmCtx.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(NOTES[step++ % NOTES.length], bgmCtx.currentTime);
      g.gain.setValueAtTime(0.018, bgmCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0008, bgmCtx.currentTime + 0.48);
      osc.connect(g); g.connect(bgmCtx.destination); osc.start(); osc.stop(bgmCtx.currentTime + 0.5);
    } catch (e) {}
  }, 560);
  window.addEventListener("pointerdown", () => { if (bgmCtx && bgmCtx.state === "suspended") bgmCtx.resume(); }, { passive: true });
  const setCard = document.querySelector("#mSetBox .card"), setBack = q("setBack");
  const bgmBtn = document.createElement("button");
  bgmBtn.id = "setBgm"; bgmBtn.className = "btn"; bgmBtn.type = "button";
  const syncLabels = () => {
    const t = tr();
    bgmBtn.textContent = `🎵 ${t[1]}: ${bgmOn ? t[2] : t[3]}`;
    if (q("mStatsBtn")) q("mStatsBtn").textContent = `📊 ${t[0]}`;
    if (q("stTitle")) q("stTitle").textContent = t[0];
    if (q("stBack")) q("stBack").textContent = t[7];
    if (q("stRows")) q("stRows").innerHTML = `<div class="row"><span>${t[4]}</span><strong>${st.games}</strong></div><div class="row"><span>${t[5]}</span><strong>${st.lines}</strong></div><div class="row"><span>${t[6]}</span><strong>x${st.maxCombo}</strong></div>`;
  };
  bgmBtn.onclick = () => { bgmOn = !bgmOn; try { localStorage.setItem(BGM_KEY, bgmOn ? "1" : "0"); } catch (e) {} syncLabels(); };
  if (setCard) setCard.insertBefore(bgmBtn, setBack || null);
  const homeCard = document.querySelector("#mHome .card"), mSet = q("mSet");
  const stBtn = document.createElement("button");
  stBtn.id = "mStatsBtn"; stBtn.className = "btn"; stBtn.type = "button";
  if (homeCard) homeCard.insertBefore(stBtn, mSet || null);
  const stBox = document.createElement("div");
  stBox.id = "mStatsBox"; stBox.className = "ov hide";
  stBox.innerHTML = `<div class="card"><h3 id="stTitle">Statistik</h3><div id="stRows" style="display:flex;flex-direction:column;gap:7px"></div><button id="stBack" class="btn" type="button">Tutup</button></div>`;
  document.body.appendChild(stBox);
  stBtn.onclick = () => { syncLabels(); q("mHome")?.classList.add("hide"); stBox.classList.remove("hide"); };
  q("stBack").onclick = () => { stBox.classList.add("hide"); q("mHome")?.classList.remove("hide"); };
  const origStart = window.startGame;
  if (typeof origStart === "function") window.startGame = () => { st.games += 1; saveSt(); origStart(); };
  const origPlace = window.placePiece;
  if (typeof origPlace === "function") window.placePiece = (i, p, r, c) => {
    origPlace(i, p, r, c);
    if (typeof isBusy !== "undefined" && isBusy) { st.lines += 1; if (combo > st.maxCombo) st.maxCombo = combo; saveSt(); }
  };
  const lvEl = q("lvlVal");
  if (lvEl) new MutationObserver(() => {
    const lv = Number(lvEl.textContent) || 1;
    if (lv > lastLv && lv >= 6) {
      setTimeout(() => {
        if (typeof grid === "undefined") return;
        for (let r = 0; r < grid.length; r++) grid[r].fill(null);
        EXTRA_PATTERNS[(lv - 6) % EXTRA_PATTERNS.length].forEach(([r, c]) => { if (grid[r]) grid[r][c] = "#475569"; });
        if (typeof renderBoard === "function") renderBoard();
        if (typeof saveState === "function") saveState();
      }, 410);
    }
    lastLv = lv;
  }).observe(lvEl, { childList: true, characterData: true, subtree: true });
  setInterval(syncLabels, 700);
  syncLabels();
})();

(() => {
  const LVL_KEY = "block_blast_mini_lvl_v1";
  const META_KEY = "block_blast_mini_meta_v1";
  const PATTERNS = [
    [[0, 0], [0, 7], [7, 0], [7, 7]],
    [[3, 3], [3, 4], [4, 3], [4, 4]],
    [[1, 1], [2, 2], [5, 5], [6, 6], [1, 6], [6, 1]],
    [[0, 3], [0, 4], [7, 3], [7, 4], [3, 0], [4, 7]]
  ];
  const targetFor = (lv) => lv * 120 + (lv - 1) * 40;
  const loadLvl = () => {
    try {
      const d = JSON.parse(localStorage.getItem(LVL_KEY) || "null");
      if (d && d.level >= 1) return d;
    } catch (e) {}
    return { level: 1, maxLevel: 1 };
  };
  let st = loadLvl();
  let busyUp = false;
  const saveLvl = () => { try { localStorage.setItem(LVL_KEY, JSON.stringify(st)); } catch (e) {} };
  const addBonusCoin = (amount) => {
    try {
      const m = JSON.parse(localStorage.getItem(META_KEY) || "null") || { coins: 30, owned: ["klasik"], skin: "klasik", vib: true, lastScore: 0 };
      m.coins = (Number(m.coins) || 0) + amount;
      localStorage.setItem(META_KEY, JSON.stringify(m));
      const mc = document.getElementById("mCoin"), sc = document.getElementById("sCoin");
      if (mc) mc.textContent = `Koin: ${m.coins}`;
      if (sc) sc.textContent = `Koin: ${m.coins}`;
    } catch (e) {}
  };
  const placePattern = (lv) => {
    if (typeof grid === "undefined") return;
    for (let r = 0; r < grid.length; r++) grid[r].fill(null);
    PATTERNS[(lv - 2 + PATTERNS.length) % PATTERNS.length].forEach(([r, c]) => {
      if (grid[r] && c < grid[r].length) grid[r][c] = "#64748b";
    });
    if (typeof renderBoard === "function") renderBoard();
    if (typeof saveState === "function") saveState();
  };
  const hud = document.querySelector(".hud");
  const box = document.createElement("div");
  box.className = "stat";
  box.innerHTML = `<span class="label">LEVEL</span><span id="lvlVal" class="value">1</span>`;
  if (hud) hud.insertBefore(box, hud.children[1]);
  const barWrap = document.createElement("div");
  barWrap.style.cssText = "width:100%;display:flex;flex-direction:column;gap:4px;margin-top:2px";
  barWrap.innerHTML = `<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;opacity:.88"><span id="lvlTxt">Level 1</span><span id="lvlGoal">0 / 120</span></div><div style="width:100%;height:7px;border-radius:99px;background:rgba(148,163,184,.25);overflow:hidden"><div id="lvlFill" style="height:100%;width:0%;background:#38bdf8;transition:width .2s ease"></div></div>`;
  if (hud && hud.parentNode) hud.parentNode.insertBefore(barWrap, hud.nextSibling);
  const mCard = document.querySelector("#mHome .card");
  if (mCard) {
    const info = document.createElement("div");
    info.id = "mLvlInfo";
    info.className = "pill";
    const coinEl = document.getElementById("mCoin");
    mCard.insertBefore(info, coinEl ? coinEl.nextSibling : mCard.children[1]);
  }
  const setCard = document.querySelector("#mSetBox .card");
  const setBack = document.getElementById("setBack");
  if (setCard) {
    const rBtn = document.createElement("button");
    rBtn.id = "resetLvlBtn";
    rBtn.className = "btn";
    rBtn.type = "button";
    rBtn.textContent = "Reset Level (ke Level 1)";
    rBtn.onclick = () => {
      if (!confirm("Ulang level aktif ke Level 1?")) return;
      st.level = 1;
      saveLvl();
      if (typeof startGame === "function") startGame();
      syncUI();
      if (typeof showBanner === "function") showBanner("LEVEL DIRESET KE 1");
    };
    setCard.insertBefore(rBtn, setBack || null);
  }
  const syncUI = () => {
    const cur = Number(scoreEl.textContent) || 0;
    const goal = targetFor(st.level);
    const pct = Math.min(100, Math.round((cur / goal) * 100));
    const lvEl = document.getElementById("lvlVal"), txtEl = document.getElementById("lvlTxt");
    const gEl = document.getElementById("lvlGoal"), fEl = document.getElementById("lvlFill");
    const mInfo = document.getElementById("mLvlInfo");
    if (lvEl) lvEl.textContent = String(st.level);
    if (txtEl) txtEl.textContent = `Level ${st.level}`;
    if (gEl) gEl.textContent = `${cur} / ${goal}`;
    if (fEl) fEl.style.width = `${pct}%`;
    if (mInfo) mInfo.textContent = `Level: ${st.level} (Tertinggi: ${st.maxLevel})`;
    if (!busyUp && cur >= goal) {
      busyUp = true;
      st.level += 1;
      if (st.level > st.maxLevel) st.maxLevel = st.level;
      const reward = st.level * 10;
      saveLvl();
      addBonusCoin(reward);
      if (typeof showBanner === "function") showBanner(`LEVEL ${st.level}! +${reward} KOIN`);
      if (typeof playTone === "function") playTone(760, 0.22, "triangle", 0.16);
      setTimeout(() => { placePattern(st.level); busyUp = false; syncUI(); }, 360);
    }
  };
  new MutationObserver(syncUI).observe(scoreEl, { childList: true, characterData: true, subtree: true });
  syncUI();
})();

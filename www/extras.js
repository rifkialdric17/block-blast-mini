(() => {
  const META_KEY = "block_blast_mini_meta_v1";
  const DAILY_KEY = "block_blast_mini_daily_v1";
  const UNDO_COST = 15;
  const ALL_CLEAR_SCORE = 150;
  const ALL_CLEAR_COIN = 35;
  const q = (id) => document.getElementById(id);
  const todayStr = () => {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  };
  const addCoins = (amt) => {
    try {
      const m = JSON.parse(localStorage.getItem(META_KEY) || "null") || { coins: 30, owned: ["klasik"], skin: "klasik", vib: true, lastScore: 0 };
      m.coins = Math.max(0, (Number(m.coins) || 0) + amt);
      localStorage.setItem(META_KEY, JSON.stringify(m));
      if (q("mCoin")) q("mCoin").textContent = `Koin: ${m.coins}`;
      if (q("sCoin")) q("sCoin").textContent = `Koin: ${m.coins}`;
      if (q("gCoin")) q("gCoin").textContent = `🪙 ${m.coins}`;
      return m.coins;
    } catch (e) { return 0; }
  };
  const getCoins = () => {
    try { return Number((JSON.parse(localStorage.getItem(META_KEY) || "{}")).coins) || 0; } catch (e) { return 0; }
  };
  const loadDaily = () => {
    const t = todayStr();
    try {
      const d = JSON.parse(localStorage.getItem(DAILY_KEY) || "null");
      if (d && d.date === t && Array.isArray(d.tasks)) return d;
    } catch (e) {}
    return {
      date: t,
      tasks: [
        { id: "place", label: "Pasang 25 balok", goal: 25, prog: 0, reward: 20, claimed: false },
        { id: "line", label: "Hapus 5 baris", goal: 5, prog: 0, reward: 25, claimed: false },
        { id: "combo", label: "Capai Combo x2", goal: 1, prog: 0, reward: 30, claimed: false }
      ]
    };
  };
  let daily = loadDaily();
  const saveDaily = () => { try { localStorage.setItem(DAILY_KEY, JSON.stringify(daily)); } catch (e) {} };
  const addDaily = (id, inc) => {
    if (daily.date !== todayStr()) daily = loadDaily();
    const task = daily.tasks.find((x) => x.id === id);
    if (!task || task.claimed) return;
    const before = task.prog;
    task.prog = Math.min(task.goal, task.prog + inc);
    if (task.prog >= task.goal && before < task.goal) {
      task.claimed = true;
      addCoins(task.reward);
      if (typeof showBanner === "function") showBanner(`MISI SELESAI! +${task.reward} KOIN`);
    }
    saveDaily();
    renderDaily();
  };
  const homeCard = document.querySelector("#mHome .card");
  const mSetBtn = q("mSet");
  const dailyBtn = document.createElement("button");
  dailyBtn.id = "mDaily";
  dailyBtn.className = "btn";
  dailyBtn.type = "button";
  dailyBtn.textContent = "Misi Harian";
  if (homeCard) homeCard.insertBefore(dailyBtn, mSetBtn || null);
  const dailyModal = document.createElement("div");
  dailyModal.id = "mDailyBox";
  dailyModal.className = "ov hide";
  dailyModal.innerHTML = `<div class="card"><h3>Misi Harian</h3><div id="dList" style="display:flex;flex-direction:column;gap:7px"></div><button id="dBack" class="btn" type="button">Kembali</button></div>`;
  document.body.appendChild(dailyModal);
  const renderDaily = () => {
    const list = q("dList");
    if (!list) return;
    list.innerHTML = "";
    daily.tasks.forEach((t) => {
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `<div><strong>${t.label}</strong><div class="pill">${t.prog} / ${t.goal}</div></div><span class="pill">${t.claimed ? "✓ +" + t.reward : "+" + t.reward + " Koin"}</span>`;
      list.appendChild(row);
    });
  };
  dailyBtn.onclick = () => {
    if (daily.date !== todayStr()) { daily = loadDaily(); saveDaily(); }
    q("mHome").classList.add("hide");
    dailyModal.classList.remove("hide");
    renderDaily();
  };
  q("dBack").onclick = () => {
    dailyModal.classList.add("hide");
    q("mHome").classList.remove("hide");
  };
  let undoSnap = null;
  const pbar = document.querySelector(".pbar");
  const undoBtn = document.createElement("button");
  undoBtn.id = "pUndo";
  undoBtn.className = "pbtn";
  undoBtn.type = "button";
  undoBtn.textContent = `↩ Undo (${UNDO_COST})`;
  undoBtn.style.gridColumn = "1 / -1";
  if (pbar) pbar.appendChild(undoBtn);
  const syncUndoBtn = () => {
    undoBtn.disabled = !undoSnap;
    undoBtn.style.opacity = undoSnap ? "1" : "0.45";
  };
  undoBtn.onclick = () => {
    if (!undoSnap || isBusy) return;
    if (getCoins() < UNDO_COST) {
      if (typeof showBanner === "function") showBanner(`BUTUH ${UNDO_COST} KOIN`);
      return;
    }
    addCoins(-UNDO_COST);
    grid = undoSnap.grid.map((r) => r.slice());
    tray = JSON.parse(JSON.stringify(undoSnap.tray));
    score = undoSnap.score;
    combo = undoSnap.combo;
    undoSnap = null;
    syncUndoBtn();
    renderBoard();
    renderTray();
    updateHUD();
    if (typeof saveState === "function") saveState();
    if (typeof showBanner === "function") showBanner("LANGKAH DIBATALKAN");
    if (typeof playTone === "function") playTone(420, 0.1, "sine", 0.12);
  };
  const origPlace = window.placePiece;
  if (typeof origPlace === "function") {
    window.placePiece = (index, piece, sr, sc) => {
      const snap = {
        grid: grid.map((r) => r.slice()),
        tray: JSON.parse(JSON.stringify(tray)),
        score,
        combo
      };
      let blocks = 0;
      for (let r = 0; r < piece.shape.length; r++) {
        for (let c = 0; c < piece.shape[0].length; c++) if (piece.shape[r][c]) blocks++;
      }
      const prevCombo = combo;
      origPlace(index, piece, sr, sc);
      addDaily("place", blocks);
      if (isBusy) {
        undoSnap = null;
        syncUndoBtn();
        addDaily("line", 1);
        if (combo >= 2 && combo > prevCombo) addDaily("combo", 1);
        setTimeout(() => {
          const empty = grid.every((row) => row.every((v) => v === null));
          if (empty && score > snap.score) {
            score += ALL_CLEAR_SCORE;
            updateHUD();
            addCoins(ALL_CLEAR_COIN);
            if (typeof triggerShake === "function") triggerShake();
            if (typeof spawnSparks === "function") {
              [[1, 1], [1, 6], [4, 4], [6, 1], [6, 6]].forEach(([r, c]) => spawnSparks(r, c, "#fde047"));
            }
            if (typeof showBanner === "function") showBanner(`ALL CLEAR! +${ALL_CLEAR_SCORE} & +${ALL_CLEAR_COIN} KOIN`);
            if (typeof playTone === "function") playTone(880, 0.28, "triangle", 0.18);
            if (typeof saveState === "function") saveState();
          }
        }, 210);
      } else {
        undoSnap = snap;
        syncUndoBtn();
      }
    };
  }
  syncUndoBtn();
  renderDaily();
})();

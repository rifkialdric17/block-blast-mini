(() => {
  const q = (id) => document.getElementById(id);
  const shopCard = document.querySelector("#mShopBox .card");
  if (!shopCard) return;

  const css = document.createElement("style");
  css.textContent = `
    #liveShopPv{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border-radius:14px;background:var(--modal-bg);border:1px solid var(--border);box-shadow:0 8px 18px rgba(0,0,0,.28)}
    #livePvBoard{display:grid;grid-template-columns:repeat(3,20px);gap:3px;padding:6px;border-radius:10px;background:var(--board-bg);border:1px solid var(--border);flex-shrink:0}
    #livePvBoard i{width:20px;height:20px;border-radius:5px;display:block;position:relative}
    #livePvBoard.bs-bevel i{border-radius:3px;box-shadow:inset 3px 3px 0 rgba(255,255,255,.5),inset -3px -3px 0 rgba(0,0,0,.4)}
    #livePvBoard.bs-round i{border-radius:42%}
    #livePvBoard.bs-outline i{background:#0f172a!important;border:2px solid var(--c,#38bdf8);box-shadow:inset 0 0 6px var(--c,#38bdf8)}
    #livePvBoard.bd-wood{background:linear-gradient(145deg,#4a2f1d,#2d1b10)}
    #livePvBoard.bd-carbon{background:repeating-linear-gradient(45deg,#111827 0 5px,#1f2937 5px 10px)}
    #livePvBoard.bd-glass{background:linear-gradient(160deg,rgba(186,230,253,.35),rgba(30,58,138,.5))}
    .pv-info{flex:1;text-align:left;min-width:0}
    .pv-name{font-size:12px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .pv-hint{font-size:10px;opacity:.75}
  `;
  document.head.appendChild(css);

  const box = document.createElement("div");
  box.id = "liveShopPv";
  box.innerHTML = `<div id="livePvBoard"></div><div class="pv-info"><div id="livePvName" class="pv-name">Pratinjau Shop</div><div class="pv-hint">Ketuk nama item untuk mencoba</div></div>`;
  const sCoin = q("sCoin");
  shopCard.insertBefore(box, sCoin ? sCoin.nextSibling : shopCard.firstChild);

  const board = q("livePvBoard");
  const label = q("livePvName");
  const sampleCols = ["#38bdf8", "#fb7185", "#4ade80", "#facc15", "#c084fc", "#fb923c"];

  const drawCells = (cols = sampleCols) => {
    board.innerHTML = Array.from({ length: 9 }, (_, i) => {
      const c = cols[i % cols.length];
      return `<i style="background:${c};--c:${c}"></i>`;
    }).join("");
  };
  drawCells();

  const playFxDemo = (kind) => {
    const r = board.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    if (kind === "ring") {
      const el = document.createElement("div");
      el.className = "fx-ring";
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.style.zIndex = "200";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 400);
    } else if (kind === "star") {
      for (let i = 0; i < 4; i++) {
        const el = document.createElement("div");
        const a = (Math.PI / 2) * i + 0.4;
        el.className = "fx-star";
        el.textContent = "★";
        el.style.left = `${cx}px`;
        el.style.top = `${cy}px`;
        el.style.zIndex = "200";
        el.style.setProperty("--dx", `${Math.cos(a) * 32}px`);
        el.style.setProperty("--dy", `${Math.sin(a) * 32}px`);
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 540);
      }
    } else if (kind === "bolt") {
      const el = document.createElement("div");
      el.className = "fx-bolt";
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.style.zIndex = "200";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 320);
    } else {
      board.animate([{ transform: "scale(1)" }, { transform: "scale(1.1)" }, { transform: "scale(1)" }], { duration: 240 });
    }
  };

  const playSoundDemo = (txt) => {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      let wave = "triangle", freq = 460, vol = 0.1;
      if (txt.includes("Retro")) { wave = "square"; freq = 420; vol = 0.05; }
      else if (txt.includes("Lonceng")) { wave = "sine"; freq = 680; vol = 0.11; }
      else if (txt.includes("Kayu")) { wave = "sine"; freq = 285; vol = 0.12; }
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      g.gain.setValueAtTime(vol, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.17);
    } catch (e) {}
  };

  shopCard.addEventListener("click", (e) => {
    const row = e.target.closest(".row");
    if (!row || e.target.tagName === "BUTTON") return;
    const txt = row.querySelector("strong")?.textContent?.trim() || "";
    if (!txt) return;
    label.textContent = txt;

    const dots = [...row.querySelectorAll(".dot")].map((d) => d.style.background).filter(Boolean);
    if (dots.length) drawCells(dots);

    if (txt.startsWith("Bentuk:")) {
      board.classList.remove("bs-bevel", "bs-round", "bs-outline");
      if (txt.includes("Permata")) board.classList.add("bs-bevel");
      else if (txt.includes("Kapsul")) board.classList.add("bs-round");
      else if (txt.includes("Neon")) board.classList.add("bs-outline");
    } else if (txt.startsWith("Papan:")) {
      board.classList.remove("bd-wood", "bd-carbon", "bd-glass");
      if (txt.includes("Kayu")) board.classList.add("bd-wood");
      else if (txt.includes("Karbon")) board.classList.add("bd-carbon");
      else if (txt.includes("Kaca")) board.classList.add("bd-glass");
    } else if (txt.startsWith("Ledakan:")) {
      if (txt.includes("Cincin")) playFxDemo("ring");
      else if (txt.includes("Bintang")) playFxDemo("star");
      else if (txt.includes("Kilat")) playFxDemo("bolt");
      else playFxDemo("spark");
    } else if (txt.startsWith("Suara:")) {
      playSoundDemo(txt);
    }
  });
})();

(() => {
  const TUT_KEY = "block_blast_mini_tut_v1";
  try { localStorage.removeItem("block_blast_mini_pstage_v1"); } catch (e) {}
  const q = (id) => document.getElementById(id);
  const css = document.createElement("style");
  css.textContent = `
    .shop-tabs{display:flex;gap:5px;overflow-x:auto;padding:4px 0;margin:2px 0;scrollbar-width:none;flex-shrink:0;position:relative;z-index:8;background:var(--modal-bg)}
    .shop-tabs::-webkit-scrollbar{display:none}
    .stab{border:1px solid var(--border);border-radius:999px;padding:6px 11px;font-size:11px;font-weight:800;background:rgba(148,163,184,.2);color:var(--text);white-space:nowrap;flex-shrink:0;cursor:pointer}
    .stab.on{background:#38bdf8;color:#082f49;border-color:#38bdf8}
    #tutHint{position:fixed;left:50%;bottom:175px;transform:translateX(-50%);z-index:88;pointer-events:none;background:rgba(15,23,42,.88);color:#fde047;border:1px solid rgba(250,204,21,.5);border-radius:999px;padding:6px 13px;font-size:12px;font-weight:800;animation:tutBob 1.3s ease-in-out infinite}
    @keyframes tutBob{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,-12px)}}
  `;
  document.head.appendChild(css);

  const origPlace = window.placePiece;
  if (typeof origPlace === "function") {
    window.placePiece = (idx, piece, sr, sc) => {
      if (!localStorage.getItem(TUT_KEY)) {
        try { localStorage.setItem(TUT_KEY, "1"); } catch (e) {}
        q("tutHint")?.remove();
      }
      origPlace(idx, piece, sr, sc);
    };
  }

  const pauseBox = document.createElement("div");
  pauseBox.id = "pauseBox"; pauseBox.className = "ov hide"; pauseBox.style.zIndex = "210";
  pauseBox.innerHTML = `<div class="card"><h3>PAUSE</h3><button id="pzResume" class="btn main" type="button">Lanjut</button><button id="pzHome" class="btn" type="button">Menu Utama</button></div>`;
  document.body.appendChild(pauseBox);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && q("mHome")?.classList.contains("hide") && q("gameOver")?.classList.contains("hidden")) {
      pauseBox.classList.remove("hide");
    }
  });
  q("pzResume").onclick = () => pauseBox.classList.add("hide");
  q("pzHome").onclick = () => { pauseBox.classList.add("hide"); q("mHome")?.classList.remove("hide"); };

  if (!localStorage.getItem(TUT_KEY)) {
    const tut = document.createElement("div");
    tut.id = "tutHint";
    tut.textContent = "👆 Seret balok ke papan 8×8";
    document.body.appendChild(tut);
  }

  const shopCard = document.querySelector("#mShopBox .card");
  const livePv = q("liveShopPv");
  if (shopCard) {
    const tabs = document.createElement("div");
    tabs.className = "shop-tabs";
    const allIds = ["sList", "styleShelf", "fxAudioShelf", "wallShelf", "titleShelf"];
    const defs = [
      ["Semua", allIds],
      ["Warna", ["sList"]],
      ["Balok & Papan", ["styleShelf"]],
      ["Efek & Suara", ["fxAudioShelf"]],
      ["Arena", ["wallShelf"]],
      ["Gelar", ["titleShelf"]]
    ];
    defs.forEach(([label, ids], i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = i === 0 ? "stab on" : "stab"; b.textContent = label;
      b.onclick = () => {
        tabs.querySelectorAll(".stab").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        allIds.forEach((id) => {
          const el = q(id);
          if (el) el.style.display = ids.includes(id) ? "flex" : "none";
        });
      };
      tabs.appendChild(b);
    });
    shopCard.insertBefore(tabs, livePv || q("sList") || null);
  }

  const setCard = document.querySelector("#mSetBox .card"), setBack = q("setBack");
  if (setCard) {
    const expBtn = document.createElement("button");
    expBtn.className = "btn"; expBtn.type = "button"; expBtn.textContent = "📤 Salin Kode Simpanan";
    expBtn.onclick = () => {
      const dump = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("block_blast_mini_")) dump[k] = localStorage.getItem(k);
      }
      prompt("Salin kode simpanan ini:", btoa(unescape(encodeURIComponent(JSON.stringify(dump)))));
    };
    const impBtn = document.createElement("button");
    impBtn.className = "btn"; impBtn.type = "button"; impBtn.textContent = "📥 Muat Kode Simpanan";
    impBtn.onclick = () => {
      const code = prompt("Tempel kode simpanan:");
      if (!code) return;
      try {
        const dump = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
        Object.entries(dump).forEach(([k, v]) => { if (k.startsWith("block_blast_mini_")) localStorage.setItem(k, String(v)); });
        location.reload();
      } catch (e) {
        if (typeof showBanner === "function") showBanner("KODE TIDAK VALID");
      }
    };
    setCard.insertBefore(expBtn, setBack || null);
    setCard.insertBefore(impBtn, setBack || null);
  }
})();

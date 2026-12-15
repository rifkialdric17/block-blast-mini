(() => {
  const css = document.createElement("style");
  css.textContent = `
    .si-wrap{display:flex;align-items:center;gap:9px;min-width:0}
    .si-pic{width:34px;height:34px;border-radius:9px;flex-shrink:0;display:grid;place-items:center;border:1px solid rgba(255,255,255,.16);background:#0f172a;overflow:hidden}
    .si-pic svg{width:24px;height:24px;display:block}
    .si-cube{width:20px;height:20px;background:#38bdf8;border-radius:5px;box-shadow:inset 0 2px 0 rgba(255,255,255,.4),inset 0 -2px 0 rgba(0,0,0,.3)}
    .si-cube.bevel{border-radius:2px;box-shadow:inset 4px 4px 0 rgba(255,255,255,.55),inset -4px -4px 0 rgba(0,0,0,.45)}
    .si-cube.round{border-radius:42%}
    .si-cube.outline{background:#0f172a;border:2.5px solid #38bdf8;box-shadow:inset 0 0 6px #38bdf8,0 0 6px #38bdf8}
    .si-mini-grid{width:24px;height:24px;padding:3px;border-radius:5px;display:grid;grid-template-columns:repeat(2,1fr);gap:2px}
    .si-mini-grid i{display:block;border-radius:2px;background:rgba(255,255,255,.22)}
  `;
  document.head.appendChild(css);

  const makeThumb = (name) => {
    const el = document.createElement("span");
    el.className = "si-pic";
    if (name.startsWith("Bentuk:")) {
      const mod = name.includes("Permata") ? "bevel" : name.includes("Kapsul") ? "round" : name.includes("Neon") ? "outline" : "";
      el.innerHTML = `<span class="si-cube ${mod}"></span>`;
    } else if (name.startsWith("Papan:")) {
      const bg = name.includes("Kayu")
        ? "linear-gradient(145deg,#5c3a23,#2d1b10)"
        : name.includes("Karbon")
        ? "repeating-linear-gradient(45deg,#111827 0 4px,#334155 4px 8px)"
        : name.includes("Kaca")
        ? "linear-gradient(160deg,rgba(186,230,253,.5),rgba(30,58,138,.7))"
        : "#0d1526";
      el.innerHTML = `<span class="si-mini-grid" style="background:${bg}"><i></i><i></i><i></i><i></i></span>`;
    } else if (name.startsWith("Ledakan:")) {
      if (name.includes("Cincin")) {
        el.innerHTML = `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#fde047" stroke-width="2.5"/><circle cx="12" cy="12" r="3" fill="#38bdf8"/></svg>`;
      } else if (name.includes("Bintang")) {
        el.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.1L22 9l-5 4.8L18.2 21 12 17.6 5.8 21 7 13.8 2 9l7.1-.9L12 2z" fill="#facc15"/></svg>`;
      } else if (name.includes("Kilat")) {
        el.innerHTML = `<svg viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/></svg>`;
      } else {
        el.innerHTML = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="#fde047"/><circle cx="5" cy="7" r="2" fill="#fb7185"/><circle cx="19" cy="7" r="2" fill="#4ade80"/><circle cx="6" cy="18" r="2" fill="#38bdf8"/><circle cx="18" cy="17" r="2" fill="#c084fc"/></svg>`;
      }
    } else if (name.startsWith("Suara:")) {
      if (name.includes("Retro")) {
        el.innerHTML = `<svg viewBox="0 0 24 24" fill="none"><path d="M3 16h4V8h5v8h4V8h5" stroke="#4ade80" stroke-width="2.4" stroke-linejoin="miter"/></svg>`;
      } else if (name.includes("Lonceng")) {
        el.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 00-6 6v4l-2 3h16l-2-3V9a6 6 0 00-6-6zm-2 15a2 2 0 004 0h-4z" fill="#7dd3fc"/></svg>`;
      } else if (name.includes("Kayu")) {
        el.innerHTML = `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#f59e0b" stroke-width="2.2"/><circle cx="12" cy="12" r="4" stroke="#fbbf24" stroke-width="1.8"/><circle cx="12" cy="12" r="1.4" fill="#fde68a"/></svg>`;
      } else {
        el.innerHTML = `<svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12" stroke="#c084fc" stroke-width="2.2" fill="none"/><circle cx="7" cy="18" r="2.5" fill="#c084fc"/><circle cx="17" cy="16" r="2.5" fill="#c084fc"/></svg>`;
      }
    } else if (name.startsWith("Arena:")) {
      const bg = name.includes("Senja")
        ? "radial-gradient(circle at 25% 20%,#a855f7,#311042 60%,#0f071a)"
        : name.includes("Zamrud")
        ? "radial-gradient(circle at 75% 20%,#10b981,#064e3b 60%,#041f18)"
        : name.includes("Bara")
        ? "radial-gradient(circle at 50% 15%,#ef4444,#450a0a 60%,#120505)"
        : name.includes("Bintang")
        ? "radial-gradient(circle at 30% 30%,#fff 1.5px,transparent 2px),radial-gradient(circle at 72% 28%,#fde047 1.5px,transparent 2px),linear-gradient(180deg,#1e3a8a,#02040a)"
        : "linear-gradient(180deg,#28458a,#0f172a)";
      el.style.background = bg;
    } else {
      return null;
    }
    return el;
  };

  const decorate = () => {
    document.querySelectorAll("#styleShelf .row, #fxAudioShelf .row, #wallShelf .row").forEach((row) => {
      if (row.querySelector(".si-pic")) return;
      const box = row.firstElementChild;
      const title = box?.querySelector("strong")?.textContent?.trim() || "";
      const thumb = makeThumb(title);
      if (!box || !thumb) return;
      box.classList.add("si-wrap");
      box.insertBefore(thumb, box.firstChild);
    });
  };

  ["styleShelf", "fxAudioShelf", "wallShelf"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) new MutationObserver(decorate).observe(el, { childList: true });
  });
  decorate();
})();

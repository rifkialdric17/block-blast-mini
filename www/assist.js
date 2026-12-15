(() => {
  const css = document.createElement("style");
  css.textContent = `.cell.will-clear{box-shadow:inset 0 0 0 2px #fde047,0 0 10px rgba(250,204,21,.65)!important;filter:brightness(1.22)}`;
  document.head.appendChild(css);

  const normalizeGrid = () => {
    if (typeof grid === "undefined" || !Array.isArray(grid)) return;
    for (let r = 0; r < SIZE; r++) {
      if (!Array.isArray(grid[r])) grid[r] = Array(SIZE).fill(null);
      for (let c = 0; c < SIZE; c++) {
        if (!grid[r][c]) grid[r][c] = null;
      }
    }
  };

  const clearLineGlow = () => {
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) cells[r][c].classList.remove("will-clear");
    }
  };

  const updateLineGlow = () => {
    clearLineGlow();
    normalizeGrid();
    if (!dragState || !dragState.validPos) return;
    const { row: sr, col: sc } = dragState.validPos;
    const shape = dragState.piece.shape;
    const virt = grid.map((row) => row.slice());
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[0].length; c++) {
        if (shape[r][c]) virt[sr + r][sc + c] = dragState.piece.color;
      }
    }
    for (let r = 0; r < SIZE; r++) {
      if (virt[r].every(Boolean)) {
        for (let c = 0; c < SIZE; c++) cells[r][c].classList.add("will-clear");
      }
    }
    for (let c = 0; c < SIZE; c++) {
      if (virt.every((row) => Boolean(row[c]))) {
        for (let r = 0; r < SIZE; r++) cells[r][c].classList.add("will-clear");
      }
    }
  };

  window.addEventListener("pointermove", updateLineGlow);
  window.addEventListener("pointerup", clearLineGlow);
  window.addEventListener("pointercancel", clearLineGlow);

  const fitsAnywhere = (shape) => {
    normalizeGrid();
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) if (canPlace(shape, r, c)) return true;
    }
    return false;
  };

  const origRefill = window.refillTray;
  if (typeof origRefill === "function") {
    window.refillTray = () => {
      origRefill();
      if (tray.some((p) => p && fitsAnywhere(p.shape))) return;
      const playable = SHAPES.filter((s) => fitsAnywhere(s));
      if (!playable.length) return;
      const pick = playable[Math.floor(Math.random() * playable.length)];
      const slotIdx = Math.floor(Math.random() * tray.length);
      tray[slotIdx] = { shape: pick, color: COLORS[Math.floor(Math.random() * COLORS.length)] };
      renderTray();
    };
  }

  window.placePiece = (index, piece, sr, sc) => {
    normalizeGrid();
    let placed = 0;
    for (let r = 0; r < piece.shape.length; r++) {
      for (let c = 0; c < piece.shape[0].length; c++) {
        if (!piece.shape[r][c]) continue;
        grid[sr + r][sc + c] = piece.color;
        placed++;
      }
    }
    tray[index] = null;
    score += placed;
    if (typeof playTone === "function") playTone(340, 0.07, "triangle", 0.12);
    if (typeof vibrate === "function") vibrate(12);
    renderBoard();
    renderTray();

    const fullRows = [];
    const fullCols = [];
    for (let r = 0; r < SIZE; r++) {
      if (grid[r].every(Boolean)) fullRows.push(r);
    }
    for (let c = 0; c < SIZE; c++) {
      if (grid.every((row) => Boolean(row[c]))) fullCols.push(c);
    }

    const lines = fullRows.length + fullCols.length;
    if (lines > 0) {
      combo++;
      const bonus = lines * 10 * lines * combo;
      score += bonus;
      updateHUD();
      if (typeof showBanner === "function") {
        showBanner(combo > 1 ? `COMBO x${combo}! +${bonus}` : `+${bonus}`);
      }
      if (typeof playTone === "function") playTone(520 + combo * 70, 0.16, "triangle", 0.16);
      if (typeof vibrate === "function") vibrate(25);
      if ((combo >= 2 || lines >= 2) && typeof triggerShake === "function") triggerShake();

      const toClear = new Set();
      fullRows.forEach((r) => { for (let c = 0; c < SIZE; c++) toClear.add(`${r},${c}`); });
      fullCols.forEach((c) => { for (let r = 0; r < SIZE; r++) toClear.add(`${r},${c}`); });

      isBusy = true;
      toClear.forEach((k) => {
        const [r, c] = k.split(",").map(Number);
        if (typeof spawnSparks === "function") spawnSparks(r, c, grid[r][c]);
        cells[r][c].classList.add("clearing");
      });
      setTimeout(() => {
        toClear.forEach((k) => {
          const [r, c] = k.split(",").map(Number);
          grid[r][c] = null;
          cells[r][c].classList.remove("clearing");
        });
        renderBoard();
        isBusy = false;
        afterTurn();
      }, 170);
    } else {
      combo = 0;
      updateHUD();
      afterTurn();
    }
  };
})();

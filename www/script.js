const SIZE = 8, BEST_KEY = "block_blast_mini_best_v1", SAVE_KEY = "block_blast_mini_state_v1", THEME_KEY = "block_blast_mini_theme_v1";
const COLORS = ["#38bdf8", "#fb7185", "#4ade80", "#facc15", "#c084fc", "#fb923c"];
const SHAPES = [[[1]], [[1, 1]], [[1], [1]], [[1, 1, 1]], [[1], [1], [1]], [[1, 1, 1, 1]], [[1], [1], [1], [1]], [[1, 1, 1, 1, 1]], [[1], [1], [1], [1], [1]], [[1, 1], [1, 1]], [[1, 1, 1], [1, 1, 1], [1, 1, 1]], [[1, 0], [1, 1]], [[0, 1], [1, 1]], [[1, 1], [1, 0]], [[1, 1], [0, 1]], [[1, 0, 0], [1, 0, 0], [1, 1, 1]], [[0, 0, 1], [0, 0, 1], [1, 1, 1]], [[1, 1, 1], [1, 0, 0], [1, 0, 0]], [[1, 1, 1], [0, 0, 1], [0, 0, 1]], [[1, 1, 1], [0, 1, 0]], [[0, 1, 0], [1, 1, 1]], [[1, 1, 0], [0, 1, 1]], [[0, 1, 1], [1, 1, 0]]];
const $ = (id) => document.getElementById(id);
const appEl = $("app"), boardEl = $("board"), trayEl = $("tray"), scoreEl = $("score"), bestEl = $("best"), bannerEl = $("banner");
const themeBtn = $("themeBtn"), soundBtn = $("soundBtn"), restartBtn = $("restartBtn"), gameOverEl = $("gameOver"), finalScoreEl = $("finalScore"), finalBestEl = $("finalBest"), playAgainBtn = $("playAgainBtn");
let grid = [], cells = [], tray = [null, null, null], score = 0, best = Number(localStorage.getItem(BEST_KEY) || 0), combo = 0, soundOn = true, isBusy = false, dragState = null, audioCtx = null, bannerTimer = null;
const saveState = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify({ grid, tray, score, combo })); } catch (e) {} };
const clearSavedState = () => { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} };
function loadSavedState() {
  try {
    const d = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (!d || !Array.isArray(d.grid) || d.grid.length !== SIZE || !d.grid.every((r) => Array.isArray(r) && r.length === SIZE) || !Array.isArray(d.tray) || d.tray.length !== 3) return false;
    grid = d.grid; tray = d.tray; score = Number(d.score) || 0; combo = Number(d.combo) || 0; return true;
  } catch (e) { return false; }
}
function applyTheme(light) {
  document.body.classList.toggle("light", light);
  themeBtn.textContent = light ? "☀️" : "🌙";
  try { localStorage.setItem(THEME_KEY, light ? "light" : "dark"); } catch (e) {}
}
function playTone(freq, dur = 0.08, type = "triangle", vol = 0.12) {
  if (!soundOn) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain); gain.connect(audioCtx.destination); osc.start(); osc.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}
const vibrate = (ms) => { if (navigator.vibrate) navigator.vibrate(ms); };
const triggerShake = () => { appEl.classList.remove("shake"); void appEl.offsetWidth; appEl.classList.add("shake"); };
function spawnSparks(r, c, color) {
  const rect = cells[r][c].getBoundingClientRect(), cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
  for (let i = 0; i < 4; i++) {
    const s = document.createElement("div"), a = Math.random() * Math.PI * 2, d = 22 + Math.random() * 34;
    s.className = "spark"; s.style.left = `${cx - 4}px`; s.style.top = `${cy - 4}px`; s.style.background = color || "#fde047";
    s.style.setProperty("--dx", `${Math.cos(a) * d}px`); s.style.setProperty("--dy", `${Math.sin(a) * d}px`);
    document.body.appendChild(s); setTimeout(() => s.remove(), 430);
  }
}
const showBanner = (t) => { bannerEl.textContent = t; bannerEl.classList.add("show"); clearTimeout(bannerTimer); bannerTimer = setTimeout(() => bannerEl.classList.remove("show"), 1100); };
function buildBoardDOM() {
  boardEl.innerHTML = "";
  cells = Array.from({ length: SIZE }, () => Array.from({ length: SIZE }, () => { const c = document.createElement("div"); c.className = "cell"; boardEl.appendChild(c); return c; }));
}
function renderBoard() {
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
    const cell = cells[r][c], val = grid[r][c];
    cell.classList.remove("preview"); cell.style.removeProperty("--preview-color"); cell.classList.toggle("filled", Boolean(val));
    if (val) cell.style.setProperty("--block-color", val); else cell.style.removeProperty("--block-color");
  }
}
function updateHUD() {
  scoreEl.textContent = String(score);
  if (score > best) { best = score; try { localStorage.setItem(BEST_KEY, String(best)); } catch (e) {} }
  bestEl.textContent = String(best);
}
const randomPiece = () => ({ shape: SHAPES[Math.floor(Math.random() * SHAPES.length)], color: COLORS[Math.floor(Math.random() * COLORS.length)] });
const refillTray = () => { tray = [randomPiece(), randomPiece(), randomPiece()]; renderTray(); };
function renderTray() {
  trayEl.innerHTML = "";
  tray.forEach((piece, index) => {
    const slot = document.createElement("div");
    slot.className = piece ? "slot" : "slot empty";
    if (piece) {
      const rows = piece.shape.length, cols = piece.shape[0].length, el = document.createElement("div");
      el.className = "piece"; el.style.gridTemplateColumns = `repeat(${cols}, 16px)`; el.style.gridTemplateRows = `repeat(${rows}, 16px)`; el.style.setProperty("--block-color", piece.color);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const m = document.createElement("div"); m.className = piece.shape[r][c] ? "mini-cell on" : "mini-cell"; el.appendChild(m); }
      slot.appendChild(el); slot.addEventListener("pointerdown", (e) => startDrag(e, index));
    }
    trayEl.appendChild(slot);
  });
}
function canPlace(shape, sr, sc) {
  for (let r = 0; r < shape.length; r++) for (let c = 0; c < shape[0].length; c++) {
    if (!shape[r][c]) continue;
    const nr = sr + r, nc = sc + c;
    if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE || grid[nr][nc] !== null) return false;
  }
  return true;
}
const hasAnyValidMove = () => tray.some((p) => { if (!p) return false; for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (canPlace(p.shape, r, c)) return true; return false; });
const clearPreview = () => { for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) { cells[r][c].classList.remove("preview"); cells[r][c].style.removeProperty("--preview-color"); } };
function getDropPosition(cx, cy, shape) {
  const rect = boardEl.getBoundingClientRect(), step = rect.width / SIZE;
  const x = cx - (shape[0].length * step) / 2, y = cy - step * 1.45 - (shape.length * step) / 2;
  return { row: Math.round((y - rect.top) / step), col: Math.round((x - rect.left) / step), x, y };
}
function startDrag(e, index) {
  if (isBusy || dragState || !tray[index]) return;
  e.preventDefault();
  const piece = tray[index], rows = piece.shape.length, cols = piece.shape[0].length, size = Math.floor((boardEl.getBoundingClientRect().width - 4 * (SIZE - 1)) / SIZE);
  const ghost = document.createElement("div");
  ghost.className = "drag-ghost"; ghost.style.gridTemplateColumns = `repeat(${cols}, ${size}px)`; ghost.style.gridTemplateRows = `repeat(${rows}, ${size}px)`; ghost.style.setProperty("--block-color", piece.color);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const b = document.createElement("div"); b.className = piece.shape[r][c] ? "ghost-cell on" : "ghost-cell"; b.style.width = `${size}px`; b.style.height = `${size}px`; ghost.appendChild(b); }
  document.body.appendChild(ghost); dragState = { index, piece, ghost, validPos: null }; playTone(260, 0.05, "sine", 0.08); moveDrag(e);
  window.addEventListener("pointermove", moveDrag, { passive: false }); window.addEventListener("pointerup", endDrag); window.addEventListener("pointercancel", endDrag);
}
function moveDrag(e) {
  if (!dragState) return;
  e.preventDefault();
  const { piece, ghost } = dragState, pos = getDropPosition(e.clientX, e.clientY, piece.shape);
  ghost.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`; clearPreview();
  if (canPlace(piece.shape, pos.row, pos.col)) {
    dragState.validPos = { row: pos.row, col: pos.col };
    for (let r = 0; r < piece.shape.length; r++) for (let c = 0; c < piece.shape[0].length; c++) if (piece.shape[r][c]) { const cell = cells[pos.row + r][pos.col + c]; cell.classList.add("preview"); cell.style.setProperty("--preview-color", `${piece.color}66`); }
  } else dragState.validPos = null;
}
function endDrag() {
  if (!dragState) return;
  window.removeEventListener("pointermove", moveDrag); window.removeEventListener("pointerup", endDrag); window.removeEventListener("pointercancel", endDrag);
  const { index, piece, ghost, validPos } = dragState;
  ghost.remove(); clearPreview(); dragState = null;
  if (validPos) placePiece(index, piece, validPos.row, validPos.col);
}
function placePiece(index, piece, sr, sc) {
  let placed = 0;
  for (let r = 0; r < piece.shape.length; r++) for (let c = 0; c < piece.shape[0].length; c++) if (piece.shape[r][c]) { grid[sr + r][sc + c] = piece.color; placed++; }
  tray[index] = null; score += placed; playTone(340, 0.07, "triangle", 0.12); vibrate(12); renderBoard(); renderTray();
  const fullRows = [], fullCols = [];
  for (let r = 0; r < SIZE; r++) if (grid[r].every((v) => v !== null)) fullRows.push(r);
  for (let c = 0; c < SIZE; c++) if (grid.every((row) => row[c] !== null)) fullCols.push(c);
  const lines = fullRows.length + fullCols.length;
  if (lines > 0) {
    combo++; const bonus = lines * 10 * lines * combo; score += bonus; updateHUD();
    showBanner(combo > 1 ? `COMBO x${combo}! +${bonus}` : `+${bonus}`); playTone(520 + combo * 70, 0.16, "triangle", 0.16); vibrate(25);
    if (combo >= 2 || lines >= 2) triggerShake();
    const toClear = new Set();
    fullRows.forEach((r) => { for (let c = 0; c < SIZE; c++) toClear.add(`${r},${c}`); });
isBusy = true;
toClear.forEach((k) => { const [r, c] = k.split(",").map(Number); spawnSparks(r, c, grid[r][c]); cells[r][c].classList.add("clearing"); });
setTimeout(() => { toClear.forEach((k) => { const [r, c] = k.split(",").map(Number); grid[r][c] = null; cells[r][c].classList.remove("clearing"); }); renderBoard(); isBusy = false; afterTurn(); }, 170);
} else { combo = 0; updateHUD(); afterTurn(); }
}
function afterTurn() {
if (tray.every((item) => item === null)) refillTray();
if (!hasAnyValidMove()) { clearSavedState(); finalScoreEl.textContent = String(score); finalBestEl.textContent = String(best); gameOverEl.classList.remove("hidden"); playTone(190, 0.28, "sawtooth", 0.11); }
else saveState();
}
function startGame() {
clearSavedState(); grid = Array.from({ length: SIZE }, () => Array(SIZE).fill(null)); score = 0; combo = 0; isBusy = false;
gameOverEl.classList.add("hidden"); bannerEl.classList.remove("show"); buildBoardDOM(); renderBoard(); refillTray(); updateHUD(); saveState();
}
function init() {
applyTheme(localStorage.getItem(THEME_KEY) === "light");
if (loadSavedState()) { buildBoardDOM(); renderBoard(); renderTray(); updateHUD(); if (!hasAnyValidMove()) startGame(); } else startGame();
}
themeBtn.addEventListener("click", () => applyTheme(!document.body.classList.contains("light")));
soundBtn.addEventListener("click", () => { soundOn = !soundOn; soundBtn.textContent = soundOn ? "🔊" : "🔇"; });
restartBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);
init();

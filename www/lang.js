(() => {
  const KEY = "block_blast_mini_lang_v1";
  const DICT = {
    id: ["Indonesia","SKOR","TERBAIK","Bermain","Lanjutkan","Belanja Warna","Misi Harian","Pengaturan","Kembali","Game Over","Main Lagi","Acak 3","Bom Tengah","Undo","Koin","Level","Pasang 25 balok","Hapus 5 baris","Capai Combo x2","🎬 Tonton Iklan: +30 Koin","🎬 Tonton Iklan: Lanjut Main","Reset Level (ke Level 1)","Suara","Getar","Tema","Aktif","Mati","Gelap","Terang","Dipakai","Pakai","Tertinggi"],
    en: ["English","SCORE","BEST","Play","Continue","Color Shop","Daily Missions","Settings","Back","Game Over","Play Again","Reroll 3","Center Bomb","Undo","Coins","Level","Place 25 blocks","Clear 5 lines","Reach Combo x2","🎬 Watch Ad: +30 Coins","🎬 Watch Ad: Continue","Reset Level (to Level 1)","Sound","Vibrate","Theme","On","Off","Dark","Light","Used","Use","Highest"],
    de: ["Deutsch","PUNKTE","REKORD","Spielen","Weiter","Farbshop","Tagesmissionen","Einstellungen","Zurück","Game Over","Nochmal","Neu 3","Mitte-Bombe","Zurück","Münzen","Level","25 Blöcke setzen","5 Reihen löschen","Combo x2 erreichen","🎬 Werbung: +30 Münzen","🎬 Werbung: Weiter","Level zurücksetzen (1)","Ton","Vibration","Design","Ein","Aus","Dunkel","Hell","Aktiv","Wählen","Rekord"],
    ja: ["日本語","スコア","ベスト","プレイ","つづき","カラーショップ","デイリー","設定","戻る","ゲームオーバー","もう一度","入替3","中央ボム","戻す","コイン","レベル","25ブロック配置","5ライン消去","コンボx2達成","🎬 広告を見る: +30コイン","🎬 広告を見る: コンティニュー","レベルリセット (1へ)","音","振動","テーマ","オン","オフ","ダーク","ライト","使用中","使う","最高"],
    zh: ["中文","分数","最高分","开始游戏","继续","配色商店","每日任务","设置","返回","游戏结束","再来一局","换3块","中心炸弹","撤回","金币","关卡","放置25个方块","消除5行","达成连击x2","🎬 看广告: +30金币","🎬 看广告: 继续游戏","重置关卡 (回到1)","音效","震动","主题","开","关","深色","浅色","使用中","使用","最高"],
    ms: ["Bahasa Melayu","SKOR","TERBAIK","Main","Sambung","Kedai Warna","Misi Harian","Tetapan","Kembali","Tamat","Main Semula","Rawak 3","Bom Tengah","Batal","Syiling","Tahap","Letak 25 blok","Padam 5 baris","Capai Combo x2","🎬 Tonton Iklan: +30 Syiling","🎬 Tonton Iklan: Sambung","Set Semula Tahap (1)","Bunyi","Getar","Tema","Aktif","Mati","Gelap","Cerah","Dipakai","Pakai","Tertinggi"],
    ru: ["Русский","СЧЁТ","РЕКОРД","Играть","Продолжить","Магазин","Задания","Настройки","Назад","Конец игры","Ещё раз","Смена 3","Бомба","Отмена","Монеты","Уровень","Поставить 25 блоков","Убрать 5 линий","Комбо x2","🎬 Реклама: +30 монет","🎬 Реклама: Продолжить","Сброс уровня (до 1)","Звук","Вибро","Тема","Вкл","Выкл","Тёмная","Светлая","Активно","Выбрать","Макс"],
    ko: ["한국어","점수","최고","플레이","계속하기","색상 상점","일일 미션","설정","뒤로","게임 오버","다시 하기","바꾸기3","중앙 폭탄","되돌리기","코인","레벨","블록 25개 놓기","5줄 제거","콤보 x2 달성","🎬 광고 보기: +30코인","🎬 광고 보기: 이어하기","레벨 초기화 (1로)","소리","진동","테마","켜짐","꺼짐","어둡게","밝게","사용 중","사용","최고"],
    es: ["Español","PUNTOS","RÉCORD","Jugar","Continuar","Tienda","Misiones","Ajustes","Volver","Fin del juego","Reintentar","Cambiar 3","Bomba","Deshacer","Monedas","Nivel","Coloca 25 bloques","Elimina 5 líneas","Logra Combo x2","🎬 Ver anuncio: +30 monedas","🎬 Ver anuncio: Seguir","Reiniciar nivel (a 1)","Sonido","Vibrar","Tema","Sí","No","Oscuro","Claro","En uso","Usar","Máximo"],
    tr: ["Türkçe","SKOR","EN İYİ","Oyna","Devam Et","Renk Mağazası","Günlük Görev","Ayarlar","Geri","Oyun Bitti","Tekrar Oyna","Yenile 3","Orta Bomba","Geri Al","Altın","Seviye","25 blok yerleştir","5 satır temizle","Combo x2 yap","🎬 Reklam izle: +30 Altın","🎬 Reklam izle: Devam Et","Seviyeyi sıfırla (1)","Ses","Titreşim","Tema","Açık","Kapalı","Koyu","Açık","Seçili","Kullan","En Yüksek"]
  };
  const BMAP = {
    "AREA TENGAH BERSIH": ["AREA TENGAH BERSIH","CENTER CLEARED","MITTE FREI","中央クリア","中心已清除","TENGAH BERSIH","ЦЕНТР ОЧИЩЕН","중앙 제거됨","CENTRO LIMPIO","ORTA TEMİZLENDİ"],
    "LANGKAH DIBATALKAN": ["LANGKAH DIBATALKAN","MOVE UNDONE","ZUG RÜCKGÄNGIG","一手戻しました","已撤回一步","LANGKAH DIBATALKAN","ХОД ОТМЕНЁН","되돌리기 완료","JUGADA DESHECHA","HAMLE GERİ ALINDI"],
    "BALOK DIACAK": ["BALOK DIACAK","BLOCKS REROLLED","NEUE BLÖCKE","ブロック入替","已换方块","BLOK DIRAWAK","БЛОКИ ОБНОВЛЕНЫ","블록 교체됨","BLOQUES NUEVOS","BLOKLAR YENİLENDİ"],
    "REVIVE BERHASIL": ["REVIVE BERHASIL","REVIVED","WIEDERBELEBT","復活成功","复活成功","BANGKIT SEMULA","ВОЗРОЖДЕНИЕ","부활 성공","REVIVIDO","DEVAM EDİLDİ"],
    "LEVEL DIRESET KE": ["LEVEL DIRESET KE","LEVEL RESET TO","LEVEL ZURÜCK AUF","レベルリセット","关卡重置为","TAHAP DISET KE","УРОВЕНЬ СБРОШЕН ДО","레벨 초기화","NIVEL REINICIADO A","SEVİYE SIFIRLANDI"],
    "DARI IKLAN": ["DARI IKLAN","FROM AD","AUS WERBUNG","広告報酬","来自广告","DARI IKLAN","ЗА РЕКЛАМУ","광고 보상","DEL ANUNCIO","REKLAMDAN"],
    "MISI SELESAI": ["MISI SELESAI","MISSION DONE","MISSION FERTIG","ミッション達成","任务完成","MISI SELESAI","ЗАДАНИЕ ВЫПОЛНЕНО","미션 완료","MISIÓN LISTA","GÖREV TAMAM"],
    "ALL CLEAR": ["ALL CLEAR","ALL CLEAR","ALLES FREI","全消し","全清","SEMUA BERSIH","ВСЁ ЧИСТО","올 클리어","TODO LIMPIO","TAM TEMİZ"],
    "BUTUH": ["BUTUH","NEED","BRAUCHE","必要","需要","PERLU","НУЖНО","필요","NECESITAS","GEREKLİ"],
    "KOIN": ["KOIN","COINS","MÜNZEN","コイン","金币","SYILING","МОНЕТ","코인","MONEDAS","ALTIN"]
  };
  const KEYS = Object.keys(DICT);
  let cur = localStorage.getItem(KEY) || "id";
  if (!DICT[cur]) cur = "id";
  const q = (id) => document.getElementById(id);
  const setTxt = (id, txt) => { const el = q(id); if (el && el.textContent !== txt) el.textContent = txt; };
  const trText = (s) => {
    const idx = Math.max(0, KEYS.indexOf(cur));
    let out = String(s || "");
    Object.keys(BMAP).forEach((k) => { out = out.replace(new RegExp(k, "g"), BMAP[k][idx]); });
    return out.replace(/\bLEVEL\b/g, (DICT[cur][15] || "LEVEL").toUpperCase());
  };
  const bEl = q("banner");
  if (bEl) new MutationObserver(() => {
    const next = trText(bEl.textContent);
    if (bEl.textContent !== next) bEl.textContent = next;
  }).observe(bEl, { childList: true, characterData: true, subtree: true });
  const syncLvlInfo = () => {
    const el = q("mLvlInfo");
    if (!el) return;
    const nums = el.textContent.match(/\d+/g);
    if (!nums || nums.length < 2) return;
    const t = DICT[cur] || DICT.id;
    const next = `${t[15]}: ${nums[0]} (${t[31]}: ${nums[1]})`;
    if (el.textContent !== next) el.textContent = next;
  };
  const lvlInfoEl = q("mLvlInfo");
  if (lvlInfoEl) new MutationObserver(syncLvlInfo).observe(lvlInfoEl, { childList: true, characterData: true, subtree: true });
  const hasSave = () => {
    try { const d = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); return Boolean(d && (d.score > 0 || (d.grid && d.grid.some((r) => r.some(Boolean))))); }
    catch (e) { return false; }
  };
  const syncDynamic = () => {
    const t = DICT[cur] || DICT.id;
    setTxt("pReroll", `🎲 ${t[11]} (25)`);
    setTxt("pBomb", `💣 ${t[12]} (45)`);
    setTxt("pUndo", `↩ ${t[13]} (15)`);
    syncLvlInfo();
    document.querySelectorAll("#sList .row button").forEach((b) => {
      const num = b.textContent.match(/\d+/);
      const next = num ? `${num[0]} ${t[14]}` : b.classList.contains("main") ? t[29] : t[30];
      if (b.textContent !== next) b.textContent = next;
    });
  };
  const apply = () => {
    const t = DICT[cur] || DICT.id;
    document.documentElement.lang = cur;
    const labels = document.querySelectorAll(".hud .stat .label");
    if (labels[0]) labels[0].textContent = t[1];
    if (labels[1]) labels[1].textContent = t[15].toUpperCase();
    if (labels[2]) labels[2].textContent = t[2];
    if (q("lvlTxt")) q("lvlTxt").textContent = q("lvlTxt").textContent.replace(/^\S+/, t[15]);
    setTxt("mPlay", hasSave() ? t[4] : t[3]);
    setTxt("mShop", `🎨 ${t[5]}`);
    setTxt("mDaily", `🎯 ${t[6]}`);
    setTxt("mSet", `⚙️ ${t[7]}`);
    ["sBack", "setBack", "dBack"].forEach((id) => setTxt(id, t[8]));
    const sh = document.querySelector("#mShopBox h3"); if (sh) sh.textContent = t[5];
    const dh = document.querySelector("#mDailyBox h3"); if (dh) dh.textContent = t[6];
    const th = document.querySelector("#mSetBox h3"); if (th) th.textContent = t[7];
    const gh = document.querySelector("#gameOver h2"); if (gh) gh.textContent = t[9];
    setTxt("playAgainBtn", t[10]);
    setTxt("adFreeCoin", t[19]);
    setTxt("adReviveBtn", t[20]);
    setTxt("resetLvlBtn", t[21]);
    if (q("mCoin")) q("mCoin").textContent = q("mCoin").textContent.replace(/^[^:]+:/, `${t[14]}:`);
    if (q("sCoin")) q("sCoin").textContent = q("sCoin").textContent.replace(/^[^:]+:/, `${t[14]}:`);
    const sndOn = q("soundBtn")?.textContent !== "🔇";
    setTxt("setSnd", `${t[22]}: ${sndOn ? t[25] : t[26]}`);
    const vibOn = !/Mati|Off|Aus|オフ|关|Выкл|꺼짐|No|Kapalı/.test(q("setVib")?.textContent || "");
    setTxt("setVib", `${t[23]}: ${vibOn ? t[25] : t[26]}`);
    setTxt("setThm", `${t[24]}: ${document.body.classList.contains("light") ? t[28] : t[27]}`);
    document.querySelectorAll("#dList .row strong").forEach((el, i) => { if (t[16 + i]) el.textContent = t[16 + i]; });
    document.querySelectorAll("#dList .row > .pill").forEach((el) => { el.textContent = el.textContent.replace(/(Koin|Coins|Münzen|コイン|金币|Syiling|Монет|코인|Monedas|Altın)$/i, t[14]); });
    syncDynamic();
  };
  const setCard = document.querySelector("#mSetBox .card"), setBack = q("setBack");
  if (setCard) {
    const sel = document.createElement("select");
    sel.id = "langSelect"; sel.className = "btn"; sel.style.textAlign = "center";
    KEYS.forEach((code) => {
      const opt = document.createElement("option");
      opt.value = code; opt.textContent = `🌐 ${DICT[code][0]}`;
      if (code === cur) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.onchange = () => { cur = sel.value; try { localStorage.setItem(KEY, cur); } catch (e) {} apply(); };
    setCard.insertBefore(sel, setBack || null);
  }
  ["mPlay","mShop","mDaily","mSet","sBack","setBack","dBack","setSnd","setVib","setThm"].forEach((id) => {
    const el = q(id);
    if (el) el.addEventListener("click", () => setTimeout(apply, 0));
  });
  setInterval(syncDynamic, 500);
  apply();
})();

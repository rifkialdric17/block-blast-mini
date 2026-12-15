(() => {
  const KEY = "block_blast_mini_lang_v1";
  const LANGS = ["id","en","de","ja","zh","ms","ru","ko","es","tr"];
  const PHRASES = [
    ["Pratinjau Shop","Shop Preview","Shop-Vorschau","ショッププレビュー","商店预览","Pratonton Kedai","Превью магазина","상점 미리보기","Vista previa","Mağaza Önizleme"],
    ["Ketuk nama item untuk mencoba","Tap item name to preview","Tippe auf einen Namen","項目名をタップして試す","点击名称预览","Ketuk nama item untuk cuba","Нажмите на название","항목 이름을 눌러 미리보기","Toca el nombre para probar","Denemek için ada dokun"],
    ["Klasik","Classic","Klassisch","クラシック","经典","Klasik","Классика","클래식","Clásico","Klasik"],
    ["Neon","Neon","Neon","ネオン","霓虹","Neon","Неон","네온","Neón","Neon"],
    ["Pastel","Pastel","Pastell","パステル","粉彩","Pastel","Пастель","파스텔","Pastel","Pastel"],
    ["Sunset","Sunset","Sonnenuntergang","サンセット","日落","Senja","Закат","노을","Atardecer","Gün Batımı"],
    ["Galaxy","Galaxy","Galaxie","ギャラクシー","星系","Galaksi","Галактика","갤럭시","Galaxia","Galaksi"],
    ["Aurora ✨","Aurora ✨","Aurora ✨","オーロラ ✨","极光 ✨","Aurora ✨","Аврора ✨","오로라 ✨","Aurora ✨","Aurora ✨"],
    ["Lava 🔥","Lava 🔥","Lava 🔥","溶岩 🔥","熔岩 🔥","Lava 🔥","Лава 🔥","용암 🔥","Lava 🔥","Lav 🔥"],
    ["Cyber ⚡","Cyber ⚡","Cyber ⚡","サイバー ⚡","赛博 ⚡","Siber ⚡","Кибер ⚡","사이버 ⚡","Ciber ⚡","Siber ⚡"],
    ["Kristal 💎","Crystal 💎","Kristall 💎","クリスタル 💎","水晶 💎","Kristal 💎","Кристалл 💎","크리스탈 💎","Cristal 💎","Kristal 💎"],
    ["Bentuk Balok","Block Shape","Blockform","ブロック形状","方块形状","Bentuk Blok","Форма блоков","블록 모양","Forma de bloque","Blok Şekli"],
    ["Latar Papan","Board Skin","Brett-Design","ボード背景","棋盘背景","Latar Papan","Фон поля","보드 배경","Fondo tablero","Tahta Teması"],
    ["Efek Ledakan Pecah","Clear Effect","Lösch-Effekt","消去エフェクト","消除特效","Kesan Letupan","Эффект очистки","제거 효과","Efecto al limpiar","Patlama Efekti"],
    ["Paket Efek Suara","Sound Pack","Sound-Paket","サウンドパック","音效包","Pek Kesan Bunyi","Набор звуков","사운드 팩","Pack de sonido","Ses Paketi"],
    ["Wallpaper Arena","Arena Wallpaper","Arena-Hintergrund","アリーナ背景","场地壁纸","Kertas Dinding Arena","Фон арены","아레나 배경","Fondo arena","Arena Duvar Kağıdı"],
    ["Gelar Profil","Profile Title","Profil-Titel","プロフィール称号","个人称号","Gelaran Profil","Титул профиля","프로필 칭호","Título perfil","Profil Unvanı"],
    ["Balok & Papan","Blocks & Board","Blöcke & Brett","ブロックと盤面","方块与棋盘","Blok & Papan","Блоки и поле","블록과 보드","Bloques y tablero","Blok ve Tahta"],
    ["Efek & Suara","FX & Sound","Effekte & Ton","演出と音","特效与音效","Kesan & Bunyi","Эффекты и звук","효과와 소리","Efectos y sonido","Efekt ve Ses"],
    ["Semua","All","Alle","すべて","全部","Semua","Все","전체","Todo","Tümü"],
    ["Warna","Colors","Farben","カラー","颜色","Warna","Цвета","색상","Colores","Renkler"],
    ["Arena","Arena","Arena","アリーナ","场地","Arena","Арена","아레나","Arena","Arena"],
    ["Gelar","Titles","Titel","称号","称号","Gelaran","Титулы","칭호","Títulos","Unvanlar"],
    ["Bentuk: Standar","Shape: Standard","Form: Standard","形状: 標準","形状: 标准","Bentuk: Standard","Форма: Стандарт","모양: 기본","Forma: Estándar","Şekil: Standart"],
    ["Bentuk: Permata","Shape: Gem","Form: Juwel","形状: 宝石","形状: 宝石","Bentuk: Permata","Форма: Кристалл","모양: 보석","Forma: Gema","Şekil: Mücevher"],
    ["Bentuk: Kapsul","Shape: Capsule","Form: Kapsel","形状: カプセル","形状: 胶囊","Bentuk: Kapsul","Форма: Капсула","모양: 캡슐","Forma: Cápsula","Şekil: Kapsül"],
    ["Bentuk: Garis Neon","Shape: Neon Line","Form: Neon-Linie","形状: ネオン線","形状: 霓虹线","Bentuk: Garis Neon","Форма: Неон","모양: 네온 라인","Forma: Neón","Şekil: Neon Çizgi"],
    ["Papan: Biru Malam","Board: Night Blue","Brett: Nachtblau","盤面: 夜ブルー","棋盘: 夜蓝","Papan: Biru Malam","Поле: Ночь","보드: 밤하늘","Tablero: Noche","Tahta: Gece Mavisi"],
    ["Papan: Kayu Hangat","Board: Warm Wood","Brett: Warmes Holz","盤面: 木目","棋盘: 暖木","Papan: Kayu Hangat","Поле: Дерево","보드: 우드","Tablero: Madera","Tahta: Ahşap"],
    ["Papan: Karbon","Board: Carbon","Brett: Karbon","盤面: カーボン","棋盘: 碳纤维","Papan: Karbon","Поле: Карбон","보드: 카본","Tablero: Carbono","Tahta: Karbon"],
    ["Papan: Kaca Es","Board: Ice Glass","Brett: Eisglas","盤面: 氷ガラス","棋盘: 冰晶","Papan: Kaca Ais","Поле: Лёд","보드: 얼음 유리","Tablero: Cristal","Tahta: Buz Cam"],
    ["Ledakan: Percikan","FX: Sparks","Effekt: Funken","演出: 火花","特效: 火花","Letupan: Percikan","Эффект: Искры","효과: 불꽃","Efecto: Chispas","Efekt: Kıvılcım"],
    ["Ledakan: Cincin Kejut","FX: Shockwave","Effekt: Druckwelle","演出: 衝撃波","特效: 冲击波","Letupan: Gelombang","Эффект: Волна","효과: 충격파","Efecto: Onda","Efekt: Şok Dalgası"],
    ["Ledakan: Bintang Emas","FX: Gold Stars","Effekt: Goldsterne","演出: 金の星","特效: 金星","Letupan: Bintang Emas","Эффект: Звёзды","효과: 황금 별","Efecto: Estrellas","Efekt: Altın Yıldız"],
    ["Ledakan: Kilat Vertikal","FX: Lightning","Effekt: Blitz","演出: 稲妻","特效: 闪电","Letupan: Kilat","Эффект: Молния","효과: 번개","Efecto: Rayo","Efekt: Şimşek"],
    ["Suara: Standar","Sound: Standard","Ton: Standard","音: 標準","音效: 标准","Bunyi: Standard","Звук: Стандарт","소리: 기본","Sonido: Estándar","Ses: Standart"],
    ["Suara: Arcade Retro","Sound: Retro Arcade","Ton: Retro-Arcade","音: レトロ","音效: 复古街机","Bunyi: Arked Retro","Звук: Ретро","소리: 레트로","Sonido: Retro","Ses: Retro"],
    ["Suara: Lonceng Kaca","Sound: Glass Bell","Ton: Glasglocke","音: ガラス鈴","音效: 玻璃铃","Bunyi: Loceng Kaca","Звук: Колокольчик","소리: 유리 종","Sonido: Campana","Ses: Cam Çan"],
    ["Suara: Kayu Lembut","Sound: Soft Wood","Ton: Weiches Holz","音: 木の音","音效: 轻木","Bunyi: Kayu Lembut","Звук: Мягкое дерево","소리: 나무","Sonido: Madera","Ses: Yumuşak Ahşap"],
    ["Arena: Bawaan","Arena: Default","Arena: Standard","背景: 標準","场地: 默认","Arena: Asal","Арена: Стандарт","아레나: 기본","Arena: Base","Arena: Varsayılan"],
    ["Arena: Senja Ungu","Arena: Purple Dusk","Arena: Lila Dämmerung","背景: 紫の夕暮れ","场地: 紫暮","Arena: Senja Ungu","Арена: Закат","아레나: 보라 노을","Arena: Ocaso","Arena: Mor Alacakaranlık"],
    ["Arena: Hutan Zamrud","Arena: Emerald Forest","Arena: Smaragdwals","背景: 翠の森","场地: 翡翠林","Arena: Hutan Zamrud","Арена: Изумруд","아레나: 에메랄드","Arena: Esmeralda","Arena: Zümrüt Orman"],
    ["Arena: Bara Malam","Arena: Night Ember","Arena: Nachtglut","背景: 夜の熾火","场地: 夜烬","Arena: Bara Malam","Арена: Угли","아레나: 밤의 불씨","Arena: Brasa","Arena: Gece Koru"],
    ["Arena: Langit Bintang","Arena: Starry Sky","Arena: Sternenhimmel","背景: 星空","场地: 星空","Arena: Langit Bintang","Арена: Звёзды","아레나: 별하늘","Arena: Estrellas","Arena: Yıldızlı Gökyüzü"],
    ["🌱 Pemula","🌱 Rookie","🌱 Neuling","🌱 ビギナー","🌱 新手","🌱 Pemula","🌱 Новичок","🌱 초보자","🌱 Novato","🌱 Çaylak"],
    ["🧱 Arsitek Balok","🧱 Block Architect","🧱 Block-Architekt","🧱 ブロック建築家","🧱 方块建筑师","🧱 Arkitek Blok","🧱 Архитектор","🧱 블록 건축가","🧱 Arquitecto","🧱 Blok Mimarı"],
    ["⚡ Raja Combo","⚡ Combo King","⚡ Combo-König","⚡ コンボ王","⚡ 连击之王","⚡ Raja Combo","⚡ Король комбо","⚡ 콤보 왕","⚡ Rey Combo","⚡ Kombo Kralı"],
    ["👑 Sultan Koin","👑 Coin Tycoon","👑 Münz-Sultan","👑 コイン王","👑 金币大亨","👑 Sultan Syiling","👑 Магнат монет","👑 코인 부자","👑 Magnate","👑 Altın Sultanı"],
    ["⚔️ Penakluk Grid","⚔️ Grid Warlord","⚔️ Feld-Eroberer","⚔️ グリッド覇者","⚔️ 棋盘征服者","⚔️ Penakluk Grid","⚔️ Покоритель","⚔️ 그리드 정복자","⚔️ Conquistador","⚔️ Izgara Fatihi"],
    ["🔥 Penguasa Bara","🔥 Ember Lord","🔥 Glut-Meister","🔥 業火の主","🔥 烈焰之主","🔥 Penguasa Bara","🔥 Владыка огня","🔥 불꽃 군주","🔥 Señor Brasa","🔥 Kor Efendisi"],
    ["🐉 Naga Puzzle","🐉 Puzzle Dragon","🐉 Puzzle-Drache","🐉 パズル竜","🐉 拼图神龙","🐉 Naga Teka-Teki","🐉 Дракон","🐉 퍼즐 드래곤","🐉 Dragón Puzzle","🐉 Bulmaca Ejderi"],
    ["💀 Legenda Abadi","💀 Immortal Legend","💀 Ewige Legende","💀 不滅の伝説","💀 不朽传奇","💀 Legenda Abadi","💀 Легенда","💀 불멸의 전설","💀 Leyenda Eterna","💀 Ölümsüz Efsane"],
    ["🌌 Dewa Kosmos","🌌 Cosmic God","🌌 Kosmos-Gott","🌌 宇宙神","🌌 宇宙之神","🌌 Dewa Kosmos","🌌 Бог космоса","🌌 우주 신","🌌 Dios Cósmico","🌌 Kozmos Tanrısı"],
    ["👆 Seret balok ke papan 8×8","👆 Drag blocks to the 8×8 board","👆 Blöcke aufs 8×8-Feld ziehen","👆 8×8盤面にドラッグ","👆 拖动方块到8×8棋盘","👆 Seret blok ke papan 8×8","👆 Перетащите блок на поле 8×8","👆 8×8 보드로 드래그하세요","👆 Arrastra bloques al tablero 8×8","👆 Blokları 8×8 tahtaya sürükle"],
    ["📤 Salin Kode Simpanan","📤 Copy Save Code","📤 Speicher-Code kopieren","📤 セーブコードをコピー","📤 复制存档码","📤 Salin Kod Simpanan","📤 Копировать код","📤 저장 코드 복사","📤 Copiar código","📤 Kayıt Kodunu Kopyala"],
    ["📥 Muat Kode Simpanan","📥 Load Save Code","📥 Speicher-Code laden","📥 セーブコードを読込","📥 导入存档码","📥 Muat Kod Simpanan","📥 Загрузить код","📥 저장 코드 불러오기","📥 Cargar código","📥 Kayıt Kodunu Yükle"],
    ["Dipakai","Used","Aktiv","使用中","使用中","Dipakai","Активно","사용 중","En uso","Seçili"],
    ["Pakai","Use","Wählen","使う","使用","Pakai","Выбрать","사용","Usar","Kullan"]
  ];
  const COIN = ["Koin","Coins","Münzen","コイン","金币","Syiling","Монет","코인","Monedas","Altın"];
  const rev = new Map();
  PHRASES.forEach((row) => row.forEach((txt) => rev.set(txt, row)));

  const translateNode = (el) => {
    const code = localStorage.getItem(KEY) || "id";
    const idx = Math.max(0, LANGS.indexOf(code));
    const raw = (el.textContent || "").trim();
    if (!raw) return;
    if (rev.has(raw)) {
      const next = rev.get(raw)[idx];
      if (el.textContent !== next) el.textContent = next;
      return;
    }
    if (el.tagName === "BUTTON") {
      const m = raw.match(/^(\d+)\s+(Koin|Coins|Münzen|コイン|金币|Syiling|Монет|코인|Monedas|Altın)$/i);
      if (m) {
        const next = `${m[1]} ${COIN[idx]}`;
        if (el.textContent !== next) el.textContent = next;
      }
    }
  };

  const run = () => {
    const sel = "#sList strong,#styleShelf .pill,#fxAudioShelf .pill,#wallShelf .pill,#titleShelf .pill,#styleShelf strong,#fxAudioShelf strong,#wallShelf strong,#titleShelf strong,#homeTitleBadge,#styleShelf button,#fxAudioShelf button,#wallShelf button,#titleShelf button,.stab,#livePvName,.pv-hint,#tutHint,#mSetBox button";
    document.querySelectorAll(sel).forEach(translateNode);
  };
  document.addEventListener("change", (e) => { if (e.target.id === "langSelect") setTimeout(run, 10); });
setInterval(run, 450);
run();
})();
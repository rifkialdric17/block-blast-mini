(() => {
  const AD_IDS = {
    banner: "ca-app-pub-3940256099942544/6300978111",
    interstitial: "ca-app-pub-3940256099942544/1033173712",
    rewarded: "ca-app-pub-3940256099942544/5224354917"
  };
  const USE_TEST_ADS = true;
  const nativeAdMob = window.Capacitor?.isNativePlatform?.() ? window.Capacitor?.Plugins?.AdMob : null;
  const CREATIVES = [
    { icon: "🧩", app: "Block Master 3D", desc: "Puzzle santai tanpa batas waktu", rate: "4.8 ★", cta: "PASANG", bg: "linear-gradient(160deg,#1d4ed8,#0f172a)" },
    { icon: "🚀", app: "Orbit Dash", desc: "Refleks cepat di luar angkasa", rate: "4.7 ★", cta: "MAIN", bg: "linear-gradient(160deg,#6d28d9,#0f172a)" },
    { icon: "💎", app: "Gem Merge", desc: "Gabungkan permata & raih skor tinggi", rate: "4.9 ★", cta: "UNDUH", bg: "linear-gradient(160deg,#0f766e,#0f172a)" }
  ];
  const META_KEY = "block_blast_mini_meta_v1", AD_STATE_KEY = "block_blast_mini_ads_v1";
  const q = (id) => document.getElementById(id);
  const loadAdState = () => { try { return JSON.parse(localStorage.getItem(AD_STATE_KEY) || "null") || { goCount: 0 }; } catch (e) { return { goCount: 0 }; } };
  let adSt = loadAdState(), revivedThisRun = false, cIdx = 0, nativeReady = false;
  const saveAdState = () => { try { localStorage.setItem(AD_STATE_KEY, JSON.stringify(adSt)); } catch (e) {} };
  const addCoins = (amt) => {
    try {
      const m = JSON.parse(localStorage.getItem(META_KEY) || "null") || { coins: 30, owned: ["klasik"], skin: "klasik", vib: true, lastScore: 0 };
      m.coins = (Number(m.coins) || 0) + amt;
      localStorage.setItem(META_KEY, JSON.stringify(m));
      ["mCoin", "sCoin"].forEach((id) => { if (q(id)) q(id).textContent = `Koin: ${m.coins}`; });
      if (q("gCoin")) q("gCoin").textContent = `🪙 ${m.coins}`;
    } catch (e) {}
  };
  const css = document.createElement("style");
  css.textContent = `.app{padding-bottom:64px!important}.ov{padding-bottom:66px!important}.ad-banner{position:fixed;left:0;right:0;bottom:0;height:52px;z-index:150;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 10px;background:#f8fafc;color:#0f172a;border-top:1px solid #cbd5e1;font-family:system-ui,sans-serif}.ad-b-left{display:flex;align-items:center;gap:8px;min-width:0}.ad-ico{width:34px;height:34px;border-radius:8px;background:#e2e8f0;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}.ad-meta{min-width:0;line-height:1.15}.ad-t{font-size:12px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ad-s{font-size:10px;color:#475569;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ad-tag{background:#facc15;color:#0f172a;padding:1px 4px;border-radius:3px;font-size:8px;font-weight:900;margin-right:4px}.ad-cta{background:#16a34a;color:#fff;border:none;border-radius:8px;padding:7px 11px;font-size:10px;font-weight:900;flex-shrink:0}.ad-fs{position:fixed;inset:0;z-index:220;display:flex;flex-direction:column;justify-content:space-between;padding:14px 18px 26px;color:#f8fafc}.ad-fs.hide{display:none}.ad-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.ad-bar{position:fixed;left:0;top:0;height:4px;background:#facc15;width:0%;transition:width 1s linear}.ad-x{min-width:34px;height:34px;border-radius:99px;border:1px solid rgba(255,255,255,.35);background:rgba(15,23,42,.65);color:#fff;font-size:13px;font-weight:800;padding:0 10px}.ad-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;margin:auto 0}.ad-big-ico{width:84px;height:84px;border-radius:22px;background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;font-size:44px;box-shadow:0 14px 30px rgba(0,0,0,.35)}.ad-big-cta{width:100%;max-width:290px;margin:0 auto;border:none;border-radius:14px;padding:14px;background:#22c55e;color:#052e16;font-size:16px;font-weight:900}`;
  document.head.appendChild(css);
  const bannerSlot = document.createElement("div");
  bannerSlot.id = "adBannerSlot"; bannerSlot.className = "ad-banner";
  const drawBanner = () => {
    const cr = CREATIVES[cIdx % CREATIVES.length];
    bannerSlot.innerHTML = `<div class="ad-b-left"><div class="ad-ico">${cr.icon}</div><div class="ad-meta"><div class="ad-t"><span class="ad-tag">Test Ad</span>${cr.app}</div><div class="ad-s">${cr.rate} • ${cr.desc}</div></div></div><button class="ad-cta" type="button">${cr.cta}</button>`;
  };
  bannerSlot.onclick = () => { cIdx = (cIdx + 1) % CREATIVES.length; drawBanner(); if (typeof showBanner === "function") showBanner("SIMULASI KLIK BANNER"); };
  if (!nativeAdMob) { drawBanner(); document.body.appendChild(bannerSlot); }
  const initNative = async () => {
    if (!nativeAdMob) return;
    try {
      let info = await nativeAdMob.requestConsentInfo();
      if (info.isConsentFormAvailable && info.status === "REQUIRED") info = await nativeAdMob.showConsentForm();
      if (!info.canRequestAds) return;
      await nativeAdMob.initialize({ initializeForTesting: USE_TEST_ADS });
      nativeReady = true;
      await nativeAdMob.showBanner({ adId: AD_IDS.banner, adSize: "BANNER", position: "BOTTOM_CENTER", margin: 0, isTesting: USE_TEST_ADS });
    } catch (e) {}
  };
  initNative();
  const adBox = document.createElement("div");
  adBox.id = "adSimBox"; adBox.className = "ad-fs hide";
  adBox.innerHTML = `<div id="adBar" class="ad-bar"></div><div class="ad-top"><div><span class="ad-tag">Test Ad</span><span id="adKind" style="font-size:11px;font-weight:700;opacity:.85"></span></div><button id="adClose" class="ad-x" type="button" disabled>3</button></div><div class="ad-mid"><div id="adIco" class="ad-big-ico">🧩</div><h2 id="adApp">Block Master 3D</h2><div id="adDesc" style="font-size:14px;opacity:.9;max-width:260px"></div><div id="adRewardNote" style="font-size:12px;color:#fde047;font-weight:700"></div><div id="adUnit" style="font-size:9px;opacity:.6;font-family:monospace"></div></div><button id="adBigCta" class="ad-big-cta" type="button">PASANG</button>`;
  document.body.appendChild(adBox);
  const showSimAd = (kind, unitId, rewardNote, seconds, onDone) => {
    const cr = CREATIVES[cIdx++ % CREATIVES.length];
    isBusy = true; adBox.style.background = cr.bg;
    q("adKind").textContent = kind; q("adIco").textContent = cr.icon;
    q("adApp").textContent = `${cr.app} (${cr.rate})`; q("adDesc").textContent = cr.desc;
    q("adRewardNote").textContent = rewardNote; q("adUnit").textContent = unitId; q("adBigCta").textContent = cr.cta;
    const xBtn = q("adClose"), bar = q("adBar");
    xBtn.disabled = true; xBtn.textContent = String(seconds);
    bar.style.transition = "none"; bar.style.width = "0%";
    adBox.classList.remove("hide");
    requestAnimationFrame(() => { bar.style.transition = `width ${seconds}s linear`; bar.style.width = "100%"; });
    let left = seconds;
    const iv = setInterval(() => { left -= 1; if (left > 0) xBtn.textContent = String(left); else { clearInterval(iv); xBtn.disabled = false; xBtn.textContent = "✕"; } }, 1000);
    q("adBigCta").onclick = () => { if (typeof showBanner === "function") showBanner("SIMULASI KLIK IKLAN TES"); };
    xBtn.onclick = () => { if (xBtn.disabled) return; clearInterval(iv); adBox.classList.add("hide"); isBusy = false; if (typeof onDone === "function") onDone(); };
  };
  const playAd = async (kind, unitId, rewardNote, seconds, onDone) => {
    if (nativeReady && nativeAdMob) {
      isBusy = true;
      try {
        if (kind === "Rewarded") {
          await nativeAdMob.prepareRewardVideoAd({ adId: unitId, isTesting: USE_TEST_ADS });
          const reward = await nativeAdMob.showRewardVideoAd();
          isBusy = false;
          if (reward && typeof onDone === "function") onDone();
        } else {
          await nativeAdMob.prepareInterstitial({ adId: unitId, isTesting: USE_TEST_ADS });
          await nativeAdMob.showInterstitial();
          isBusy = false;
          if (typeof onDone === "function") onDone();
        }
      } catch (e) {
        isBusy = false;
        if (typeof showBanner === "function") showBanner("IKLAN BELUM SIAP");
      }
      return;
    }
    showSimAd(kind, unitId, rewardNote, seconds, onDone);
  };
  const shopCard = document.querySelector("#mShopBox .card"), sList = q("sList");
  if (shopCard && sList) {
    const freeBtn = document.createElement("button");
    freeBtn.id = "adFreeCoin"; freeBtn.className = "btn main"; freeBtn.type = "button";
    freeBtn.textContent = "🎬 Tonton Iklan: +30 Koin";
    freeBtn.onclick = () => playAd("Rewarded", AD_IDS.rewarded, "Tutup setelah selesai untuk +30 Koin", 3, () => {
      addCoins(30);
      if (typeof showBanner === "function") showBanner("+30 KOIN DARI IKLAN!");
      if (typeof playTone === "function") playTone(700, 0.16, "triangle", 0.15);
    });
    shopCard.insertBefore(freeBtn, sList);
  }
  const goCard = document.querySelector("#gameOver .modal-card"), playAgainBtn = q("playAgainBtn");
  const reviveBtn = document.createElement("button");
  reviveBtn.id = "adReviveBtn"; reviveBtn.className = "btn main"; reviveBtn.type = "button";
  reviveBtn.textContent = "🎬 Tonton Iklan: Lanjut Main";
  reviveBtn.onclick = () => playAd("Rewarded", AD_IDS.rewarded, "Hadiah: bersihkan area tengah & lanjut", 3, () => {
    revivedThisRun = true;
    for (let r = 2; r <= 5; r++) for (let c = 2; c <= 5; c++) if (grid[r]) grid[r][c] = null;
    q("gameOver").classList.add("hidden"); renderBoard();
    if (typeof refillTray === "function") refillTray();
    if (typeof saveState === "function") saveState();
    if (typeof showBanner === "function") showBanner("REVIVE BERHASIL!");
  });
  if (goCard) goCard.insertBefore(reviveBtn, playAgainBtn || null);
  const goEl = q("gameOver");
  if (goEl) {
    new MutationObserver(() => {
      if (goEl.classList.contains("hidden")) return;
      reviveBtn.style.display = revivedThisRun ? "none" : "block";
      adSt.goCount += 1; saveAdState();
if (adSt.goCount % 2 === 0) playAd("Interstitial", AD_IDS.interstitial, "Iklan jeda antar sesi", 2);
}).observe(goEl, { attributes: true, attributeFilter: ["class"] });
}
const origStart = window.startGame;
if (typeof origStart === "function") window.startGame = () => { revivedThisRun = false; origStart(); };
})();
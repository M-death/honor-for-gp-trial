/*⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ ---------- 体験版 (trial) ----------
   The trial is the main game's files plus this one. d198 (まえ): the public trial has two modes only — タイムアタック and
   6艇レース — and a short settings screen. To update the trial, copy the main game's js/ and index.html over and keep this
   file and its <script> line (and the 体験版 title). */
const TRIAL = { ver: 't333', base: 'd567' };
// t226 (まえ 2026-12-01: 更新のたびに告知ポストを先に出して、そのリンクを載せて公開。意見はそのポストへのリプで): the title's X button.
// One fixed address per version (x.com / twitter.com only); empty = no button. Opens outside the game (new tab, noopener).
// d421: venues still in development (core.js VENUE_DEV, e.g. 大村) never show in the trial
// t231 GP仕様 (まえ 2026-12-15): 王村 opens — GPモード・GPシリーズ・6艇レース, 期間限定 (taken out by hand in a later update, with a
// notice on the title 3 days before: TRIAL_GP_END). Never for タイムアタック (its records would stay after the period).
const TRIAL_GP = false, TRIAL_GP_END = '';   // TRIAL_GP_END: e.g. '12月25日' → the title shows the closing notice
if (typeof VENUE_DEV !== 'undefined') {
  if (TRIAL_GP) {
    VENUE_DEV.length = 0;   // venueAllowed('omura') → true
    for (const sel of document.querySelectorAll('select.venue-sel')) { let n = sel.querySelector('option[value="omura"]');
      if (!n) { n = document.createElement('option'); n.value = 'omura'; sel.appendChild(n); } n.textContent = VENUES_GEO.omura.name + '（期間限定）'; }
    { const pv = $('pmChampPv'); if (pv) { pv.hidden = true; pv.style.display = 'none'; } }   // the ceremony preview stays a dev tool
    if ($('pmGP')) $('pmGP').hidden = false;
    { const o = $('setsuGrade') && $('setsuGrade').querySelector('option[value="gps"]'); if (o) o.hidden = o.disabled = false; }
    if (typeof beginTA === 'function') { const ta0 = beginTA; beginTA = function () {
      if (VENUE.id === 'omura') { setVenue('standard'); toast('タイムアタック', `${VENUES_GEO.omura.name}はタイムアタックの対象外です。練習コースで走ります`, 'info'); }
      return ta0.apply(this, arguments); }; }
  } else { for (const sel of document.querySelectorAll('select.venue-sel')) for (const o of [...sel.options]) if (VENUE_DEV.includes(o.value)) o.remove();
    if (VENUE_DEV.includes(VENUE.id)) setVenue('standard'); }
}
// t237 (まえ 2026-12-25: 体験版の女子賞金王バージョン): なにわの女子賞金王決定戦（QC通りのトライアル）、タイトルに QUEEN ボタン
const TRIAL_QC = true, TRIAL_QC_SOON = '12月29日';   // t237 (まえ 2026-12-25 19:40): まずは GP を外してタイトルを元に戻し、女王決定戦は「12月28日から開催」の告知だけ（本物のトライアル初日に合わせて開ける）
const TRIAL_TITLE_QG = true;   // t326 (まえ 2026-12-29 18:16): 5人の絵（title/bg_qg.webp 横・bg_qg_p.webp 縦）。上の黒がロゴ、真ん中の黒い水面がメニューの場所。false で前の絵（_old/title_t325 から title/ に戻す）
const TRIAL_TITLE_GP = false;   // t230 の夜のGP1枚絵 → false で t229 までの透過キャラ絵（title/chars.webp）
{ const e = $('pmQcPv'); if (e) { e.hidden = true; e.style.display = 'none'; } }   // d542: QGエンディング試写 is a dev tool
if (!TRIAL_GP) for (const id of ['pmGP', 'pmRealGP', 'pmChampPv']) { const e = $(id); if (e) { e.hidden = true; e.style.display = 'none'; } }   // t237: GP編は終了
if (!TRIAL_GP) { const o = $('setsuGrade') && $('setsuGrade').querySelector('option[value="gps"]'); if (o) { o.hidden = o.disabled = true; if ($('setsuGrade').value === 'gps') $('setsuGrade').value = 'ippan'; } }
if (!TRIAL_QC && $('pmQC')) { $('pmQC').hidden = true; $('pmQC').style.display = 'none'; }
const TRIAL_X = 'https://x.com/HalfLife_mae/status/2137864362484445520';
// d384 (まえ: 体験版はその時の本編に合わせて版ごとに塗装を固定、選択なし): なにわ = キャラ模様（体験版の期間だけ。なにわの既定ではない）
if (typeof LIVERY !== 'undefined') LIVERY.fix = { suminoe: 'naniwa_cat', standard: 'practice', omura: 'practice' };   // t231: 王村の6艇レースは練習場の塗装（金・銀は GP・シリーズの出走表から）
{ const r = document.getElementById('liveryRow'); if (r) r.remove(); }
if ($('verTag')) $('verTag').textContent = `${TRIAL.ver}（${GAME_VER}）`;
const trialHide = el => { if (!el) return; el.hidden = true; el.style.display = 'none'; };
// modes and tools that aren't in the trial
for (const id of ['labLaunch', 'labLaunchStart', 'goDemo', 'entryBtn', 'sgBtn', 'logBtn', 'slitBtn', 'vlHold', 'devBtn',
                  'pm6', 'pmRace', 'pmTALog', 'rankReset', 'pmTenji', 'pmClock', 'pmReplay', 'taLog', 'taSlit',
                  'pmPracticeBtn', 'pmPractice', 'pmDev', 'setTab_dev']) trialHide($(id));
// menu (d227: the menu is the first screen): タイムアタック / 6艇レース / 節間 (t222, まえ 2026-12-01: 節間モードを公開しよう、簡易的だが緊張感のあるレースができる)
// settings: what a player needs; the rest of the controls under 詳しい操作設定, the developer ones gone
{
  const lab = id => $(id) && $(id).closest('label');
  for (const id of ['demoCpuMode', 'tiltSel', 'fpsOn', 'wxMode', 'vlogOn', 'simSpeed']) {
    const l = lab(id); trialHide(l);
    const nx = l && l.nextElementSibling; if (nx && nx.tagName === 'P') trialHide(nx);
  }
  { const nx = lab('sens') && lab('sens').nextElementSibling; if (nx && nx.tagName === 'P') trialHide(nx); }
  const det = document.createElement('details'), sum = document.createElement('summary');
  sum.textContent = '詳しい操作設定'; sum.style.cursor = 'pointer'; det.appendChild(sum);
  const box = document.createElement('div'); box.className = 'set'; box.style.marginTop = '6px'; det.appendChild(box);
  det.dataset.tab = 'op'; $('zero').after(det);
  for (const el of [$('wheelSettings'), lab('invR'), lab('invP')]) if (el) box.appendChild(el);
}
// t164 (まえ 2026-11-19: 体験版は極力説明文を減らそう、設定も開発関係は消す): the help lines go, the labels stay
{
  const lab = id => $(id) && $(id).closest('label');
  for (const id of ['pmKeys', 'controlHelp', 'perfRow', 'gfx3dNow', 'rankNote', 'taNote']) trialHide($(id));
  for (const sm of document.querySelectorAll('#pmenu .menu-main .btn small')) trialHide(sm);
  for (const p of document.querySelectorAll('#settings p')) trialHide(p);   // every explanation under a setting
  for (const id of ['dpr2d', 'perfOn', 'perf1M']) trialHide(lab(id));
  const sa = lab('stAssistOn'); if (sa) for (const n of sa.childNodes) if (n.nodeType === 3 && /スタートアシスト/.test(n.textContent)) n.textContent = ' スタートアシスト';
  for (const p of document.querySelectorAll('p')) if (p.textContent.trim() === '相手（選ばない枠はおまかせ）') p.textContent = '相手';
}
// t143 (まえ: 6艇レース中の「練習をやめる」は消す、体験版はタイムアタックと6艇レースだけ): the top bar's 6艇デモ button
// (練習をやめる → 大時計前からの練習) is never shown in the trial
{ const _r = refreshFleetUi; refreshFleetUi = () => { _r(); trialHide($('demoBtn')); }; trialHide($('demoBtn')); }
// t173 (まえ: 本編の開発メニューで荒天を選ぶと体験版も荒れたまま？): the main game and the trial share the site's storage
// (same GitHub Pages origin), so a setting saved in the main game's 開発 tab would carry over with no way to change it here.
// The trial always runs those at their defaults — nothing is written, the main game keeps its own choice.
try { wxMode = 'auto'; if ($('wxMode')) $('wxMode').value = 'auto'; } catch (e) {}
try { FPS.on = true; fpsShow(); } catch (e) {}   // t174 (まえ: 公開版はテストも兼ねてるからfps表示): fps always shown
try { PERF.on = false; PERF.only1M = false; } catch (e) {}
try { if (DPR2D !== 2) { DPR2D = 2; resize(); } } catch (e) {}
try { vlOn = true; } catch (e) {}
// 設定 opens on 操作 (the 開発 tab is gone)
if (MENU.showTab && $('settings').querySelector('.set').dataset.cur === 'dev') MENU.showTab('op');
// t129 (まえ 2026-11-16: スマホにダウンロード型): the trial installs as an app (manifest.webmanifest + sw.js, made by
// game/tools/build_trial.py). The first start saves every file on the device; later starts need no network. Only where
// it is served over https (GitHub Pages) or localhost; elsewhere (an embedded page) nothing happens.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && window.top === window) {
  addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
}

/* t230 (まえ 2026-12-15): title art = one full picture「夜のグランプリ、三人の視線」(title/bg_gp.webp, covers the screen; helmet lettering removed). */
/* t135 (まえ 2026-11-16: 体験版にタイトル画面 — ゲーム開始・設定・インストール). t136: まえ's art — title/chars.webp (夏水・
   遠くに瑞月・羽美, one transparent picture) and title/logo.webp (transparent logo); the buttons sit over 瑞月, as in まえ's
   mock-up. The first tap here also lets the browser start the sound and full screen. Without the pictures (not yet loaded,
   offline before the first save) the text logo shows instead. */
(() => {
  const css = document.createElement('style');
  css.textContent = `
#titleScr{position:fixed;inset:0;z-index:40;overflow:hidden;background:radial-gradient(ellipse 60% 70% at 50% 42%,#4a4a9a 0%,#2a2c66 38%,#14183e 70%,#0b0e26 100%);color:#fff;font-family:inherit;user-select:none;-webkit-user-select:none}
#titleScr .glow{position:absolute;left:0;right:0;bottom:0;height:35%;background:linear-gradient(180deg,transparent,rgba(120,90,200,.28))}
#titleScr .chars{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;object-position:50% 40%;pointer-events:none;animation:tRise 1.1s ease-out both}
@keyframes tRise{from{opacity:0;transform:scale(1.03)}to{opacity:1;transform:scale(1)}}
#titleScr .logoImg{position:absolute;left:50%;top:calc(1.5vh + var(--st,0px));height:27vh;max-width:70vw;object-fit:contain;transform:translateX(-50%);pointer-events:none;filter:drop-shadow(0 4px 18px rgba(40,120,255,.35));animation:tLogo .9s .25s ease-out both}
@keyframes tLogo{from{opacity:0;transform:translateX(-50%) scale(.92)}to{opacity:1;transform:translateX(-50%) scale(1)}}
#titleScr .logo{position:absolute;top:calc(6vh + var(--st,0px));left:0;right:0;text-align:center;text-shadow:0 2px 12px rgba(0,0,0,.55)}
#titleScr .logo h1{margin:0;font-size:clamp(30px,8vh,64px);letter-spacing:.04em;font-weight:800}
#titleScr .logo .sub{display:block;font-size:clamp(14px,3.4vh,24px);letter-spacing:.3em;margin-top:2px}
#titleScr .tag{position:absolute;right:calc(12px + var(--sr,0px));top:calc(10px + var(--st,0px));padding:2px 12px;border:1px solid rgba(255,255,255,.6);border-radius:999px;font-size:12px;background:rgba(10,12,40,.5);letter-spacing:.1em}
#titleScr.noart .tag{display:none}
#titleScr .wip{position:absolute;left:calc(12px + var(--sl,0px));top:calc(10px + var(--st,0px));max-width:min(300px,24vw);padding:6px 10px;border-radius:8px;background:rgba(10,12,40,.72);border:1px solid rgba(255,194,26,.7);font-size:12px;line-height:1.5;color:#fff}
#titleScr .wip b{color:#ffc21a}
#titleScr .menu{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(5vh + var(--sb,0px));display:flex;flex-direction:column;gap:1.6vh;width:min(330px,32vw)}
#titleScr .menu button{font:inherit;font-size:clamp(15px,4.2vh,22px);font-weight:700;padding:1.6vh 14px;border-radius:12px;border:2px solid rgba(255,255,255,.85);background:#0b1430;color:#fff;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)}
#titleScr .menu button.xl{font-size:clamp(12px,3vh,16px);padding:1vh 10px;border-width:1px;background:rgba(11,20,48,.85)}
#titleScr .menu button.go{background:#ffc21a;color:#111;border-color:#fff3c4}
#titleScr .menu button.gp{background:linear-gradient(180deg,#fff1b0,#e2a91c 55%,#b67a08);color:#2a1700;border-color:#fff3c4;letter-spacing:.08em;font-family:inherit;display:flex;align-items:baseline;justify-content:center;gap:.6em;box-shadow:0 0 18px rgba(255,200,60,.45),0 4px 14px rgba(0,0,0,.35)}
#titleScr .menu button.gp small{font-size:.62em;letter-spacing:.05em;padding:1px 6px;border-radius:4px;background:#2a1700;color:#ffd34d}
#titleScr .menu button.qc{background:linear-gradient(180deg,#ffe3ef,#d9568f 55%,#8e2457);color:#fff;border-color:#ffe6f0;letter-spacing:.08em;font-family:inherit;display:flex;align-items:center;justify-content:center;gap:.45em;padding-left:.4em;padding-right:.4em;box-shadow:0 0 18px rgba(255,140,190,.45),0 4px 14px rgba(0,0,0,.35);text-shadow:0 1px 3px rgba(60,0,30,.6)}
#titleScr .menu button.qc small{font-size:.5em;letter-spacing:0;white-space:nowrap;padding:1px 6px;border-radius:4px;background:#4a0f2c;color:#ffc6dc;text-shadow:none}
#titleScr .gpEnd{margin-top:-.8vh;text-align:center;font-size:12px;font-weight:700;color:#ffd34d;text-shadow:0 1px 4px #000}
#titleScr .menu button:focus-visible{outline:3px solid #fff;outline-offset:2px}
#titleScr .help{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(5vh + var(--sb,0px));width:min(440px,86vw);background:rgba(8,12,36,.95);border:1px solid rgba(255,255,255,.45);border-radius:12px;padding:14px 16px;font-size:14px;line-height:1.6}
#titleScr .help button{margin-top:8px}
#titleScr .ver{position:absolute;right:calc(10px + var(--sr,0px));bottom:calc(6px + var(--sb,0px));font-size:11px;opacity:.7}
@media (max-width:760px) and (orientation:landscape){#titleScr .menu{width:min(280px,38vw)}}
@media (orientation:portrait){#titleScr .wip{top:auto;left:50%;transform:translateX(-50%);bottom:calc(22px + var(--sb,0px));max-width:none;width:min(330px,86vw);text-align:center;font-size:11px}#titleScr .chars{top:20vh;height:80vh;object-position:81% 0;-webkit-mask-image:linear-gradient(#0000,#000 8vh);mask-image:linear-gradient(#0000,#000 8vh)}#titleScr .logoImg{height:auto;width:94vw;max-width:94vw;top:calc(4vh + var(--st,0px))}#titleScr .menu{width:min(330px,72vw);bottom:calc(4vh + 60px + var(--sb,0px))}#titleScr .menu button{font-size:18px;padding:12px 14px}}
@media (prefers-reduced-motion:reduce){#titleScr .chars,#titleScr .logoImg{animation:none}}
#titleScr .qcSoon{text-align:center;font-size:clamp(12px,2.8vh,15px);font-weight:700;color:#fff;padding:.9vh 10px;border-radius:10px;background:linear-gradient(180deg,rgba(217,86,143,.92),rgba(142,36,87,.92));border:1px solid #ffe6f0;box-shadow:0 0 14px rgba(255,140,190,.4);letter-spacing:.04em;line-height:1.45}
#titleScr .qcSoon b{font-size:1.2em;letter-spacing:.1em}`
 + (TRIAL_TITLE_GP ? '' : `
#titleScr .chars{inset:auto;left:50%;bottom:0;width:auto;height:84vh;object-fit:fill;transform:translateX(-50%);animation:tRiseOld 1.1s ease-out both;-webkit-mask-image:none;mask-image:none}
@keyframes tRiseOld{from{opacity:0;transform:translate(-50%,3vh)}to{opacity:1;transform:translate(-50%,0)}}
@media (orientation:portrait){#titleScr .chars{top:auto;height:auto;width:128vw;bottom:calc(4vh + 190px + var(--sb,0px))}#titleScr .glow{height:45%}}
@media (prefers-reduced-motion:reduce){#titleScr .chars{animation:none}}`) + (!TRIAL_TITLE_QG ? '' : `
#titleScr{background:#000;--iw:min(100vw,177.68vh)}#titleScr .glow{display:none}
#titleScr .chars{inset:auto;left:50%;bottom:0;top:auto;width:var(--iw);height:auto;max-width:none;object-fit:fill;transform:translateX(-50%);animation:tFade 1.4s ease-out both;-webkit-mask-image:none;mask-image:none}
@keyframes tFade{from{opacity:0}to{opacity:1}}
#titleScr .logoImg{height:calc(var(--iw)*.122);max-width:none;top:calc((100vh - var(--iw)*.5628)*.6 + .7vh)}
#titleScr .menu{display:grid;grid-template-columns:1fr 1fr;gap:min(1.3vh,10px);width:max(calc(var(--iw)*.25),204px);bottom:calc(2.6vh + var(--sb,0px))}
#titleScr .menu>*{grid-column:1/-1;margin:0}#titleScr .menu #tSet,#titleScr .menu #tGal{grid-column:auto;padding-left:4px;padding-right:4px;white-space:nowrap;font-size:clamp(13px,2.9vh,18px)}#titleScr .menu button{padding-top:1.1vh;padding-bottom:1.1vh;background-color:rgba(6,10,24,.82)}#titleScr .menu button.go{background:#ffc21a;padding-top:1.4vh;padding-bottom:1.4vh}#titleScr .menu button.xl{padding-top:.7vh;padding-bottom:.7vh}
#titleScr .menu .qcSoon{padding:.7vh 4px;line-height:1.35;font-size:clamp(10.5px,2.5vh,15px);letter-spacing:0}#titleScr .wip{background:rgba(0,0,0,.6);border-color:rgba(255,194,26,.45)}
@media (orientation:landscape) and (min-aspect-ratio:1782/1000){#titleScr .chars{-webkit-mask-image:linear-gradient(90deg,#0000,#000 9%,#000 91%,#0000);mask-image:linear-gradient(90deg,#0000,#000 9%,#000 91%,#0000)}}
@media (orientation:portrait){#titleScr{--iw:min(100vw,56.28vh)}#titleScr .chars{height:auto;width:var(--iw);bottom:auto;top:calc((100vh - var(--iw)*1.7768)*.3);-webkit-mask-image:linear-gradient(#000 88%,#0000);mask-image:linear-gradient(#000 88%,#0000)}
  #titleScr .logoImg{height:auto;width:min(92vw,calc((100vh - var(--iw)*1.7768)*.5 + var(--iw)*.78));max-width:none;top:calc((100vh - var(--iw)*1.7768)*.12 + 2.4vh + var(--st,0px))}
  #titleScr .menu{width:min(86vw,calc(var(--iw)*.84));gap:9px;bottom:calc(72px + var(--sb,0px))}#titleScr .menu button{font-size:18px;padding:11px 8px}#titleScr .menu button.go{padding:12px 8px}#titleScr .menu button.xl{font-size:13px;padding:7px 8px}#titleScr .menu #tSet,#titleScr .menu #tGal{font-size:16px}#titleScr .wip{width:min(86vw,440px);bottom:calc(20px + var(--sb,0px))}}
@media (orientation:portrait) and (min-aspect-ratio:5630/10000){#titleScr .chars{-webkit-mask-image:linear-gradient(90deg,#0000,#000 8%,#000 92%,#0000);mask-image:linear-gradient(90deg,#0000,#000 8%,#000 92%,#0000)}}
@media (prefers-reduced-motion:reduce){#titleScr .chars{animation:none}}`);
  document.head.appendChild(css);
  const T = document.createElement('div'); T.id = 'titleScr'; T.setAttribute('role', 'dialog'); T.setAttribute('aria-label', 'タイトル');
  T.innerHTML = (TRIAL_TITLE_QG ? '<picture><source media="(orientation:portrait)" srcset="title/bg_qg_p.webp"><img class="chars" src="title/bg_qg.webp" alt="夏水・羽美・瑞月・クリス・勝子"></picture>' : TRIAL_TITLE_GP ? '<img class="chars" src="title/bg_gp.webp" alt="夜のグランプリ">' : '<div class="glow"></div><img class="chars" src="title/chars.webp" alt="夏水・瑞月・羽美">')
    + '<img class="logoImg" src="title/logo.webp" alt="Honor for GP"><div class="logo" hidden><h1>Honor for GP</h1><span class="sub">波の向こうに</span></div><span class="tag">体験版</span>'
    + '<div class="wip"><b>開発中の体験版です。</b>まだ未完成のため、内容は製品版と異なることがあります。</div>'
    + '<div class="menu">' + (!TRIAL_QC && TRIAL_QC_SOON ? `<div class="qcSoon"><b>クイーンズグランプリ</b><br>${TRIAL_QC_SOON}から期間限定で開催！</div>` : '') + (TRIAL_QC ? '<button class="qc" id="tQC"><small>期間限定</small>QUEEN<small>クイーンズグランプリ</small></button>' : '') + (TRIAL_GP ? `<button class="gp" id="tGP"><small>期間限定</small>GRAND PRIX</button>${TRIAL_GP_END ? `<div class="gpEnd">グランプリは${TRIAL_GP_END}で終了します</div>` : ''}` : '') + '<button class="go" id="tGo">ゲーム開始</button><button id="tSet">設定</button><button id="tInst">インストール</button><button id="tX" class="xl" hidden>最新情報・ご意見はこちら（X）</button></div>'
    + `<div class="help" id="tHelp" hidden></div><div class="ver">${TRIAL.ver}（${GAME_VER}）</div>`;
  document.body.appendChild(T);
  // the pictures missing → the text logo (and no characters)
  T.querySelector('.logoImg').addEventListener('error', e => { e.target.remove(); T.querySelector('.logo').hidden = false; T.classList.add('noart'); }, { once: true });
  T.querySelector('.chars').addEventListener('error', e => e.target.remove(), { once: true });
  const menu = T.querySelector('.menu'), help = $('tHelp');
  const close = () => { T.hidden = true; T.style.display = 'none'; };
  const open = () => { T.hidden = false; T.style.display = ''; help.hidden = true; menu.hidden = false; $('tGo').focus(); };
  { const xb = $('tX'), ok = /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+(\/status\/\d+)?\/?$/.test(TRIAL_X);
    xb.hidden = !ok; if (ok) xb.addEventListener('click', () => { const w = window.open(TRIAL_X, '_blank', 'noopener,noreferrer'); if (w) w.opener = null; }); }
  // t231: GRAND PRIX straight from the title (the menu's own button, so its first-tap path opens the entry with the name box focused)
  if ($('tQC')) $('tQC').addEventListener('click', () => { close(); try { if (!isPC() || screenMode === 'full') lockLandscape(); } catch (e) {}
    const go = () => {   // t284: まだ読み込み中なら待ち画面のあと、そのまま参加画面へ（その間に別のことを始めていたら何もしない）
      if (!T.hidden || $('pmenu').hidden || fleet) return;
      if (window.View3D && View3D.firstWait) setTimeout(go, 250); else $('pmQC').click(); };
    go(); });
  if ($('tGP')) $('tGP').addEventListener('click', () => { close(); try { if (!isPC() || screenMode === 'full') lockLandscape(); } catch (e) {} if (!(window.View3D && View3D.firstWait)) $('pmGP').click(); });   // t235: still loading → the menu's wait box first
  $('tGo').addEventListener('click', () => { close(); try { if (!isPC() || screenMode === 'full') lockLandscape(); } catch (e) {} });
  // t233 (まえ 2026-12-15: レース中にメニューに入ったら、タイトルに戻るも): under 走行に戻る, only while a run is open.
  // Ends the run the way picking another mode does (チュートリアル/足合わせ closed, the race dropped), then the title.
  { const pc = $('pmClose'), tb = document.createElement('button');
    tb.id = 'pmTitleBack'; tb.className = 'btn ghost menu-wide'; tb.textContent = 'タイトルに戻る'; tb.hidden = pc ? pc.hidden : true;
    if (pc) { pc.after(tb); new MutationObserver(() => { tb.hidden = pc.hidden; }).observe(pc, { attributes: true, attributeFilter: ['hidden'] }); }
    tb.addEventListener('click', () => {
      try { modeCleanup(); } catch (e) {}
      try { if (RPV.on) rpvClose(); } catch (e) {}
      try { if (fleet) quitFleet(); } catch (e) {}
      for (const o of document.querySelectorAll('.overlay')) if (o.id !== 'pmenu' && o.id !== 'rotate') o.hidden = true;
      running = false; paused = true; keys.clear(); try { hapticsStop(); } catch (e) {}
      $('pmenu').hidden = false; try { menuRefresh(); } catch (e) {} open();
    });
  }
  // 設定 from the title comes back to the title
  let fromTitle = false;
  $('tSet').addEventListener('click', () => { fromTitle = true; close(); $('pmSet').click(); });
  if ($('close')) $('close').addEventListener('click', () => { if (fromTitle) { fromTitle = false; open(); } });
  // インストール: Android Chrome etc. hand us the install prompt; iPhone/iPad and the rest get the steps
  // t140 (まえ: インストールしてもメニューが消えない): the manifest asks for display fullscreen, so the app runs in
  // display-mode fullscreen, not standalone. In the browser tab, an install this browser made is remembered
  // (appinstalled) and the button stays hidden until the browser offers the install again (= app removed).
  const IK = 'honorGP.trialInstalled';
  const lsGet = () => { try { return localStorage.getItem(IK) === '1'; } catch (e) { return false; } };
  const lsSet = v => { try { v ? localStorage.setItem(IK, '1') : localStorage.removeItem(IK); } catch (e) {} };
  const standalone = () => { try { return ['standalone', 'minimal-ui'].concat(document.fullscreenElement ? [] : ['fullscreen']).some(m => matchMedia('(display-mode: ' + m + ')').matches) || navigator.standalone === true; } catch (e) { return false; } };
  const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let deferred = null;
  const instBtn = $('tInst');
  const instShow = () => { instBtn.hidden = standalone() || (lsGet() && !deferred) || window.top !== window || !(location.protocol === 'https:' || location.hostname === 'localhost'); };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; lsSet(false); instShow(); });
  addEventListener('appinstalled', () => { deferred = null; lsSet(true); instShow(); });
  if (standalone()) lsSet(true);
  instShow();
  const say = html => { help.innerHTML = html + '<div><button class="btn" id="tHelpOk">OK</button></div>'; help.hidden = false; menu.hidden = true; $('tHelpOk').addEventListener('click', () => { help.hidden = true; menu.hidden = false; }); $('tHelpOk').focus(); };
  instBtn.addEventListener('click', async () => {
    if (deferred) { const d = deferred; deferred = null; try { d.prompt(); await d.userChoice; } catch (e) {} instShow(); return; }
    if (iOS) say('<b>iPhone・iPadでは</b><br>Safari の下の<b>共有ボタン</b>（四角から矢印）→<b>「ホーム画面に追加」</b>を押してください。ホーム画面のアイコンから始めると、アプリとして全画面で遊べます。');
    else say('<b>このブラウザでは</b><br>右上のメニュー（︙ や ≡）から<b>「アプリをインストール」</b>または<b>「ホーム画面に追加」</b>を選んでください。<br><small>一度インストールすると、次からは通信なしでも始められます。</small>');
  });
  // pad: A starts (the title's buttons take the focus; menu.js handles Enter/A on a focused button)
  setTimeout(() => { if (!T.hidden) $('tGo').focus(); }, 50);
  // BGM (t168): an installed app may start sound at once (the title music plays from the start); in a browser tab
  // the sound starts with the first tap (input.js resumes it)
  try { initAudio(); } catch (e) {}
})();

// t138 (まえ: インストールが終わらないと3Dにならない): the offline save no longer takes the 3D models at the first start (sw.js);
// once the 3D view is up — or after 60 s if it never is — the page asks the service worker to save the rest quietly.
if ('serviceWorker' in navigator && window.top === window) {
  const warmT0 = Date.now();
  const warm = () => {
    const sw = navigator.serviceWorker.controller;
    if (sw && ((window.View3D && window.View3D.ready) || Date.now() - warmT0 > 60000)) { sw.postMessage({ warm: true }); return; }
    setTimeout(warm, 3000);
  };
  addEventListener('load', () => setTimeout(warm, 3000));
}

/* t179 ご褒美ギャラリー (まえ 2026-11-22: タイムアタックで解除、解除したら画像をダウンロードして表示、一度解除したらギャラリーで
   あとから見れる、インストール時には画像は落とさない). One set of 7 pictures per course, each unlocked by a 3-lap time under its
   limit (まえ's 解除条件一覧.csv). The pictures (gallery/<set>/NN.webp + NN_t.webp, converted from まえ's PNGs) are not in the
   install list (sw.js); they are fetched when unlocked and kept in their own cache ('hfgp-gallery'), which trial updates keep.
   What is unlocked is kept in this browser (honorGP.gallery) and is not cleared with the タイムアタック records. */
const GAL = {
  key: 'honorGP.gallery',
  sets: [
    { venue: 'suminoe', name: 'なにわ競艇場', dir: 'naniwa', items: [['01', '羽美 夕景のピット', 108], ['02', '羽美 落水後', 107], ['03', '羽美 更衣室', 106],
      ['04', '羽美と夏水 浴場', 105], ['05', '羽美と夏水 廊下', 104], ['06', '羽美 瑞月のターンを想像', 103], ['07', '謎の黒髪レーサー', 102]] },
    { venue: 'standard', name: '練習場', dir: 'practice', items: [['01', '旅立ちの日', 115], ['02', '黎明の修練', 110], ['03', '初陣', 108],
      ['04', '初勝利', 106], ['05', '湯けむりの遭遇', 104], ['06', '12R 本日のお仕事', 103], ['07', '女王の夢', 102]] }]
};
/* t290 ヘルメットコーナー (まえ 2026-12-28 20:35: プレイ画面のでなく高画質版を): まえ's original 7 pictures per racer, open from the
   start. gallery/helmet/<id>_1..7.webp + <id>_t.webp, in turning order. They are kept in the gallery cache under their file name,
   so a changed picture needs a new file name. */
const GAL_HEL = { name: 'ヘルメット', items: [
  { id: 'umi', glow: '#2f5d45', who: '瀬戸内 羽美', title: '彩雲' }, { id: 'natsu', glow: '#2d5488', who: '宇城 夏水', title: '晴嵐' },
  { id: 'kai', glow: '#5a6473', who: '甲斐 クリス', title: '白銀の獣' }, { id: 'ueda', glow: '#5b4a22', who: '上田 勝子', title: '漆黒の鴉' },
  { id: 'mitsuki', glow: '#3a4a2a', who: '湖上 瑞月', title: '湖月' }],
  views: ['斜め前', '左', '斜め後ろ', '後ろ', '右', '正面', '上'] };
/* t317 漫画の棚 (まえ 2026-12-29 17:10: 見れた漫画を後からギャラリーで見返せる。解除前は「各キャラでの優勝」、最後の一つは「全員のエンディングを
   見た後に鬼が勝つ」と書く). What has been seen is kept by js/ending.js (honorGP.qcEndSeen); the pages are the ending's own (QC_ENDING.pages). */
const GAL_MAN = { name: 'エンディング漫画', items: [['natsu', '夏水編', '宇城 夏水で優勝'], ['umi', '羽美編', '瀬戸内 羽美で優勝'], ['kai', '甲斐編', '甲斐 クリスで優勝'],
  ['ueda', '上田編', '上田 勝子で優勝'], ['mitsuki', '？？？', '全員のエンディングを見た後に鬼が勝つ']] };
const galManPages = who => { const [n, v] = (typeof QC_ENDING !== 'undefined' && QC_ENDING.pages[who]) || [0, '']; return Array.from({ length: n }, (_, k) => `assets/champ_end_${who}_${v}_${k + 1}.webp`); };
const galManHas = who => typeof qcEndSeenList === 'function' && qcEndSeenList().includes(who) && galManPages(who).length > 0;
const galLoad = () => { try { return JSON.parse(localStorage.getItem(GAL.key) || '{}') || {}; } catch (e) { return {}; } };
const galSave = o => { try { localStorage.setItem(GAL.key, JSON.stringify(o)); } catch (e) {} };
const galHas = (set, no) => !!(galLoad()[set.venue] || {})[no];
const galSrc = (set, no, thumb) => `gallery/${set.dir}/${no}${thumb ? '_t' : ''}.webp`;
const galTime = s => { const m = Math.floor(s / 60), r = s - m * 60; return `${m}分${String(Math.round(r)).padStart(2, '0')}秒`; };
// fetch now (the service worker keeps it); also into the gallery cache from the page, where the page may use caches itself
async function galFetch(url) {
  try { if (window.caches && window.top === window) { const c = await caches.open('hfgp-gallery'); if (await c.match(url, { ignoreSearch: true })) return true; const r = await fetch(url); if (!r.ok) return false; await c.put(url, r); return true; } } catch (e) {}
  try { const r = await fetch(url, { cache: 'force-cache' }); return r.ok; } catch (e) { return false; }
}
(() => {
  const css = document.createElement('style');
  css.textContent = `
#galScr,#galView,#galNew{position:fixed;inset:0;z-index:60;color:#fff;font-family:inherit}
#galScr{background:#0b0e26;overflow:auto;padding:calc(10px + var(--st,0px)) calc(14px + var(--sr,0px)) calc(14px + var(--sb,0px)) calc(14px + var(--sl,0px))}
#galScr .gh{display:flex;align-items:center;gap:10px;margin-bottom:10px}
#galScr .gh h2{margin:0;font-size:20px;flex:1}
#galScr .tabs{display:flex;gap:8px;margin-bottom:12px}
#galScr .tabs button{font:inherit;padding:6px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.5);background:transparent;color:#fff;cursor:pointer}
#galScr .tabs button[aria-selected="true"]{background:#ffc21a;color:#111;border-color:#ffc21a;font-weight:700}
#galScr .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
#galScr .card{font:inherit;color:#fff;text-align:left;padding:0;border:1px solid rgba(255,255,255,.25);border-radius:10px;background:#141a44;overflow:hidden;cursor:pointer;display:flex;flex-direction:column}
#galScr .card .pic{aspect-ratio:3/4;display:flex;align-items:center;justify-content:center;background:#0f1436;overflow:hidden}
#galScr .card .pic img{width:100%;height:100%;object-fit:cover}
#galScr .card .pic .q{font-size:40px;opacity:.35}
#galScr .grid.hel{grid-template-columns:repeat(auto-fill,minmax(170px,1fr))}
#galScr .hel .card .pic{aspect-ratio:1}
#galScr .grid.man{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}
#galScr .man .card .pic{aspect-ratio:16/9}
#galScr .card .cap{padding:6px 8px;font-size:12px;line-height:1.4}
#galScr .card .cap b{display:block;font-size:13px}
#galScr .card[disabled]{cursor:default;opacity:.8}
#galScr .count{font-size:13px;opacity:.8;margin:-4px 0 10px}
#galView{background:#000;display:flex;align-items:center;justify-content:center}
#galView img{max-width:100vw;max-height:100vh;object-fit:contain}
#galView.man{padding-bottom:calc(58px + var(--sb,0px));box-sizing:border-box}
#galView.man img{max-height:calc(100vh - 58px - var(--sb,0px))}
#galView .bar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:8px;padding:8px calc(12px + var(--sr,0px)) calc(8px + var(--sb,0px)) calc(12px + var(--sl,0px));background:linear-gradient(transparent,rgba(0,0,0,.75))}
#galView .bar span{flex:1;font-size:14px;text-shadow:0 1px 4px #000}
#galView .bar button,#galScr .gh button,#galNew button{font:inherit;padding:6px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.7);background:rgba(10,14,40,.8);color:#fff;cursor:pointer}
#galView .msg{position:absolute;inset:auto 0 50% 0;text-align:center;font-size:15px}
#galNew{background:rgba(5,8,25,.88);display:flex;align-items:center;justify-content:center}
#galNew .galBox{width:min(520px,92vw);max-height:92vh;overflow:auto;background:#141a44;border:2px solid #ffc21a;border-radius:14px;padding:16px;text-align:center}
#galNew h2{margin:0 0 4px;font-size:20px;color:#ffc21a}
#galNew .galList{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:12px 0}
#galNew .galList button{padding:0;width:120px;overflow:hidden;border-color:rgba(255,255,255,.35)}
#galNew .galList img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;background:#0f1436}
#galNew .galList span{display:block;padding:4px;font-size:12px}`;
  document.head.appendChild(css);
  let curSet = 0, back = null;
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const S = el('div'); S.id = 'galScr'; S.hidden = true; S.setAttribute('role', 'dialog'); S.setAttribute('aria-label', 'ギャラリー'); document.body.appendChild(S);
  const V = el('div'); V.id = 'galView'; V.hidden = true; V.setAttribute('role', 'dialog'); document.body.appendChild(V);
  const N = el('div'); N.id = 'galNew'; N.hidden = true; N.setAttribute('role', 'dialog'); document.body.appendChild(N);
  // the picture viewer: the unlocked pictures of one set, ◀ ▶ between them
  function view(set, no, after) {
    const have = set.items.filter(it => galHas(set, it[0]));
    pics(have.map(it => ({ src: galSrc(set, it[0]), cap: `No.${it[0]}　${it[1]}`, alt: it[1] })), Math.max(0, have.findIndex(it => it[0] === no)), after);
  }
  const helmet = (h, after) => pics(GAL_HEL.views.map((v, k) => ({ src: `gallery/helmet/${h.id}_${k + 1}.webp`, cap: `${h.who}「${h.title}」　${v}`, alt: `${h.who}のヘルメット ${v}` })), 0, after, true);
  // t303 (まえ 2026-12-29: どのアングルからも眺められるモード): the 3D helmet (js/helmview.js); no 3D → the 7 pictures as before
  const helmet3d = (h, after) => import(new URL('js/helmview.js', document.baseURI).href)
    .then(() => window.HelmView.open({ items: GAL_HEL.items, i: GAL_HEL.items.indexOf(h), onClose: after, onPics: x => helmet(x, after) }))
    .catch(() => helmet(h, after));
  // near: also load the pictures on both sides, so that turning the helmet does not wait
  function pics(have, i, after, near) {
    V.classList.toggle('man', /champ_end_/.test(have[0] && have[0].src));   // 漫画: the bar never covers the last row
    V.innerHTML = ''; const img = el('img'), msg = el('div', 'msg', '読み込み中…'), bar = el('div', 'bar'), cap = el('span');
    const prev = el('button', '', '◀'), next = el('button', '', '▶'), close = el('button', '', '閉じる');
    prev.setAttribute('aria-label', '前の絵'); next.setAttribute('aria-label', '次の絵');
    bar.append(prev, cap, next, close); V.append(msg, img, bar);
    const show = () => { const it = have[i]; cap.textContent = it.cap; msg.textContent = '読み込み中…'; msg.hidden = false; img.alt = it.alt;
      img.onload = () => { msg.hidden = true; if (near) for (const d of [1, have.length - 1]) new Image().src = have[(i + d) % have.length].src; }; img.onerror = () => { msg.textContent = '画像を読み込めませんでした。通信できるときにもう一度開いてください。'; };
      img.src = it.src; prev.disabled = next.disabled = have.length < 2; };
    prev.onclick = e => { e.stopPropagation(); i = (i + have.length - 1) % have.length; show(); };
    next.onclick = e => { e.stopPropagation(); i = (i + 1) % have.length; show(); };
    const shut = () => { V.hidden = true; V.innerHTML = ''; removeEventListener('keydown', key, true); (after || (() => {}))(); };
    const key = e => { if (V.hidden) return; if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); e.stopPropagation(); shut(); } else if (e.key === 'ArrowLeft') { e.stopPropagation(); prev.click(); } else if (e.key === 'ArrowRight') { e.stopPropagation(); next.click(); } };
    close.onclick = e => { e.stopPropagation(); shut(); }; img.onclick = () => next.click();
    addEventListener('keydown', key, true);
    V.hidden = false; show(); close.focus();
  }
  // the gallery: one tab per course, 7 cards each (locked ones show the time to beat)
  function render() {
    const hel = curSet === GAL.sets.length, man = curSet === GAL.sets.length + 1, set = hel || man ? null : GAL.sets[curSet], got = hel ? 0 : man ? GAL_MAN.items.filter(it => galManHas(it[0])).length : set.items.filter(it => galHas(set, it[0])).length;
    S.innerHTML = '';
    const gh = el('div', 'gh'), close = el('button', '', '閉じる'); gh.append(el('h2', '', 'ギャラリー'), close); S.appendChild(gh);
    const tabs = el('div', 'tabs'); tabs.setAttribute('role', 'tablist');
    [...GAL.sets, GAL_HEL, GAL_MAN].forEach((s, k) => { const b = el('button', '', s.name); b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', k === curSet); b.onclick = () => { curSet = k; render(); }; tabs.appendChild(b); });
    S.appendChild(tabs); S.appendChild(el('div', 'count', hel ? '選ぶと、好きな向きに回して眺められます' : man ? `クイーンズグランプリで解除　${got} / ${GAL_MAN.items.length}` : `タイムアタックで解除　${got} / ${set.items.length}`));
    const grid = el('div', hel ? 'grid hel' : man ? 'grid man' : 'grid');
    if (hel) for (const h of GAL_HEL.items) {
      const c = el('button', 'card'), pic = el('div', 'pic'), cap = el('div', 'cap'), im = el('img');
      im.loading = 'lazy'; im.alt = `${h.who}のヘルメット`; im.src = `gallery/helmet/${h.id}_t.webp`; im.onerror = () => { im.replaceWith(el('span', 'q', '⌛')); };
      pic.appendChild(im); cap.append(el('b', '', h.title), h.who); c.onclick = () => helmet3d(h, () => c.focus()); c.append(pic, cap); grid.appendChild(c);
    } else if (man) for (const [who, name, cond] of GAL_MAN.items) {
      const ok = galManHas(who), c = el('button', 'card'), pic = el('div', 'pic'), cap = el('div', 'cap'), urls = galManPages(who), nm = who === 'mitsuki' && ok ? '瑞月編' : name;
      if (ok) { const im = el('img'); im.loading = 'lazy'; im.alt = nm; im.src = urls[0]; im.onerror = () => { im.replaceWith(el('span', 'q', '⌛')); }; pic.appendChild(im); cap.append(el('b', '', nm), `全${urls.length}ページ`);
        c.onclick = () => pics(urls.map((src, k) => ({ src, cap: `${nm}　${k + 1} / ${urls.length}`, alt: `${nm} ${k + 1}ページ目` })), 0, () => c.focus(), true); }
      else { pic.appendChild(el('span', 'q', '？')); cap.append(el('b', '', nm), cond); c.disabled = true; }
      c.append(pic, cap); grid.appendChild(c);
    } else for (const it of set.items) {
      const ok = galHas(set, it[0]), c = el('button', 'card'), pic = el('div', 'pic'), cap = el('div', 'cap');
      if (ok) { const im = el('img'); im.loading = 'lazy'; im.alt = it[1]; im.src = galSrc(set, it[0], true); im.onerror = () => { im.replaceWith(el('span', 'q', '⌛')); }; pic.appendChild(im); cap.append(el('b', '', `No.${it[0]}`), it[1]); c.onclick = () => view(set, it[0], () => c.focus()); }
      else { pic.appendChild(el('span', 'q', '？')); cap.append(el('b', '', `No.${it[0]}`), `${set.name}で ${galTime(it[2])}を切る`); c.disabled = true; }
      c.append(pic, cap); grid.appendChild(c);
    }
    S.appendChild(grid);
    close.onclick = shut; close.focus();
  }
  const shut = () => { S.hidden = true; S.innerHTML = ''; (back || (() => {}))(); back = null; };
  addEventListener('keydown', e => { if (!S.hidden && V.hidden && !document.getElementById('helView') && e.key === 'Escape') { e.preventDefault(); shut(); } }, true);
  window.galOpen = (after, venue) => { back = after || null; const k = GAL.sets.findIndex(s => s.venue === (venue || VENUE.id)); if (k >= 0) curSet = k; S.hidden = false; render(); };
  // a new unlock at the end of a タイムアタック: download, then show the new pictures
  function announce(set, items) {
    N.innerHTML = ''; const box = el('div', 'galBox'), list = el('div', 'galList'), ok = el('button', '', 'OK'), gal = el('button', '', 'ギャラリーを開く');
    box.append(el('h2', '', 'ご褒美イラスト解除！'), el('div', '', `${set.name}　${items.length}枚`), list);
    for (const it of items) { const b = el('button'), im = el('img'); im.alt = it[1]; b.append(im, el('span', '', `No.${it[0]} ${it[1]}`)); list.appendChild(b);
      galFetch(galSrc(set, it[0], true)).then(() => { im.src = galSrc(set, it[0], true); });
      b.onclick = () => { N.hidden = true; view(set, it[0], () => { N.hidden = false; b.focus(); }); }; }
    const note = el('div', '', ''); note.style.fontSize = '12px'; note.style.opacity = '.8';
    Promise.all(items.map(it => galFetch(galSrc(set, it[0])))).then(r => { if (r.some(x => !x)) note.textContent = '画像はまだ保存できていません。通信できるときにギャラリーで開くと表示されます。'; });
    const row = el('div'); row.style.display = 'flex'; row.style.gap = '10px'; row.style.justifyContent = 'center'; row.append(gal, ok); box.append(row, note);
    ok.onclick = () => { N.hidden = true; N.innerHTML = ''; };
    gal.onclick = () => { N.hidden = true; N.innerHTML = ''; window.galOpen(null, set.venue); };
    N.appendChild(box); N.hidden = false; ok.focus();
  }
  // the hook: the run's 3-lap time against each limit of this course's set ("未満": a time equal to the limit does not unlock)
  const _finish = taFinish;
  taFinish = function (t) {
    _finish(t);
    try {
      const set = GAL.sets.find(s => s.venue === VENUE.id); if (!set || !(t > 0)) return;
      const o = galLoad(), got = o[set.venue] || (o[set.venue] = {});
      const fresh = set.items.filter(it => t < it[2] && !got[it[0]]); if (!fresh.length) return;
      for (const it of fresh) got[it[0]] = Date.now(); galSave(o);
      setTimeout(() => announce(set, fresh), 1700);   // after the result card (ta.js shows it 1.2 s after the finish)
    } catch (e) {}
  };
  // entries: the title screen and the menu
  const tb = el('button', '', 'ギャラリー'); tb.id = 'tGal';
  const tm = document.querySelector('#titleScr .menu'); if (tm) { tm.insertBefore(tb, $('tInst')); }
  tb.addEventListener('click', () => { const T = $('titleScr'); T.hidden = true; T.style.display = 'none'; window.galOpen(() => { T.hidden = false; T.style.display = ''; tb.focus(); }); });
  const pr = $('pmRank'); if (pr) { const b = pr.cloneNode(false); b.id = 'pmGal'; b.innerHTML = '<svg class="mic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 16l5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="9" r="1.6"/></svg>ギャラリー'; pr.after(b); b.addEventListener('click', () => window.galOpen(() => b.focus())); }
})();
// t193 公開版 (まえ: 公式ゴーストは無し。私が示さない方が面白い): the 公式ゴースト tab is not shown in the trial
{ const t = document.querySelector('#rankTabs [data-tab="official"]'); if (t) { t.hidden = true; t.style.display = 'none'; } }

// t223 (まえ 2026-12-01: 節間モードを選んだ時に注意書き — 簡易節間モードで完成とは大きく異なる): a notice at the top of the 節間 start box
{ const h = document.querySelector('#setsuNewBox h1');
  if (h && !$('setsuTrialNote')) { const n = document.createElement('div'); n.id = 'setsuTrialNote';
    n.style.cssText = 'margin:4px 0 10px;padding:8px 12px;border:1px solid var(--warn,#ffb02e);border-radius:8px;color:var(--warn,#ffb02e);font-size:14px;line-height:1.5';
    n.textContent = 'これは簡易版の節間モードです。完成版の節間モードとは大きく異なります。'; h.after(n); } }

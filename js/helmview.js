/*⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ t303 ヘルメットを回して見る画面（まえ 2026-12-29「どのアングルからもヘルメットを眺められるモード」）。
   形は1つ（gallery/helmet3d/shape_v1.js、女子レーサーの元モデルから取り出した 6.4万ポリゴン＋内張り）を全員で使い、
   柄は helmet_app の 4096 の地図（頭の中心から見た向き → 絵）を貼る。base_v1.webp = 柄の無い帽体の色（シールド・空気穴・ふち）。
   作り直しは game/tools/helmet_view。HelmView.open({ items, i, onPics, onClose }) */
import * as THREE from 'three';

const DIR = new URL('../gallery/helmet3d/', import.meta.url).href, C0 = new THREE.Vector3(0, 1.621, -.012);
const VIEWS = [['正面', 0, 0], ['左', 90, 0], ['後ろ', 180, 0], ['右', -90, 0], ['上', 0, 72], ['下', 180, -48]];
const START = [50, 9], ZOOM = [.42, 1.35], D0 = 1.04;
let shape = null, live = null;
const loadShape = () => shape || (shape = new Promise((res, rej) => { const s = document.createElement('script'); s.src = DIR + 'shape_v1.js'; s.onload = () => res(window.HELMVIEW_SHAPE); s.onerror = () => { shape = null; s.remove(); rej(new Error('shape')); }; document.head.appendChild(s); }));
const bytes = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
function geometry(D) {
  const g = new THREE.BufferGeometry(), q = new Uint16Array(bytes(D.p)), n = new Int16Array(bytes(D.m)), P = new Float32Array(D.n * 3), N = new Float32Array(D.n * 3);
  for (let i = 0; i < D.n; i++) for (let k = 0; k < 3; k++) { P[i * 3 + k] = D.lo[k] + q[i * 3 + k] / 65535 * (D.hi[k] - D.lo[k]); N[i * 3 + k] = n[i * 3 + k] / 32767; }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(D.i)), 1));
  return g;
}
// 映り込み用の撮影スタジオ: 暗い部屋に大きな面の明かり
function studio(R) {
  const s = new THREE.Scene(); s.background = new THREE.Color(.045, .05, .065);
  const lamp = (x, y, z, w, h, k, c = 0xffffff) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  lamp(0, 6, 0, 5, 7, 5); lamp(-6, 2, -2.5, 1.4, 6, 7); lamp(6, 2, -2.5, 1.4, 6, 7); lamp(-3.5, 2.5, 6, 2.6, 3, 4, 0xdfe9ff); lamp(4.5, 1.5, 5, 1.2, 5, 4, 0xfff0dd); lamp(0, 1.6, -7, 7, .5, 3); lamp(0, -5, 0, 9, 9, .32, 0x8fa4c8);
  const p = new THREE.PMREMGenerator(R), e = p.fromScene(s, .012).texture; p.dispose(); return e;
}
function shellMaterial(base, D) {
  const u = { helmMap: { value: null }, helmBase: { value: base }, helmC: { value: new THREE.Vector3(0, 1.623, -.006) }, rimC: { value: new THREE.Vector3(...D.c) }, rimN: { value: new THREE.Vector3(...D.dn) } };
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .3, metalness: 0, clearcoat: 1, clearcoatRoughness: .04 });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = 'varying vec3 vP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vP = position;');
    sh.fragmentShader = 'uniform sampler2D helmMap, helmBase;\nuniform vec3 helmC, rimC, rimN;\nvarying vec3 vP;\nfloat hvR, hvC;\n' + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
 { vec3 d = normalize( vP - helmC ); vec2 uv = vec2( atan( d.x, -d.z ) * 0.15915494 + 0.5, 0.5 - asin( clamp( d.y, -1.0, 1.0 ) ) * 0.31830989 );
   vec2 gx = dFdx( uv ), gy = dFdy( uv ); gx.x -= floor( gx.x + 0.5 ); gy.x -= floor( gy.x + 0.5 );   // 真後ろの継ぎ目に線を出さない
   vec3 bt = textureGrad( helmBase, uv, gx, gy ).rgb; vec4 ht = textureGrad( helmMap, uv, gx, gy );
   float lum = dot( bt, vec3( 0.2126, 0.7152, 0.0722 ) ), low = 1.0 - smoothstep( 0.040, 0.052, - dot( vP - rimC, rimN ) );
   float white = smoothstep( 0.05, 0.16, lum ), mir = 1.0 - smoothstep( 0.3, 0.45, ht.a );   // 地図の alpha 64 = シールドも塗る（ミラー）
   float dark = 1.0 - white, trim = dark * low, visor = dark * ( 1.0 - low );
   vec3 paint = ht.rgb * clamp( lum / 0.8, 0.0, 1.08 );
   vec3 glass = mix( bt * 0.45, ht.rgb, mir );
   diffuseColor.rgb = paint * white + glass * visor + vec3( 0.012 ) * trim;
   hvR = 0.32 * white + mix( 0.12, 0.16, mir ) * visor + 0.62 * trim; hvC = 1.0 - trim; }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = hvR;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n material.clearcoat *= hvC;');
  };
  m.userData.u = u; return m;
}
const rad = d => d * Math.PI / 180;
async function open(o) {
  if (live) live.close(true);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const V = el('div'); V.id = 'helView'; V.setAttribute('role', 'dialog'); V.setAttribute('aria-label', 'ヘルメットを回して見る');
  V.innerHTML = `<style>#helView{position:fixed;inset:0;z-index:61;color:#fff;background:#0b0e18;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
#helView .glow{position:absolute;inset:0;background:radial-gradient(ellipse 60% 62% at 50% 46%,var(--g,#33415f),transparent 100%);transition:opacity .4s}
#helView canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab}#helView canvas:active{cursor:grabbing}
#helView .nm{position:absolute;left:calc(18px + var(--sl,0px));top:calc(14px + var(--st,0px));pointer-events:none;text-shadow:0 1px 6px #000}
#helView .nm b{display:block;font-size:clamp(20px,3.6vh,30px)}#helView .nm span{font-size:14px;opacity:.85}
#helView .msg{position:absolute;left:0;right:0;top:46%;text-align:center;font-size:15px;pointer-events:none}
#helView button{font:inherit;font-size:14px;padding:7px 13px;border-radius:10px;border:1px solid rgba(255,255,255,.55);background:rgba(10,14,40,.72);color:#fff;cursor:pointer}
#helView button[aria-pressed="true"]{background:#ffc21a;color:#111;border-color:#ffc21a}
#helView .cl{position:absolute;right:calc(14px + var(--sr,0px));top:calc(12px + var(--st,0px))}
#helView .bar{position:absolute;left:0;right:0;bottom:0;display:flex;flex-wrap:wrap;justify-content:center;gap:7px;padding:8px calc(12px + var(--sr,0px)) calc(12px + var(--sb,0px)) calc(12px + var(--sl,0px))}</style>`;
  const glow = el('div', 'glow'), cv = el('canvas'), nm = el('div', 'nm'), who = el('b'), sub = el('span'), msg = el('div', 'msg', '読み込み中…'), bar = el('div', 'bar'), cl = el('button', 'cl', '閉じる');
  nm.append(who, sub); const prev = el('button', '', '◀'), next = el('button', '', '▶'), auto = el('button', '', '自動で回す'), pic = el('button', '', 'イラスト');
  prev.setAttribute('aria-label', '前のヘルメット'); next.setAttribute('aria-label', '次のヘルメット');
  const vb = VIEWS.map(([n, a, e]) => { const b = el('button', '', n); b.onclick = () => { stop(); goal = [a, e]; }; return b; });
  bar.append(prev, ...vb, auto, pic, next); V.append(glow, cv, nm, msg, bar, cl); document.body.appendChild(V);
  let R, raf = 0, over = false, i = o.i || 0, az = START[0], el0 = START[1], dist = D0, dT = D0, va = 0, ve = 0, goal = null, spin = !calm, mat = null, turn = 0, need = true; const tex = {};
  const stop = () => { spin = false; auto.setAttribute('aria-pressed', 'false'); }; auto.setAttribute('aria-pressed', String(spin));
  auto.onclick = () => { spin = !spin; goal = null; auto.setAttribute('aria-pressed', String(spin)); };
  const close = quiet => { if (over) return; over = true; live = null; cancelAnimationFrame(raf); removeEventListener('keydown', key, true); removeEventListener('resize', size);
    if (R) { S.traverse(m => { if (m.isMesh) { m.geometry.dispose(); [].concat(m.material).forEach(x => x.dispose()); } }); if (S.environment) S.environment.dispose(); for (const t of Object.values(tex)) t.then(x => x.dispose(), () => {}); R.dispose(); R.forceContextLoss(); }
    V.remove(); if (!quiet && o.onClose) o.onClose(); };
  live = { close, V, set(a, e, d) { stop(); goal = null; va = ve = 0; az = a; el0 = e; if (d) dist = dT = d; }, pick: k => pick(k) };
  cl.onclick = () => close(); pic.onclick = () => { const h = o.items[i]; close(true); o.onPics(h); };
  const load = (url, srgb = true) => new THREE.TextureLoader().loadAsync(DIR + url).then(t => { t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; return t; });
  const map = id => tex[id] || (tex[id] = load(id + '_v1.webp').catch(e => { delete tex[id]; throw e; }));
  async function pick(k) {
    i = (k + o.items.length) % o.items.length; const h = o.items[i], my = ++turn; who.textContent = h.title; sub.textContent = h.who; V.style.setProperty('--g', h.glow || '#33415f'); cv.setAttribute('aria-label', `${h.who}のヘルメット「${h.title}」`);
    msg.textContent = '読み込み中…'; msg.hidden = false;
    try { const t = await map(h.id); if (over || my !== turn) return; R.initTexture(t); mat.userData.u.helmMap.value = t; H.visible = true; msg.hidden = true; need = true;
      map(o.items[(i + 1) % o.items.length].id).catch(() => {}); }
    catch (e) { if (!over && my === turn) msg.textContent = '読み込めませんでした。通信できるときにもう一度開いてください。'; }
  }
  prev.onclick = () => pick(i - 1); next.onclick = () => pick(i + 1);
  const key = e => { const k = e.key; let hit = true;
    if (k === 'Escape' || k === 'Backspace') close(); else if (k === 'ArrowLeft') { stop(); goal = null; va = -110; } else if (k === 'ArrowRight') { stop(); goal = null; va = 110; } else if (k === 'ArrowUp') { stop(); goal = null; ve = 80; } else if (k === 'ArrowDown') { stop(); goal = null; ve = -80; }
    else if (k === '+' || k === ';') dT = Math.max(ZOOM[0], dT * .88); else if (k === '-') dT = Math.min(ZOOM[1], dT / .88); else hit = false;
    if (hit) { e.preventDefault(); e.stopPropagation(); } };
  addEventListener('keydown', key, true);
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(20, 1, .05, 10); let H = null;
  const size = () => { if (!R) return; const w = innerWidth, h = innerHeight; R.setPixelRatio(Math.min(2, devicePixelRatio)); R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h > 1 ? 20 : 2 * Math.atan(Math.tan(rad(10)) * h / w) * 180 / Math.PI; cam.setViewOffset(w, h, 0, h * .035, w, h); need = true; };
  try {
    R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
    const [D, base] = await Promise.all([loadShape(), load('base_v1.webp')]); if (over) return;
    S.environment = studio(R); const key1 = new THREE.DirectionalLight(0xffffff, 1.5); key1.position.set(-1.2, 2.2, -1.6); cam.add(key1); S.add(cam); S.add(new THREE.HemisphereLight(0xffffff, 0x445066, .55));
    mat = shellMaterial(base, D); H = new THREE.Group(); H.add(new THREE.Mesh(geometry(D.shell), mat));
    const lin = geometry(D.lining); lin.clearGroups(); const rimN = 8 * 120 * 6; lin.addGroup(0, rimN, 0); lin.addGroup(rimN, lin.index.count - rimN, 1);
    H.add(new THREE.Mesh(lin, [new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: .55, side: THREE.DoubleSide }), new THREE.MeshStandardMaterial({ color: 0x17181c, roughness: 1, side: THREE.DoubleSide, envMapIntensity: .35 })]));
    H.visible = false; S.add(H); addEventListener('resize', size); size();
  } catch (e) { console.warn('helmview', e); if (over) return; const h = o.items[i]; close(true); return o.onPics(h, true); }
  // 指1本・マウス = 回す、2本・ホイール = 大きさ、ダブルタップ = 最初の向き
  const P = new Map(); let pinch = 0, last = 0, tap = 0, moved = 0;
  cv.addEventListener('pointerdown', e => { try { cv.setPointerCapture(e.pointerId); } catch (x) {} P.set(e.pointerId, [e.clientX, e.clientY]); stop(); goal = null; va = ve = 0; moved = 0; pinch = 0; last = performance.now(); });
  cv.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    if (P.size === 1) { const k = 190 / Math.min(innerWidth, innerHeight) * Math.max(.5, dist / D0), n = performance.now(), dt = Math.max(8, n - last) / 1000; last = n; az += dx * k; el0 += dy * k; va = va * .5 + dx * k / dt * .5; ve = ve * .5 + dy * k / dt * .5; }
    else { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) dT = dist = Math.min(ZOOM[1], Math.max(ZOOM[0], dist * pinch / d)); pinch = d; va = ve = 0; } });
  const up = e => { if (!P.delete(e.pointerId)) return; pinch = 0; const n = performance.now(); if (n - last > 90) va = ve = 0; if (moved < 6) { if (n - tap < 320) { goal = START.slice(); dT = D0; tap = 0; } else tap = n; } };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  V.addEventListener('wheel', e => { e.preventDefault(); dT = Math.min(ZOOM[1], Math.max(ZOOM[0], dT * Math.exp(e.deltaY * .0011))); }, { passive: false });
  let t0 = performance.now(), pb = null;
  const loop = n => {
    if (over) return; raf = requestAnimationFrame(loop); const dt = Math.min(.05, (n - t0) / 1000); t0 = n;
    try { const g = [...(navigator.getGamepads() || [])].find(x => x && x.connected); if (g) {   // 右スティック = 回す、LT/RT = 大きさ、LB/RB = 次の人
      const dz = v => Math.abs(v) < .18 ? 0 : v, x = dz(g.axes[2] || 0), y = dz(g.axes[3] || 0), B = g.buttons.map(b => b.value), z = (B[7] || 0) - (B[6] || 0);
      if (x || y) { stop(); goal = null; va = x * 150; ve = y * 110; } if (Math.abs(z) > .1) dT = Math.min(ZOOM[1], Math.max(ZOOM[0], dT * Math.exp(-z * dt * 1.1)));
      if (pb) { if (B[4] > .5 && pb[4] <= .5) pick(i - 1); if (B[5] > .5 && pb[5] <= .5) pick(i + 1); } pb = B; } } catch (e) {}
    const a0 = az, e0 = el0, d0 = dist;
    if (goal) { const da = ((goal[0] - az + 540) % 360 + 360) % 360 - 180, de = goal[1] - el0, k = calm ? 1 : 1 - Math.exp(-dt * 7); az += da * k; el0 += de * k; if (Math.abs(da) + Math.abs(de) < .05) goal = null; }
    else if (!P.size) { if (spin) az += dt * 22; az += va * dt; el0 += ve * dt; const f = Math.exp(-dt * 4.2); va *= f; ve *= f; if (Math.abs(va) < .3) va = 0; if (Math.abs(ve) < .3) ve = 0; }
    el0 = Math.max(-80, Math.min(86, el0)); dist += (dT - dist) * (1 - Math.exp(-dt * 10));
    if (!need && Math.abs(az - a0) + Math.abs(el0 - e0) < 1e-4 && Math.abs(dist - d0) < 1e-5) return; need = false;   // 止まっている間は描かない
    const a = rad(-az), e = rad(el0); cam.position.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)).multiplyScalar(dist * 1.15).add(C0); cam.lookAt(C0); R.render(S, cam);
  };
  await pick(i); if (over) return; raf = requestAnimationFrame(loop); cl.focus();
}
window.HelmView = { open, get live() { return live; } };

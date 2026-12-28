/*⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ 体験版 service worker (written by tools/build_trial.py — edit the template, not trial/sw.js).
   First start: every file of the game is saved on the device; after that the game starts from there, with or without the
   network (no more 3D 組み立て waiting on a slow Wi-Fi). A new trial version (TRIAL.ver) is fetched quietly in the
   background and used from the next start; the old copy is then deleted. The ranking server is never cached. */
const VER = 't237b', CACHE = 'hfgp-trial-' + VER, GALLERY = 'hfgp-gallery';
const FILES = [
 "./",
 "index.html",
 "manual.html",
 "manifest.webmanifest",
 "bgm/bgm.json",
 "js/ashi.js",
 "js/boat-model-data.js",
 "js/boat3d.js",
 "js/boat3dx.js",
 "js/core.js",
 "js/data.js",
 "js/gpdraw3d.js",
 "js/hfgp3d-city-omura.js",
 "js/input.js",
 "js/lab.js",
 "js/main.js",
 "js/menu.js",
 "js/net.js",
 "js/perflog.js",
 "js/physics.js",
 "js/play3d.js",
 "js/player.js",
 "js/race.js",
 "js/rec.js",
 "js/replay.js",
 "js/setsu.js",
 "js/ta.js",
 "js/trial.js",
 "js/tutorial.js",
 "js/venue3d.js",
 "js/view.js",
 "js/vlog.js",
 "hfgp3d/helmets/hayami_shoki/helmet.json",
 "hfgp3d/helmets/hayami_shoki/map_female_1024.png",
 "hfgp3d/helmets/hayami_shoki/map_female_2048.png",
 "hfgp3d/helmets/hayami_shoki/map_male_1024.png",
 "hfgp3d/helmets/hayami_shoki/map_male_2048.png",
 "hfgp3d/helmets/umi/helmet.json",
 "hfgp3d/helmets/umi/map_female_1024.png",
 "hfgp3d/helmets/umi/map_female_2048.png",
 "hfgp3d/helmets/umi/map_male_1024.png",
 "hfgp3d/helmets/umi/map_male_2048.png",
 "hfgp3d/runtime/boat_actor.js",
 "hfgp3d/runtime/helmet3d.js",
 "hfgp3d/runtime/helmet_profiles.js",
 "hfgp3d/runtime/racer_pose.js",
 "hfgp3d/runtime/rig_rest.json",
 "hfgp3d/viewer/vendor/BufferGeometryUtils.js",
 "hfgp3d/viewer/vendor/GLTFLoader.js",
 "hfgp3d/viewer/vendor/SkeletonUtils.js",
 "hfgp3d/viewer/vendor/THREE_LICENSE.txt",
 "hfgp3d/viewer/vendor/three.core.min.js",
 "hfgp3d/viewer/vendor/three.module.js",
 "icons/apple-touch-icon.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/maskable-192.png",
 "icons/maskable-512.png",
 "manga/add1.webp",
 "manga/add2.webp",
 "manga/extra.webp",
 "manga/p1.webp",
 "manga/p2.webp",
 "manga/p3.webp",
 "manga/p4.webp",
 "manga/p5.webp",
 "manga/p6.webp",
 "manga/race.webp",
 "manga/ta.webp",
 "manga/umi_face.webp",
 "title/bg_gp.webp",
 "title/chars.webp",
 "title/logo.webp"
];
// t138 (まえ: インストールが終わらないと3Dにならない): the first start saved every file at once — 5.4 MB of PC and venue models
// raced the page's own 3D download on a slow line. Now the install saves only the game itself; the 3D models are saved as the
// page loads them (fetch below), and the rest (LATER) only when the page says the 3D view is up (message 'warm').
const LATER = ["js/hfgp3d-glb-venue.js", "js/hfgp3d-glb.js", "js/hfgp3d-glb-pc.js"];
// t193 公開版 (まえ 2026-11-17: 更新のたびに約14MBを落とし直さない): each file's content hash from the build. A new version copies
// every file whose hash is unchanged from the previous version's cache (no download) and fetches only the changed ones.
// The previous cache keeps its own hash list under HKEY; a cache without one (before t193) is fetched in full once.
const HASH = {"./": "7f4083cf356b", "assets/champ_gp_2026.webp": "26e5cda544a6", "assets/champ_gp_2026_s.webp": "c3bde353bd6e", "assets/champ_qc_2026.webp": "a62b8c474b43", "assets/champ_qc_2026_s.webp": "dbfd4abf6f20", "bgm/bgm.json": "a41aa6b1c9c2", "bgm/champ.mp3": "5aa83102287e", "bgm/champ_roll.mp3": "66c53fe6cd29", "bgm/gp_eve.mp3": "808e1031ac7d", "bgm/gp_night.mp3": "22c63a97e7e1", "bgm/menu.mp3": "1a42de504fc0", "bgm/race.mp3": "2d05c5f400e7", "bgm/ta.mp3": "f1c4771e9876", "bgm/title.mp3": "4a708058df3b", "bgm/tut.mp3": "868c7d8f6aed", "hfgp3d/helmets/hayami_shoki/helmet.json": "ffbe6fb9fc86", "hfgp3d/helmets/hayami_shoki/map_female_1024.png": "57684c9da787", "hfgp3d/helmets/hayami_shoki/map_female_2048.png": "116f5d3386ad", "hfgp3d/helmets/hayami_shoki/map_male_1024.png": "bacfb6783cf3", "hfgp3d/helmets/hayami_shoki/map_male_2048.png": "7d62ec7b93a7", "hfgp3d/helmets/umi/helmet.json": "dd215a057b67", "hfgp3d/helmets/umi/map_female_1024.png": "1a03b6b31506", "hfgp3d/helmets/umi/map_female_2048.png": "95a53ac9cb61", "hfgp3d/helmets/umi/map_male_1024.png": "1ff8cc1b22d1", "hfgp3d/helmets/umi/map_male_2048.png": "3e5ab2f19270", "hfgp3d/liveries/naniwa/base.png": "66c7a476d6ab", "hfgp3d/liveries/naniwa/gloss.png": "985cd6da439c", "hfgp3d/liveries/naniwa/livery.json": "f7738c00e829", "hfgp3d/liveries/naniwa_cat/base.png": "af07c778e0a5", "hfgp3d/liveries/naniwa_cat/gloss.png": "fb2b8bf9c157", "hfgp3d/liveries/naniwa_cat/lane.png": "224a1fe8bec3", "hfgp3d/liveries/naniwa_cat/livery.json": "d91c24506161", "hfgp3d/liveries/omura_gp_gold/base.jpg": "3954b529db5b", "hfgp3d/liveries/omura_gp_gold/base_light.jpg": "844503ac7da2", "hfgp3d/liveries/omura_gp_gold/gloss.jpg": "bab7a52c2750", "hfgp3d/liveries/omura_gp_gold/lane.png": "ed64476eb384", "hfgp3d/liveries/omura_gp_gold/livery.json": "3550c3b43939", "hfgp3d/liveries/omura_gp_silver/base.jpg": "62551e4b3900", "hfgp3d/liveries/omura_gp_silver/base_light.jpg": "a0ff92f50f08", "hfgp3d/liveries/omura_gp_silver/gloss.jpg": "cd8fe2e1cb82", "hfgp3d/liveries/omura_gp_silver/lane.png": "66a924da0ea8", "hfgp3d/liveries/omura_gp_silver/livery.json": "aa02b0d1bb94", "hfgp3d/liveries/practice/base.png": "edfa67caec37", "hfgp3d/liveries/practice/gloss.png": "1b3a27e0b875", "hfgp3d/liveries/practice/lane.png": "ff0ad35a53f9", "hfgp3d/liveries/practice/livery.json": "b7ed0afbbd61", "hfgp3d/runtime/boat_actor.js": "db4b200df217", "hfgp3d/runtime/helmet3d.js": "1d3d1004b167", "hfgp3d/runtime/helmet_profiles.js": "f040ee3d335d", "hfgp3d/runtime/racer_pose.js": "2825be3194fa", "hfgp3d/runtime/rig_rest.json": "0176faa7e205", "hfgp3d/viewer/vendor/BufferGeometryUtils.js": "18e94b7ffb5e", "hfgp3d/viewer/vendor/GLTFLoader.js": "e99c52ac7964", "hfgp3d/viewer/vendor/SkeletonUtils.js": "e56c9c3ab675", "hfgp3d/viewer/vendor/THREE_LICENSE.txt": "710028d82dc9", "hfgp3d/viewer/vendor/three.core.min.js": "6e7b12ea3658", "hfgp3d/viewer/vendor/three.module.js": "ffa353a25d46", "icons/apple-touch-icon.png": "1689bd9e7b2c", "icons/icon-192.png": "ae9a8148f38d", "icons/icon-512.png": "8f967199b21d", "icons/maskable-192.png": "cd35da77eab3", "icons/maskable-512.png": "9b644429b9e8", "index.html": "7f4083cf356b", "js/ashi.js": "0288149c6bb0", "js/boat-model-data.js": "893b334b1742", "js/boat3d.js": "8d6c51291558", "js/boat3dx.js": "0e306e1945c1", "js/core.js": "7a7b08116655", "js/data.js": "777d9247bcd6", "js/gpdraw-data.js": "837df945c750", "js/gpdraw3d.js": "50ed42025553", "js/hfgp3d-city-omura.js": "06ba6417ebf8", "js/hfgp3d-glb-pc.js": "9563d8b68777", "js/hfgp3d-glb-venue.js": "15a496682826", "js/hfgp3d-glb.js": "d04ebeeedda3", "js/input.js": "1794e8dba007", "js/lab.js": "e72329c3435e", "js/main.js": "4113ce6564f5", "js/menu.js": "0e1ff1eeed84", "js/net.js": "0a3b810bf37f", "js/perflog.js": "6979a88fb251", "js/physics.js": "7122612390ea", "js/play3d.js": "c8fdfbb9073d", "js/player.js": "6b01990cf684", "js/race.js": "f0e7081a06ce", "js/rec.js": "8f0ba84b7e40", "js/replay.js": "c4d1d084d23d", "js/setsu.js": "15edda1aaa8b", "js/ta.js": "ce277e4fbc5b", "js/trial.js": "82532146d3d1", "js/tutorial.js": "d1b25032149d", "js/venue3d.js": "08dc1de93e9a", "js/view.js": "019e6dbaa3a4", "js/vlog.js": "e87eb35edf2f", "manga/add1.webp": "51fb7b969ba8", "manga/add2.webp": "3bcf2b85aa2e", "manga/extra.webp": "cedb421a5796", "manga/p1.webp": "e0eeffd3c56f", "manga/p2.webp": "2f0ab1680122", "manga/p3.webp": "94c40d8bc076", "manga/p4.webp": "daba938f35c9", "manga/p5.webp": "8ddb5e1da37e", "manga/p6.webp": "033c40ce499b", "manga/race.webp": "c3866590b84b", "manga/ta.webp": "677dc4880a20", "manga/umi_face.webp": "fbf2217729aa", "manifest.webmanifest": "ef1c8e85e1eb", "manual.html": "af2e1fb4cca3", "sfx/cheer_long.mp3": "f86dd1103051", "sfx/cheer_mid.mp3": "378a43e06023", "sfx/cheer_short.mp3": "fe6982f3ca37", "title/bg_gp.webp": "a66d3a412644", "title/chars.webp": "23cf6c95221e", "title/logo.webp": "8c7bdb53233b"}, HKEY = '__hfgp_hash__';
async function prevCache() {
  const ks = (await caches.keys()).filter(k => k.startsWith('hfgp-trial-') && k !== CACHE);
  for (const k of ks.reverse()) { const c = await caches.open(k), m = await c.match(HKEY); if (m) { try { return { c, h: await m.json() }; } catch (x) {} } }
  return null;
}
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE), old = await prevCache(), need = [];
    for (const f of FILES.concat(LATER)) {
      if (old && HASH[f] && old.h[f] === HASH[f]) { const r = await old.c.match(f, { ignoreSearch: true }); if (r) { await c.put(f, r); continue; } }
      if (FILES.includes(f)) need.push(f);   // (a LATER file not carried over is saved after the 3D view is up, as before)
    }
    // files the page saved on its own (BGM, models fetched on the way…): carried over too when unchanged
    if (old) { const base = self.registration.scope;
      for (const q of await old.c.keys()) { const f = q.url.startsWith(base) ? q.url.slice(base.length).split('?')[0] : null;
        if (f && HASH[f] && old.h[f] === HASH[f] && !FILES.includes(f) && !LATER.includes(f)) { const r = await old.c.match(q); if (r) await c.put(f, r); }
        else if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(q.url)) { const r = await old.c.match(q); if (r) await c.put(q, r); } } }   // fonts: the same address is the same file
    await c.addAll(need.map(f => new Request(f, { cache: 'reload' })));
    await c.put(HKEY, new Response(JSON.stringify(HASH), { headers: { 'content-type': 'application/json' } }));
    await self.skipWaiting();
  })());
});
self.addEventListener('message', e => {
  if (!e.data || e.data.warm !== true) return;
  e.waitUntil(caches.open(CACHE).then(async c => { for (const f of LATER) { try { if (!(await c.match(f, { ignoreSearch: true }))) { const r = await fetch(f); if (r.ok) await c.put(f, r); } } catch (x) {} } }));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hfgp-trial-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const FONT = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url), same = u.origin === self.location.origin;
  if (!same && !FONT.test(r.url)) return;   // (ranking server and the rest: straight to the network)
  // t179 ご褒美ギャラリー (まえ: インストール時には画像は落とさない): the pictures are fetched only once unlocked and kept in their
  // own cache, which a new trial version does not delete (only 'hfgp-trial-*' caches are)
  if (same && u.pathname.includes('/gallery/')) {
    e.respondWith(caches.open(GALLERY).then(c => c.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => { if (res && res.ok) c.put(r, res.clone()); return res; }))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(r, { ignoreSearch: same }).then(hit => hit || fetch(r).then(res => {
    if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone());
    return res;
  }).catch(() => hit || (r.mode === 'navigate' ? c.match('index.html') : Response.error())))));
});

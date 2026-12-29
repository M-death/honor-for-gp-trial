/*⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ 体験版 service worker (written by tools/build_trial.py — edit the template, not trial/sw.js).
   First start: every file of the game is saved on the device; after that the game starts from there, with or without the
   network (no more 3D 組み立て waiting on a slow Wi-Fi). A new trial version (TRIAL.ver) is fetched quietly in the
   background and used from the next start; the old copy is then deleted. The ranking server is never cached. */
const VER = 't333', CACHE = 'hfgp-trial-' + VER, GALLERY = 'hfgp-gallery';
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
 "js/ending.js",
 "js/gpdraw3d.js",
 "js/helmview.js",
 "js/hfgp3d-city-omura.js",
 "js/input.js",
 "js/lab.js",
 "js/main.js",
 "js/menu.js",
 "js/net.js",
 "js/oni.js",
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
 "hfgp3d/helmets/kai_fenrir/helmet.json",
 "hfgp3d/helmets/mitsuki_lime/helmet.json",
 "hfgp3d/helmets/natsu_seiran/helmet.json",
 "hfgp3d/helmets/ueda_crow/helmet.json",
 "hfgp3d/helmets/umi/helmet.json",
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
 "title/bg_qg.webp",
 "title/bg_qg_p.webp",
 "title/logo.webp"
];
// t138 (まえ: インストールが終わらないと3Dにならない): the first start saved every file at once — 5.4 MB of PC and venue models
// raced the page's own 3D download on a slow line. Now the install saves only the game itself; the 3D models are saved as the
// page loads them (fetch below), and the rest (LATER) only when the page says the 3D view is up (message 'warm').
const LATER = ["js/hfgp3d-glb-venue.js", "js/hfgp3d-glb.js", "js/hfgp3d-glb-pc.js"];
// t193 公開版 (まえ 2026-11-17: 更新のたびに約14MBを落とし直さない): each file's content hash from the build. A new version copies
// every file whose hash is unchanged from the previous version's cache (no download) and fetches only the changed ones.
// The previous cache keeps its own hash list under HKEY; a cache without one (before t193) is fetched in full once.
const HASH = {"./": "8b653cc36eca", "assets/champ_end_kai_ed6f0e_1.webp": "92680974f9af", "assets/champ_end_kai_ed6f0e_2.webp": "90afef856c55", "assets/champ_end_kai_ed6f0e_3.webp": "cd1936cfbe5e", "assets/champ_end_kai_ed6f0e_4.webp": "bf904e7ea05c", "assets/champ_end_kai_ed6f0e_5.webp": "1a4a580260aa", "assets/champ_end_kai_ed6f0e_6.webp": "bf75dc02d379", "assets/champ_end_kai_ed6f0e_7.webp": "13878dede2fb", "assets/champ_end_kai_ed6f0e_8.webp": "18d25e79d0ca", "assets/champ_end_last_91d515_1.webp": "32265b382734", "assets/champ_end_mitsuki_59e83f_1.webp": "70c8b37f584f", "assets/champ_end_mitsuki_59e83f_2.webp": "72ec1e38a5bd", "assets/champ_end_mitsuki_59e83f_3.webp": "2debed311c10", "assets/champ_end_mitsuki_59e83f_4.webp": "b1ecd5291be6", "assets/champ_end_mitsuki_59e83f_5.webp": "76e7b55b0a85", "assets/champ_end_mitsuki_59e83f_6.webp": "ea3b5ea69722", "assets/champ_end_mitsuki_59e83f_7.webp": "89aa48c884eb", "assets/champ_end_mitsuki_59e83f_8.webp": "2163151ff917", "assets/champ_end_natsu_cb0a65_1.webp": "3924a2c7b22e", "assets/champ_end_natsu_cb0a65_2.webp": "cc3ba1f32fb8", "assets/champ_end_natsu_cb0a65_3.webp": "6ebf8773f0fb", "assets/champ_end_natsu_cb0a65_4.webp": "329e0d6487f2", "assets/champ_end_natsu_cb0a65_5.webp": "7f58af222129", "assets/champ_end_natsu_cb0a65_6.webp": "544f7ea9f154", "assets/champ_end_natsu_cb0a65_7.webp": "f348543ae4ad", "assets/champ_end_natsu_cb0a65_8.webp": "6b03e3fb026d", "assets/champ_end_ueda_5fab1f_1.webp": "406e7ce3bd50", "assets/champ_end_ueda_5fab1f_2.webp": "5a736aaec211", "assets/champ_end_ueda_5fab1f_3.webp": "11cf37006b9d", "assets/champ_end_ueda_5fab1f_4.webp": "94abb47d2d19", "assets/champ_end_ueda_5fab1f_5.webp": "477c58db802d", "assets/champ_end_ueda_5fab1f_6.webp": "4cdd6ead6d27", "assets/champ_end_ueda_5fab1f_7.webp": "f77951d6bdba", "assets/champ_end_ueda_5fab1f_8.webp": "a36e40057142", "assets/champ_end_umi_71f43f_1.webp": "cf3cad1f75f0", "assets/champ_end_umi_71f43f_2.webp": "57362bc9316f", "assets/champ_end_umi_71f43f_3.webp": "4923af0cb93f", "assets/champ_end_umi_71f43f_4.webp": "d58ebdcfe20e", "assets/champ_end_umi_71f43f_5.webp": "fe2cf5eae357", "assets/champ_end_umi_71f43f_6.webp": "ab14184751d5", "assets/champ_end_umi_71f43f_7.webp": "3f8cb602756b", "assets/champ_end_umi_71f43f_8.webp": "f18fea6143f5", "assets/champ_gp_2026.webp": "26e5cda544a6", "assets/champ_gp_2026_s.webp": "c3bde353bd6e", "assets/champ_oni_helmet.webp": "c3cfd521ca0f", "assets/champ_oni_line.webp": "91d9bc4834ed", "assets/champ_qc_queens.webp": "840a8c1fd1cd", "assets/champ_qc_queens_s.webp": "52d9f5219c50", "assets/helm_kai.webp": "b34a2a3f8e8f", "assets/helm_mitsuki.webp": "4670b2daf39f", "assets/helm_natsu.webp": "9540b136f9a2", "assets/helm_ueda.webp": "b90d4c998ae3", "assets/helm_umi.webp": "04e287e4d8bd", "bgm/bgm.json": "f3ca9e997376", "bgm/champ.mp3": "5aa83102287e", "bgm/champ_roll.mp3": "66c53fe6cd29", "bgm/gp_eve.mp3": "808e1031ac7d", "bgm/gp_night.mp3": "22c63a97e7e1", "bgm/menu.mp3": "1a42de504fc0", "bgm/qc_final.mp3": "c5530b073e63", "bgm/qc_race1.mp3": "5b77518921d1", "bgm/qc_race2.mp3": "67e13b0c3561", "bgm/race.mp3": "2d05c5f400e7", "bgm/ta.mp3": "f1c4771e9876", "bgm/title.mp3": "4a708058df3b", "bgm/tut.mp3": "868c7d8f6aed", "hfgp3d/helmets/hayami_shoki/helmet.json": "ffbe6fb9fc86", "hfgp3d/helmets/hayami_shoki/map_female_1024.png": "57684c9da787", "hfgp3d/helmets/hayami_shoki/map_female_2048.png": "116f5d3386ad", "hfgp3d/helmets/hayami_shoki/map_male_1024.png": "bacfb6783cf3", "hfgp3d/helmets/hayami_shoki/map_male_2048.png": "7d62ec7b93a7", "hfgp3d/helmets/kai_fenrir/helmet.json": "c71d33e7b88b", "hfgp3d/helmets/kai_fenrir/map_female_1024.png": "7f7e2f5716b5", "hfgp3d/helmets/kai_fenrir/map_female_2048.png": "2ed865749400", "hfgp3d/helmets/kai_fenrir/map_male_1024.png": "fe9903cdda93", "hfgp3d/helmets/kai_fenrir/map_male_2048.png": "f1805b1ad05a", "hfgp3d/helmets/mitsuki_lime/helmet.json": "493e1fb0a376", "hfgp3d/helmets/mitsuki_lime/map_female_1024.png": "9d94d72e2eae", "hfgp3d/helmets/mitsuki_lime/map_female_2048.png": "b1180b4f7dd7", "hfgp3d/helmets/mitsuki_lime/map_male_1024.png": "02c034187cf3", "hfgp3d/helmets/mitsuki_lime/map_male_2048.png": "76bcdc22dfd1", "hfgp3d/helmets/natsu_seiran/helmet.json": "1468224fb7b0", "hfgp3d/helmets/natsu_seiran/map_female_1024.png": "93b4b38aa711", "hfgp3d/helmets/natsu_seiran/map_female_2048.png": "b1ca249806c4", "hfgp3d/helmets/natsu_seiran/map_male_1024.png": "96a1d34532c8", "hfgp3d/helmets/natsu_seiran/map_male_2048.png": "f76a0d8fd8b9", "hfgp3d/helmets/ueda_crow/helmet.json": "a9b9da3b7562", "hfgp3d/helmets/ueda_crow/map_female_1024.png": "44cf1086a420", "hfgp3d/helmets/ueda_crow/map_female_2048.png": "3d058c252ac0", "hfgp3d/helmets/ueda_crow/map_male_1024.png": "9ec0f48ecf58", "hfgp3d/helmets/ueda_crow/map_male_2048.png": "d13c8bfb43b1", "hfgp3d/helmets/umi/helmet.json": "db74379c660e", "hfgp3d/helmets/umi/map_female_1024.png": "0fe25c3155a6", "hfgp3d/helmets/umi/map_female_2048.png": "dd83d816b8d2", "hfgp3d/helmets/umi/map_male_1024.png": "434d5d9e0f88", "hfgp3d/helmets/umi/map_male_2048.png": "678b0c51673f", "hfgp3d/liveries/naniwa/base.png": "66c7a476d6ab", "hfgp3d/liveries/naniwa/gloss.png": "985cd6da439c", "hfgp3d/liveries/naniwa/livery.json": "f7738c00e829", "hfgp3d/liveries/naniwa_cat/base.png": "af07c778e0a5", "hfgp3d/liveries/naniwa_cat/gloss.png": "fb2b8bf9c157", "hfgp3d/liveries/naniwa_cat/lane.png": "224a1fe8bec3", "hfgp3d/liveries/naniwa_cat/livery.json": "d91c24506161", "hfgp3d/liveries/naniwa_qc/base.jpg": "02597b79632d", "hfgp3d/liveries/naniwa_qc/base_light.jpg": "e51148668bc6", "hfgp3d/liveries/naniwa_qc/gloss.jpg": "936f7397c4b5", "hfgp3d/liveries/naniwa_qc/lane.png": "92038b18a243", "hfgp3d/liveries/naniwa_qc/livery.json": "9674d0af0d52", "hfgp3d/liveries/omura_gp_gold/base.jpg": "3954b529db5b", "hfgp3d/liveries/omura_gp_gold/base_light.jpg": "844503ac7da2", "hfgp3d/liveries/omura_gp_gold/gloss.jpg": "bab7a52c2750", "hfgp3d/liveries/omura_gp_gold/lane.png": "ed64476eb384", "hfgp3d/liveries/omura_gp_gold/livery.json": "3550c3b43939", "hfgp3d/liveries/omura_gp_silver/base.jpg": "62551e4b3900", "hfgp3d/liveries/omura_gp_silver/base_light.jpg": "a0ff92f50f08", "hfgp3d/liveries/omura_gp_silver/gloss.jpg": "cd8fe2e1cb82", "hfgp3d/liveries/omura_gp_silver/lane.png": "66a924da0ea8", "hfgp3d/liveries/omura_gp_silver/livery.json": "aa02b0d1bb94", "hfgp3d/liveries/practice/base.png": "edfa67caec37", "hfgp3d/liveries/practice/gloss.png": "1b3a27e0b875", "hfgp3d/liveries/practice/lane.png": "ff0ad35a53f9", "hfgp3d/liveries/practice/livery.json": "b7ed0afbbd61", "hfgp3d/runtime/boat_actor.js": "3f57cfbbd520", "hfgp3d/runtime/helmet3d.js": "bc6b87f50e55", "hfgp3d/runtime/helmet_profiles.js": "f040ee3d335d", "hfgp3d/runtime/racer_pose.js": "2825be3194fa", "hfgp3d/runtime/rig_rest.json": "0176faa7e205", "hfgp3d/viewer/vendor/BufferGeometryUtils.js": "18e94b7ffb5e", "hfgp3d/viewer/vendor/GLTFLoader.js": "e99c52ac7964", "hfgp3d/viewer/vendor/SkeletonUtils.js": "e56c9c3ab675", "hfgp3d/viewer/vendor/THREE_LICENSE.txt": "710028d82dc9", "hfgp3d/viewer/vendor/three.core.min.js": "6e7b12ea3658", "hfgp3d/viewer/vendor/three.module.js": "ffa353a25d46", "icons/apple-touch-icon.png": "1689bd9e7b2c", "icons/icon-192.png": "ae9a8148f38d", "icons/icon-512.png": "8f967199b21d", "icons/maskable-192.png": "cd35da77eab3", "icons/maskable-512.png": "9b644429b9e8", "index.html": "8b653cc36eca", "js/ashi.js": "0288149c6bb0", "js/boat-model-data.js": "893b334b1742", "js/boat3d.js": "8d6c51291558", "js/boat3dx.js": "0e306e1945c1", "js/core.js": "9372746e11be", "js/data.js": "e88a83f4a1c4", "js/ending.js": "21e88b065b6d", "js/gpdraw-data.js": "837df945c750", "js/gpdraw-emblem.js": "a1a2f8882c8c", "js/gpdraw-joshi.js": "ccebdb32e1ba", "js/gpdraw-kai.js": "7bf0a385bb81", "js/gpdraw-mitsuki.js": "952254e1d4f9", "js/gpdraw-natsu.js": "974005c3d966", "js/gpdraw-ueda.js": "508e423fa5ed", "js/gpdraw-umi.js": "6ea7f6b4f50f", "js/gpdraw3d.js": "8e84d85b3801", "js/helmview.js": "102f5b7b52f1", "js/hfgp3d-city-omura.js": "06ba6417ebf8", "js/hfgp3d-glb-pc.js": "573eb904bf64", "js/hfgp3d-glb-venue.js": "15a496682826", "js/hfgp3d-glb.js": "eb561fca4103", "js/input.js": "edddcbd3ecd5", "js/lab.js": "e72329c3435e", "js/main.js": "62a8dc3c6bf0", "js/menu.js": "af9198b4030d", "js/net.js": "0a3b810bf37f", "js/oni.js": "1598d0417fba", "js/perflog.js": "6979a88fb251", "js/physics.js": "ae45307298f3", "js/play3d.js": "a3aff110e152", "js/player.js": "6b01990cf684", "js/race.js": "604a715a9d75", "js/rec.js": "8f0ba84b7e40", "js/replay.js": "4942493a930d", "js/setsu.js": "ab58e9035955", "js/ta.js": "ce277e4fbc5b", "js/trial.js": "af9492d97c50", "js/tutorial.js": "d1b25032149d", "js/venue3d.js": "08dc1de93e9a", "js/view.js": "6a9faa8fe532", "js/vlog.js": "e87eb35edf2f", "manga/add1.webp": "51fb7b969ba8", "manga/add2.webp": "3bcf2b85aa2e", "manga/extra.webp": "cedb421a5796", "manga/p1.webp": "e0eeffd3c56f", "manga/p2.webp": "2f0ab1680122", "manga/p3.webp": "94c40d8bc076", "manga/p4.webp": "daba938f35c9", "manga/p5.webp": "8ddb5e1da37e", "manga/p6.webp": "033c40ce499b", "manga/race.webp": "c3866590b84b", "manga/ta.webp": "677dc4880a20", "manga/umi_face.webp": "fbf2217729aa", "manifest.webmanifest": "ef1c8e85e1eb", "manual.html": "f3cae257a4a9", "sfx/cheer_long.mp3": "f86dd1103051", "sfx/cheer_mid.mp3": "378a43e06023", "sfx/cheer_short.mp3": "fe6982f3ca37", "title/bg_qg.webp": "18b1aee9fd48", "title/bg_qg_p.webp": "184cd4e12f45", "title/logo.webp": "8c7bdb53233b"}, HKEY = '__hfgp_hash__';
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

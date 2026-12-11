// Service worker — siteyi internetsiz çalıştırır (yalnızca web; Android uygulamasında kullanılmaz).
// Derleme sonrası scripts/postbuild-sw.mjs aşağıdaki iki satırı gerçek sürüm ve dosya listesiyle doldurur.
const VERSION = 'b691773434';
const PRECACHE = ["/mektep/","/mektep/yol","/mektep/tekrar","/mektep/kelimeler","/mektep/gramer","/mektep/fiil-cekimi","/mektep/ilerleme","/mektep/telaffuz","/mektep/kognatlar","/mektep/offline","/mektep/gizlilik","/mektep/kartlar","/mektep/cozucu","/mektep/manifest.webmanifest","/mektep/favicon.svg","/mektep/icons/icon-192.png","/mektep/icons/icon-512.png","/mektep/audio/manifest.json","/mektep/_astro/Builder.CUP83PZY.js","/mektep/_astro/Conjugator.D2QucjLc.js","/mektep/_astro/ExamResult.YMNlfSxX.js","/mektep/_astro/Exercises.CHbNelLc.js","/mektep/_astro/Exercises.DbdezclR.js","/mektep/_astro/Layout.CAv2aav7.css","/mektep/_astro/Layout.astro_astro_type_script_index_0_lang.CtmHSn22.js","/mektep/_astro/Mistakes.CNXpTm3O.js","/mektep/_astro/Placement.DXdqFzJs.js","/mektep/_astro/Present.BaJvw8G4.js","/mektep/_astro/Progress.C0t523VL.js","/mektep/_astro/Reading.BwZal8Kd.js","/mektep/_astro/Reminder.n4Oap7N3.js","/mektep/_astro/Review.UT8HhFzm.js","/mektep/_astro/ShowCards.DpvOzRKS.js","/mektep/_astro/WordAnalyzer.Ft2-p8nZ.js","/mektep/_astro/Writing.BW_m1iTf.js","/mektep/_astro/_level_.astro_astro_type_script_index_0_lang.B3QH6lQ3.js","/mektep/_astro/_slug_.astro_astro_type_script_index_0_lang.vikRpbrh.js","/mektep/_astro/amiri-arabic-400-italic.CQP75zfu.woff","/mektep/_astro/amiri-arabic-400-italic.DBzvBWX2.woff2","/mektep/_astro/amiri-arabic-400-normal.C_1DQziU.woff","/mektep/_astro/amiri-arabic-400-normal.D0NIBXga.woff2","/mektep/_astro/amiri-arabic-700-normal.D8FrblyB.woff2","/mektep/_astro/amiri-arabic-700-normal.dUd6sHq-.woff","/mektep/_astro/amiri-latin-400-italic.BVF6Y0i0.woff","/mektep/_astro/amiri-latin-400-italic.BrffukqG.woff2","/mektep/_astro/amiri-latin-400-normal.Bv6IM0kz.woff","/mektep/_astro/amiri-latin-400-normal.Czk41Rjn.woff2","/mektep/_astro/amiri-latin-700-normal.BH9dHmOv.woff","/mektep/_astro/amiri-latin-700-normal.DIjoEGk6.woff2","/mektep/_astro/amiri-latin-ext-400-italic.B4vIvIQz.woff2","/mektep/_astro/amiri-latin-ext-400-italic.Jrxtn0gC.woff","/mektep/_astro/amiri-latin-ext-400-normal.C9hoIjPx.woff2","/mektep/_astro/amiri-latin-ext-400-normal.CGn-6a7O.woff","/mektep/_astro/amiri-latin-ext-700-normal.ByFuOT8o.woff2","/mektep/_astro/amiri-latin-ext-700-normal.Ck-lxu84.woff","/mektep/_astro/audio.-WKub17R.js","/mektep/_astro/client.B26x4WFL.js","/mektep/_astro/conjugate.fMRsDfoH.js","/mektep/_astro/crimson-pro-latin-ext-wght-italic.BwehhlXF.woff2","/mektep/_astro/crimson-pro-latin-ext-wght-normal.4mBZvMWv.woff2","/mektep/_astro/crimson-pro-latin-wght-italic.CkPs-Rv6.woff2","/mektep/_astro/crimson-pro-latin-wght-normal.C4R2PX-h.woff2","/mektep/_astro/crimson-pro-vietnamese-wght-italic.Dpzp2Zc3.woff2","/mektep/_astro/crimson-pro-vietnamese-wght-normal.Djpar-EE.woff2","/mektep/_astro/dist.CgbWuuq4.js","/mektep/_astro/esm.3PHndioc.js","/mektep/_astro/esm.BHNyK6AS.js","/mektep/_astro/esm.ZdwMGodq.js","/mektep/_astro/feedback.D_AJn5YX.js","/mektep/_astro/format.7ndorN3K.js","/mektep/_astro/harmony.wDQzOp-b.js","/mektep/_astro/hooks.module.KvFRugKm.js","/mektep/_astro/index.astro_astro_type_script_index_0_lang.DHQxPGts.js","/mektep/_astro/jsxRuntime.module.Bfdc-KV3.js","/mektep/_astro/kelimeler.astro_astro_type_script_index_0_lang.B5TamaWZ.js","/mektep/_astro/noto-naskh-arabic-arabic-wght-normal.DIN-4rtF.woff2","/mektep/_astro/noto-naskh-arabic-latin-ext-wght-normal.CJtFhxZA.woff2","/mektep/_astro/noto-naskh-arabic-latin-wght-normal.B_CzjACR.woff2","/mektep/_astro/noto-naskh-arabic-math-wght-normal.Cgl1D-No.woff2","/mektep/_astro/noto-naskh-arabic-symbols-wght-normal.DTaB7Hqz.woff2","/mektep/_astro/platform.fMQ6LyPc.js","/mektep/_astro/preact.module.Bl7PEaKa.js","/mektep/_astro/preload-helper.DKNgp6uI.js","/mektep/_astro/progress.DDonRDBs.js","/mektep/_astro/signals.module.DJkfbHq-.js","/mektep/_astro/srs.ByPXFfkZ.js","/mektep/_astro/text.B0nME7k-.js","/mektep/_astro/url.CGZ093du.js","/mektep/_astro/web.BWpG_N6r.js","/mektep/_astro/web.CUiKMIUD.js","/mektep/_astro/web.DgJ-v806.js","/mektep/_astro/yol.astro_astro_type_script_index_0_lang.Bhaddlvt.js"];

// Sitenin kökü kayıt kapsamından gelir: '/' (Cloudflare) ya da '/mektep/' (GitHub Pages).
// GitHub Pages'te aynı adreste (deliciousjoker.github.io) başka siteler de var: önbellek adları «mektep-» önekli,
// kapsam dışındaki isteklere dokunulmaz.
const BASE = new URL(self.registration.scope).pathname;

const CORE = `mektep-core-${VERSION}`;   // JS/CSS/font + ana sayfalar (her sürümde yenilenir)
const PAGES = 'mektep-pages-v1';         // ziyaret edilen sayfalar
const AUDIO = 'mektep-audio-v1';         // çalınan sesler (adları içerik özeti, hiç değişmez)
// Öneksiz eski adlar (Ekim–Aralık 2026): yalnızca kökte çalışan sürümde bizimdir, orada silinir
const LEGACY = (key) => BASE === '/' && (key.startsWith('core-') || key === 'pages-v1' || key === 'audio-v1');

// Yönlendirilmiş yanıtı "temiz" kopyaya çevir: aksi halde sayfa açılışında hata verir
async function clean(res) {
  if (!res.redirected) return res;
  return new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers });
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CORE);
    await Promise.all(PRECACHE.map(async (url) => {
      try {
        const res = await fetch(url, { cache: 'reload' });
        if (res.ok) await cache.put(url, await clean(res));
      } catch {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if ((key.startsWith('mektep-core-') && key !== CORE) || LEGACY(key)) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

// /yol ile /yol/ aynı sayfa
const variants = (url) => {
  const u = new URL(url);
  const alt = new URL(u);
  alt.pathname = u.pathname.endsWith('/') ? u.pathname.replace(/\/+$/, '') || '/' : u.pathname + '/';
  return [u.href, alt.href];
};

async function fromCache(url, opts) {
  for (const v of variants(url)) {
    const hit = await caches.match(v, opts);
    if (hit) return hit;
  }
  return undefined;
}

// Sayfalar: önce ağ (güncel içerik), ağ yoksa önbellek, o da yoksa «çevrimdışı» sayfası
async function page(request) {
  try {
    const res = await fetch(request);
    if (res.ok) {
      const cache = await caches.open(PAGES);
      cache.put(request.url, (await clean(res.clone())));
    }
    return res;
  } catch {
    return (await fromCache(request.url)) || (await fromCache(request.url, { ignoreSearch: true })) ||
      (await caches.match(BASE + 'offline')) || new Response('offline', { status: 503 });
  }
}

// Sesler: önce önbellek; yoksa bütün dosyayı indir (Range isteğini yok say), sakla ve ver
async function audio(url) {
  const key = url.origin + url.pathname;
  const hit = await caches.match(key);
  if (hit) return hit;
  const res = await fetch(key);
  if (res.ok) (await caches.open(AUDIO)).put(key, res.clone());
  return res;
}

async function cacheFirst(request) {
  const hit = await caches.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) (await caches.open(CORE)).put(request, res.clone());
  return res;
}

async function networkFirst(request) {
  try {
    const res = await fetch(request);
    if (res.ok) (await caches.open(PAGES)).put(request, res.clone());
    return res;
  } catch {
    return (await caches.match(request)) || new Response('[]', { headers: { 'content-type': 'application/json' } });
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  const p = url.pathname.slice(BASE.length - 1);   // kökten bağımsız yol: '/audio/…'
  if (req.mode === 'navigate') return event.respondWith(page(req));
  if (p === '/audio/manifest.json') return event.respondWith(networkFirst(req));
  if (p.startsWith('/audio/') && p.endsWith('.mp3')) return event.respondWith(audio(url));
  if (p.startsWith('/_astro/') || p.startsWith('/icons/')) return event.respondWith(cacheFirst(req));
});

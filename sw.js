/* 321 婚姻得勝者  Service Worker —— 自動更新版（321 系共用）
   ‧ 每次發佈 VER 都不同 → 瀏覽器偵測到 sw.js 位元組改變就安裝新 SW（註冊時 updateViaCache:'none'）
   ‧ install：skipWaiting；預載用 cache:'reload' 繞過 HTTP 快取（GitHub Pages 會快取 10 分鐘）
   ‧ activate：只清自己前綴（PFX）的舊快取——同一個 github.io 網域的各 App 共用 Cache Storage，不能刪別人的；
     clients.claim 後通知所有頁面（頁面自己判斷空閒才重整）
   ‧ fetch：HTML／JS／JSON／CSS 網路優先（no-cache），離線才用快取；圖片等快取優先；影音與 Range 請求不攔截 */
var PFX = 'cw321-';
var VER = '1.3.202611031000-gx1103-au1103-xz1103-xzm1103-rf1105-nv1109-st1205-pn1220-gn1220bc-bg1221h-sp1222-pn1222-xc1224-sh1226-eco1230-hub1230-td1230-pf1230-gp1230-tp1230-srch1231';
var V = PFX + VER;
var SHELL = ["./", "./index.html", "./eco321.js", "./bgm321.js", "./manifest.webmanifest", "./icon-192-v3.png", "./icon-512-v3.png", "./icon-512-maskable-v3.png", "./icon-180-v3.png", "./favicon-32-v3.png", "./gxr.js?v=gx1103", "./xz2.js?v=xz1103", "./gxa.js?v=gx1103-xz1103", "./xzm.js", "./coread.js", "./peerjs.min.js"];
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(function (c) {
    return Promise.all(SHELL.map(function (u) {
      return fetch(new Request(u, { cache: 'reload' })).then(function (r) { if (r && r.ok) return c.put(u, r); })['catch'](function () { });
    }));
  }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf(PFX) === 0 && k !== V; }).map(function (k) { return caches['delete'](k); }));
  }).then(function () { return self.clients.claim(); }).then(function () {
    return self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  }).then(function (cs) {
    cs.forEach(function (c) { try { if (c.url.indexOf(self.registration.scope) === 0) c.postMessage({ t: 'sw-updated', v: VER }); } catch (x) { } });
  }));
});
self.addEventListener('message', function (e) { if (e.data === 'skip' || e.data === 'SKIP_WAITING') self.skipWaiting(); });

/* v2.58.3 移植：網路優先，但超過 SHELL_WAIT 毫秒還沒回就先用「完全相同」的快取開，網路那份繼續下載並更新快取。
   只有導覽請求才可以退回首頁（程式檔退回 HTML 會變成 SyntaxError）。 */
var SHELL_WAIT = 1000;
function shellFetch(r, u, key, nav, scope) {
  var net = fetch(u.origin + u.pathname + u.search, { cache: 'no-cache', credentials: 'same-origin' }).then(function (resp) {
    if (resp && resp.ok) { var cp = resp.clone(); caches.open(V).then(function (c) { c.put(key, cp); }); }
    return resp;
  });
  function fromCache() {
    return caches.match(key).then(function (h) {
      if (h) return h;
      return caches.match(r, { ignoreSearch: true }).then(function (h2) {
        return h2 || (nav ? caches.match(u.origin + scope + 'index.html') : undefined);
      });
    });
  }
  var timer = new Promise(function (res) {
    setTimeout(function () { fromCache().then(function (h) { res(h || null); }, function () { res(null); }); }, SHELL_WAIT);
  });
  var first = net.then(function (resp) { return resp; }, function () { return null; });
  return Promise.race([first, timer]).then(function (x) {
    if (x) return x;
    return net['catch'](function () { return undefined; }).then(function (resp) { return resp || fromCache(); }).then(function (resp) { return resp || Response.error(); });
  });
}

self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET') return;
  var u = new URL(r.url); if (u.origin !== self.location.origin) return;
  var p = u.pathname;
  if (/\.(mp3|m4a|aac|wav|ogg|opus|mp4|mov|webm)$/i.test(p) || r.headers.get('range')) return;
  if (/version\.json$/.test(p)) {
    e.respondWith(fetch(p + '?t=' + Date.now(), { cache: 'no-store' })['catch'](function () { return new Response('{}', { headers: { 'Content-Type': 'application/json' } }); }));
    return;
  }
  var nav = r.mode === 'navigate' || /\.html$/.test(p) || /\/$/.test(p);
  var key = u.origin + p + (/\/$/.test(p) ? 'index.html' : '');
  if (nav || /\.(json|js|css)$/.test(p)) {
    e.respondWith(shellFetch(r, u, key, nav, u.origin === self.location.origin ? p.replace(/[^\/]*$/, '') : '/'));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (h) {
    return h || fetch(r).then(function (resp) { if (resp && resp.ok) { var cp = resp.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); } return resp; });
  }));
});

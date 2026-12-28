// IAS Support V1.8.8: versioned worker; network-only navigation.
// IAS Support PWA: network-only; no operational data, photos or login credentials in Cache Storage.
// Static offline notice contains no personnel data. API/Firebase requests pass through normally.
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET"||request.mode!=="navigate")return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
  event.respondWith(fetch(request,{cache:"no-store"}).catch(()=>new Response(
    '<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>IAS Support — Offline</title><body style="font:16px system-ui;margin:0;background:#142b45;color:white;display:grid;min-height:100vh;place-items:center"><main style="max-width:360px;padding:24px;text-align:center"><h1>IAS Support</h1><h2>Tidak ada koneksi</h2><p>Database personel memerlukan internet. Data dan dokumen tidak disimpan untuk akses offline.</p><button onclick="location.reload()" style="padding:12px 24px;border:0;border-radius:8px;background:#17866f;color:white;font:inherit">Coba lagi</button></main></body></html>',
    {status:503,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}}
  )));
});

const CACHE='my-little-wallet-v128.1';
const FILES=[
 './','./index.html','./manifest.json','./icon-192.png','./icon-512.png',
 './app-icon.svg','./apple-touch-icon.png','./favicon.png','./penny.png',
 './dreamland-banner.jpg','./Penny%20for%20mean%20time.gif','./Penny%20welcome.gif',
 './Penny%20Waving.gif',
 './icons/home.png','./icons/money-hub.png','./icons/salary.png','./icons/personal.png',
 './icons/spending.png','./icons/transfers.png','./icons/money-lent.png','./icons/savings.png',
 './icons/apartment.png','./icons/bills-debts.png','./icons/repayments.png',
 './icons/panda-race.png','./icons/reports.png','./icons/backup-trash.png'
];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('my-little-wallet-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin)return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r&&r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match('./index.html'))));});

const CACHE='my-little-wallet-v134';

/*
 * Install the wallet shell first. Large decorative images are cached
 * individually so one slow/missing icon cannot cancel the whole update.
 */
const CORE_FILES=[
 './',
 './index.html',
 './manifest.json'
];

const OPTIONAL_ASSETS=[
 './icon-192.png',
 './icon-512.png',
 './app-icon.svg',
 './apple-touch-icon.png',
 './favicon.png',
 './favicon-16.png',
 './favicon-32.png',
 './favicon.ico',
 './penny.png',
 './Penny%20for%20mean%20time.gif',
 './Penny%20welcome.gif',
 './Penny%20Waving.gif',
 './dreamland-banner.jpg',
 './Penny%20home.webp',
 './icons/home.png',
 './icons/money-hub.png',
 './icons/salary.png',
 './icons/personal.png',
 './icons/spending.png',
 './icons/transfers.png',
 './icons/money-lent.png',
 './icons/savings.png',
 './icons/apartment.png',
 './icons/bills-debts.png',
 './icons/repayments.png',
 './icons/panda-race.png',
 './icons/reports.png',
 './icons/backup-trash.png'
];

self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(CORE_FILES);
  await Promise.allSettled(OPTIONAL_ASSETS.map(file=>cache.add(file)));
  await self.skipWaiting();
 })());
});

self.addEventListener('activate',event=>{
 event.waitUntil(
  caches.keys()
   .then(keys=>Promise.all(keys
    .filter(key=>key.startsWith('my-little-wallet-')&&key!==CACHE)
    .map(key=>caches.delete(key))))
   .then(()=>self.clients.claim())
 );
});

self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;

 event.respondWith((async()=>{
  const cached=await caches.match(request);
  if(cached)return cached;

  try{
   const response=await fetch(request);
   if(response&&response.ok){
    const copy=response.clone();
    caches.open(CACHE).then(cache=>cache.put(request,copy)).catch(()=>{});
   }
   return response;
  }catch(error){
   // Only page navigations may fall back to the cached app shell.
   // Never return index.html for an image, script, or stylesheet request.
   if(request.mode==='navigate'){
    const shell=await caches.match('./index.html');
    if(shell)return shell;
   }
   return Response.error();
  }
 })());
});

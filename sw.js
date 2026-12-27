const CACHE='my-little-wallet-v418';

/* Keep the first install small and reliable on mobile connections. */
const CORE_FILES=[
 './',
 './index.html',
 './manifest.json',
 './dashboard-section1.js',
];

/* Penny's welcome art and app icons are small enough to cache early.
   Large launcher artwork is cached naturally when first requested. */
const OPTIONAL_ASSETS=[
 './money-hub.png',
 './savings.png',
 './panda-garden.png',
 './apartment.png',
 './bills-debts.png',
 './reports.png',
 './backup-trash.png',
 './icon-192.png',
 './icon-512.png',
 './app-icon.svg',
 './apple-touch-icon.png',
 './favicon.png',
 './favicon-16.png',
 './favicon-32.png',
 './favicon.ico',
 './Penny%20for%20mean%20time.gif',
 './Penny%20welcome.gif',
 './Penny%20Waving.gif',
 './Penny%20home.webp',
 './penny_01_happy.png',
 './penny_02_winking.png',
 './penny_03_confused.png',
 './penny_04_crying.png',
 './penny_05_sleepy.png',
 './penny_06_star_celebration.png',
 './penny_07_love.png',
 './penny_08_worried.png',
 './penny_09_waving.png',
 './penny_10_winner.png',
 './penny_11_comforting.png',
 './penny_12_studying.png',
 './penny_happy_standalone_1.png',
 './penny_happy_standalone_2.png',
 // OCR is optional: a missing large OCR file must not prevent installation.
 './ocr/tesseract.min.js',
 './ocr/worker.min.js',
 './ocr/tesseract-core.wasm.js',
 './ocr/tesseract-core.wasm',
 './ocr/lang/eng.traineddata.gz'
];

self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(CORE_FILES);
  await Promise.allSettled(OPTIONAL_ASSETS.map(file=>cache.add(file)));
  // Activate the new app shell immediately so stale scanner markup is replaced.
  await self.skipWaiting();
 })());
});

self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{await self.clients.claim(); await caches.keys()
   .then(keys=>Promise.all(keys
    .filter(key=>key.startsWith('my-little-wallet-')&&key!==CACHE)
    .map(key=>caches.delete(key)));})()
 );
});

self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;

 event.respondWith((async()=>{
  const isAppDocument=request.mode==='navigate'||
   url.pathname.endsWith('/index.html')||url.pathname==='/index.html';
  // Network-first for the app document: show published updates when online.
  // Keep the cached shell as a fallback so the wallet remains usable offline.
  if(isAppDocument){
   try{
    const response=await fetch(request,{cache:'no-cache'});
    if(response&&response.ok){
     try{
      const cache=await caches.open(CACHE);
      await cache.put(request,response.clone());
      await cache.put('./index.html',response.clone());
     }catch(cacheError){}
    }
    return response;
   }catch(error){
    const cached=await caches.match(request);
    if(cached)return cached;
    const shell=await caches.match('./index.html');
    if(shell)return shell;
    return Response.error();
   }
  }
  const cached=await caches.match(request);
  if(cached)return cached;
  try{
   const response=await fetch(request);
   if(response&&response.ok){
    try{
     const cache=await caches.open(CACHE);
     await cache.put(request,response.clone());
    }catch(cacheError){}
   }
   return response;
  }catch(error){
   return Response.error();
  }
 })());
});

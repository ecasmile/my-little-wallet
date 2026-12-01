const CACHE='my-little-wallet-v238';

/* Keep the first install small and reliable on mobile connections. */
const CORE_FILES=[
 './',
 './index.html',
 './manifest.json',
];

/* Penny's welcome art and app icons are small enough to cache early.
   Large launcher artwork is cached naturally when first requested. */
const OPTIONAL_ASSETS=[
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
 // OCR is optional: cache it opportunistically so a missing large OCR file
 // cannot prevent the core wallet app from installing its service worker.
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
    try{
     const cache=await caches.open(CACHE);
     await cache.put(request,response.clone());
    }catch(cacheError){}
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


/* Open the wallet's Bills & Debts page when a reminder notification is tapped. */
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
  const target=new URL('./',self.location).href;
  const clientsList=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  for(const client of clientsList){
   if('focus' in client){
    await client.focus();
    if('navigate' in client)await client.navigate(target+'#bills');
    return;
   }
  }
  if(self.clients.openWindow)await self.clients.openWindow(target+'#bills');
 })());
});

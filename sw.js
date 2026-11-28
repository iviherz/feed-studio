'use strict';
const CACHE='feed-studio-shell-v1';
const ROOT=new URL('./',self.location.href);
const FILES=['./','index.html','app.js','style.css','install.js','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
const ALLOWED=new Set(FILES.map(path=>new URL(path,ROOT).href));
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([...ALLOWED])).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(name=>name.startsWith('feed-studio-shell-')&&name!==CACHE).map(name=>caches.delete(name)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!ALLOWED.has(event.request.url))return;
 event.respondWith(fetch(event.request).then(response=>{
  if(response.ok&&response.type==='basic'){
   const clone=response.clone();
   event.waitUntil(caches.open(CACHE).then(cache=>cache.put(event.request,clone)));
  }
  return response;
 }).catch(()=>caches.match(event.request).then(cached=>cached||Response.error())));
});

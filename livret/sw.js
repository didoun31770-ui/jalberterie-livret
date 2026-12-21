const CACHE='jalberterie-livret-ovh-v35.5-images-externes-explorer-test-1';
const PREFIX='jalberterie-livret-ovh-';
const BASE=new URL(self.registration.scope).pathname;
const CORE=['','index.html','manifest.webmanifest','livret-icon-180.png','livret-icon-192.png','livret-icon-512.png'];
const IMAGES=["images/image-04ce89aa0ad198b99541.webp", "images/image-0652c4b63b1ed8a2c0ae.webp", "images/image-076db98f765e541a9300.webp", "images/image-08eeeebf4a12c0a4f5f1.png", "images/image-0acac52523880443a336.png", "images/image-12edf04139319acc9ba2.webp", "images/image-1855baa1e5ca9343fafe.png", "images/image-18adc35ef6aeb4de5c82.webp", "images/image-1d576c7fa8230bc38ef0.webp", "images/image-1e1893de63bd48910561.webp", "images/image-21e98a4b6a4eb1ef1ed4.png", "images/image-23ef2bf22c436825d435.svg", "images/image-27c2ba43559146616b63.webp", "images/image-27d826756c21f2b9028e.webp", "images/image-299ed1f5765ed99f39d8.webp", "images/image-36bdbbc252fc5a52c34b.webp", "images/image-396f23b4cb5d927a813d.webp", "images/image-3a1e561e63e85c3dca6e.png", "images/image-3b7b8a4b411ddf8db9ba.gif", "images/image-3bfd36d323dce05a5ceb.webp", "images/image-3c2c23f8e610dad9357c.png", "images/image-3cca8c81e7a75e1d9328.webp", "images/image-41dd40e326e1de478504.webp", "images/image-4a93de6b9f44e79f5a79.webp", "images/image-4b48570be12fa8e78622.png", "images/image-4c27865beea73e08f32d.webp", "images/image-50198575b8617c9bff1f.webp", "images/image-531be8a905c62e047985.webp", "images/image-5598b324b21197962b82.svg", "images/image-57a33c1b04e93b8c082d.webp", "images/image-602fbb24525ae6014928.webp", "images/image-64e2844b9d1315a184e2.webp", "images/image-6f3605971b4ab546e7e7.png", "images/image-7bfe6a2a17d16b19b587.webp", "images/image-7fa02d34aa315199eea8.png", "images/image-855e8ee41f935bac7a3e.webp", "images/image-87cfb9f4704df517f3bc.webp", "images/image-8dda0c89f69274dc8cc8.png", "images/image-8e30fdf6587f84dfe4cb.png", "images/image-964970739c9a353deb40.png", "images/image-aa5fc54b29aa3359033a.webp", "images/image-b0e50f104e3af482e15b.webp", "images/image-b40137bb70ac34969af0.webp", "images/image-ba66878852f0e5c352df.webp", "images/image-be437cbf9da044701e91.webp", "images/image-c2491e5bfb40b6fe7312.webp", "images/image-c35ccd173ab52a55ac72.png", "images/image-c5415a1903b2b125ab13.png", "images/image-ca00d26dfd110221ff14.webp", "images/image-ccdf73242c60c11bb497.webp", "images/image-cd401a82d52975dc57f7.webp", "images/image-cde2cb64baf41cf4f513.webp", "images/image-ceb1b72d130a21011e91.webp", "images/image-e207e34499d735ceb4e8.png", "images/image-e654a72a7fbcc4d0c2d9.webp", "images/image-e815efbcb2768ca46730.webp", "images/image-ed34c8ad82e68a0b1c24.webp", "images/image-ee56b4f2c4d70cebf3a8.png", "images/image-f2bbf84339b09a37d3c3.png", "images/image-f2d466edde36e2ba2a60.webp", "images/image-fec72296568761d4301d.webp"];
const ASSETS=[...CORE,...IMAGES].map(file=>BASE+file);
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(
    keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key))
  )).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  // The online explorer must never overwrite the offline welcome booklet.
  if(url.pathname.startsWith(BASE+'explorer/'))return;
  if(req.mode==='navigate'){
    event.respondWith(fetch(req).then(response=>{
      if(response.ok&&response.type==='basic'){
        const copy=response.clone();
        event.waitUntil(caches.open(CACHE).then(cache=>cache.put(BASE,copy)));
      }
      return response;
    }).catch(()=>caches.match(BASE)));
  } else if(ASSETS.includes(url.pathname)){
    event.respondWith(caches.match(req).then(cached=>cached||fetch(req)));
  }
});

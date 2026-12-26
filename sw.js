const CACHE="eye-alarm-v2";
const CDN="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";
const FILES=[
  "./","index.html","manifest.json","icon-192.png","icon-512.png",
  CDN+"/vision_bundle.mjs",
  CDN+"/wasm/vision_wasm_internal.js",
  CDN+"/wasm/vision_wasm_internal.wasm",
  CDN+"/wasm/vision_wasm_nosimd_internal.js",
  CDN+"/wasm/vision_wasm_nosimd_internal.wasm",
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
];
self.addEventListener("install",e=>e.waitUntil(
  caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>e.respondWith(
  caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));

const PREFIX='ironbound:'+self.registration.scope+':',CACHE=PREFIX+'feea65954d3702ee',FILES=["THIRD-PARTY-NOTICES.txt","assets/barlow-condensed-latin-600-normal-BFJEwTuo.woff","assets/barlow-condensed-latin-600-normal-DepVgxBB.woff2","assets/cinzel-latin-700-normal-C-gK7hA8.woff","assets/cinzel-latin-700-normal-Dkw14w9r.woff2","assets/index-CGSZRn1T.js","assets/index-DHV-TU-A.css","crest.svg","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","models.glb","register.js","vale.png"]
// CACHE and FILES are supplied by the Pages build. Switch versions only after the old tabs close.
const root = self.registration.scope
const paths = new Set(FILES.map((path) => new URL(path, root).href))
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll([...paths].map((url) => new Request(url, { cache: 'reload' })))),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name)
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  url.search = ''
  url.hash = ''
  const key = url.href === root ? root + 'index.html' : url.href
  if (!paths.has(key)) return
  event.respondWith(caches.open(CACHE).then(async (cache) => (await cache.match(key)) || fetch(req)))
})

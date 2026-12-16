const PREFIX='ironbound:'+self.registration.scope+':',CACHE=PREFIX+'2504f9f11b7c7326',FILES=["THIRD-PARTY-NOTICES.txt","assets/barlow-condensed-latin-600-normal-BFJEwTuo.woff","assets/barlow-condensed-latin-600-normal-DepVgxBB.woff2","assets/cinzel-latin-700-normal-C-gK7hA8.woff","assets/cinzel-latin-700-normal-Dkw14w9r.woff2","assets/index-0YEFDkOB.css","assets/index-BmBr0ahb.js","crest.svg","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","models.glb","register.js","vale.png"]
// A waiting worker has already cached the full release. Only the title screen requests activation.
const release = '0.3.1'
self.addEventListener('message', (event) => {
  if (event.data === 'version') event.ports[0]?.postMessage(release)
  if (event.data === 'apply') event.waitUntil(self.skipWaiting())
})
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

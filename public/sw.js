// "Desligador" de service worker.
// Outro app que já rodou neste mesmo endereço (localhost:5174) deixou um service worker
// em /sw.js que servia a página antiga e deixava a tela branca. Quando o navegador procura
// atualização desse arquivo, recebe este aqui: ele apaga os caches, se desregistra e recarrega a página.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.map((k) => caches.delete(k)))
      await self.registration.unregister()
      const clients = await self.clients.matchAll({ type: 'window' })
      clients.forEach((c) => c.navigate(c.url))
    })(),
  )
})

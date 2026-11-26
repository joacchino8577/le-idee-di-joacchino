// =============================================================
// SERVICE WORKER: rende l'app installabile e veloce da riaprire.
// Strategia semplice e sicura: "prima la rete, poi la copia salvata".
// Così vedi sempre la versione più recente, ma l'app si apre anche
// con connessione debole. Le chiamate all'AI (/api) non vengono mai salvate.
// =============================================================

const CACHE = 'svuotafrigo-v1';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  // Cancella le cache delle versioni vecchie
  event.waitUntil(
    caches
      .keys()
      .then((nomi) => Promise.all(nomi.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const richiesta = event.request;
  const url = new URL(richiesta.url);

  // Ignoriamo: richieste non GET, altri siti, e le chiamate all'AI
  if (richiesta.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) {
    return;
  }

  event.respondWith(
    fetch(richiesta)
      .then((risposta) => {
        if (risposta.ok) {
          const copia = risposta.clone();
          caches.open(CACHE).then((cache) => cache.put(richiesta, copia));
        }
        return risposta;
      })
      .catch(async () => {
        const salvata = await caches.match(richiesta);
        if (salvata) return salvata;
        // Se si apre una pagina senza rete, mostriamo la home salvata
        if (richiesta.mode === 'navigate') return caches.match('/');
        return Response.error();
      }),
  );
});

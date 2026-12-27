// Deixa o diário abrir sem internet. Com internet, a versão do site sempre vem primeiro.
const PREFIXO = "21-dias-";
const CACHE = PREFIXO + "v1";
const ARQUIVOS = [
  "./", "estilo.css", "dias.js", "diario.js", "app.js", "favicon.svg", "manifest.webmanifest",
  "fontes/dm-serif-display-400.woff2", "fontes/manrope-400.woff2", "fontes/manrope-600.woff2",
  "fotos/livros.webp", "fotos/caderno.webp",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS.map((a) => new Request(a, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  // Outros projetos moram no mesmo endereço (zulaoh.github.io): só os caches do diário podem sair.
  e.waitUntil(caches.keys().then((nomes) => Promise.all(nomes.filter((n) => n.startsWith(PREFIXO) && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method === "GET" && new URL(e.request.url).origin === location.origin) e.respondWith(responder(e));
});

async function responder(e) {
  const cache = await caches.open(CACHE);
  const chave = e.request.mode === "navigate" ? "./" : e.request;
  try {
    // Sinal fraco também conta como sem internet.
    const resposta = await fetch(e.request, { signal: AbortSignal.timeout(4000) });
    if (resposta.ok) e.waitUntil(cache.put(chave, resposta.clone()));
    return resposta;
  } catch (erro) {
    const guardada = await cache.match(chave, { ignoreSearch: true });
    if (guardada) return guardada;
    throw erro;
  }
}

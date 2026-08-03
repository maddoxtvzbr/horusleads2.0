// Service worker mínimo do Horus Leads.
// Etapa 1: apenas registra o app como instalável (PWA).
// Estratégias de cache mais avançadas serão adicionadas conforme o app crescer.

const CACHE_NAME = "horus-leads-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  // Passthrough por enquanto — sem cache agressivo para evitar servir dados desatualizados
  // durante o desenvolvimento inicial.
});

// Pagine del funnel che vanno in produzione (16/12/2026). Federico: prima si completa e si pubblica /audit (con
// /audit/grazie), poi /video. Finché `video` è false la pagina /video esiste solo nelle anteprime
// (src/pagine-lavoro/video/index.astro, aggiunta da astro.config.mjs). Dalla sera del 16/12 il video è comunque già
// dentro /audit/grazie, con il form della Diagnosi.
// Quando /video è pronta: true, build e pubblicazione. Dalla sera del 16/12/2026 è pubblicata (Federico).
export const pubblicate = {
  video: true,
};

// Pagine del funnel che vanno in produzione (16/12/2026). Federico: prima si completa e si pubblica /audit (con
// /audit/grazie), poi /video. Finché `video` è false la pagina /video esiste solo nelle anteprime
// (src/pagine-lavoro/video/index.astro, aggiunta da astro.config.mjs) e /audit/grazie non mostra il rilancio verso il video.
// Quando /video è pronta: true, build e pubblicazione.
export const pubblicate = {
  video: false,
};

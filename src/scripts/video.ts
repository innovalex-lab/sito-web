// Video demo di Come funziona: parte da solo, senza audio, la prima volta che è visibile almeno per metà.
// Una volta sola, senza ripetizione: dopo la prima partenza l'osservatore si ferma, quindi se il visitatore mette
// in pausa o il video finisce non riparte da solo. Con movimento ridotto non parte: restano copertina e comandi.
// Il file si scarica solo alla partenza (preload="none"): sugli schermi stretti quello a 720p.

const video = document.querySelector<HTMLVideoElement>('[data-video-demo]');

if (video) {
  let partito = false;
  // Se il visitatore lo avvia da sé prima che sia visibile per metà, la partenza automatica non serve più
  video.addEventListener(
    'play',
    () => {
      partito = true;
      osserva?.disconnect();
    },
    { once: true },
  );

  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');
  const osserva =
    ridotto.matches || !('IntersectionObserver' in window)
      ? null
      : new IntersectionObserver(
          ([v]) => {
            if (!v.isIntersecting || v.intersectionRatio < 0.5 || partito) return;
            osserva!.disconnect();
            video.muted = true;
            // Se il browser rifiuta la partenza automatica restano copertina e comandi
            video.play().catch(() => {});
          },
          { threshold: 0.5 },
        );
  osserva?.observe(video);
}

// Video demo di Come funziona. Il video ha l'audio.
// - Parte da solo la prima volta che è visibile almeno per metà. I browser permettono la partenza automatica solo
//   senza audio: per questo parte muto e compare il pulsante "Attiva l'audio", che lo accende (e, se il video è
//   appena partito, lo riporta all'inizio).
// - Se è il visitatore ad avviarlo per primo con i comandi, parte già con l'audio.
// - Una volta sola, senza ripetizione: dopo la prima partenza l'osservatore si ferma, quindi se il visitatore mette
//   in pausa o il video finisce non riparte da solo. Con movimento ridotto non parte: restano copertina e comandi.
// - Il file si scarica solo alla partenza (preload="none"): sugli schermi stretti quello a 720p.

const video = document.querySelector<HTMLVideoElement>('[data-video-demo]');
const pulsante = document.querySelector<HTMLButtonElement>('[data-video-audio]');

if (video) {
  let partito = false;

  // Il pulsante si vede finché il video è avviato e ancora muto
  const aggiorna = () => {
    if (pulsante) pulsante.hidden = !video.muted || video.ended || (video.paused && video.currentTime === 0);
  };
  for (const e of ['play', 'pause', 'ended', 'volumechange']) video.addEventListener(e, aggiorna);

  pulsante?.addEventListener('click', () => {
    video.muted = false;
    // Appena partito: si ricomincia dall'inizio, così l'audio si sente dal principio
    if (video.currentTime < 20) video.currentTime = 0;
    video.play().catch(() => {});
  });

  video.addEventListener('play', () => {
    // Prima partenza voluta dal visitatore (un suo gesto): si sente subito
    if (!partito && navigator.userActivation?.isActive) video.muted = false;
    partito = true;
    osserva?.disconnect();
  });

  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');
  const osserva =
    ridotto.matches || !('IntersectionObserver' in window)
      ? null
      : new IntersectionObserver(
          ([v]) => {
            if (!v.isIntersecting || v.intersectionRatio < 0.5 || partito) return;
            osserva!.disconnect();
            partito = true;
            video.muted = true;
            // Se il browser rifiuta la partenza automatica restano copertina e comandi
            video.play().catch(() => {});
          },
          { threshold: 0.5 },
        );
  osserva?.observe(video);

  // "Guarda come funziona (2 min)" nella prima schermata: la pagina scende al video (è un'ancora) e il video parte
  // con l'audio, perché il clic è un gesto del visitatore. Se il browser rifiuta l'audio, parte muto con il pulsante.
  document.querySelectorAll('[data-guarda-video]').forEach((a) =>
    a.addEventListener('click', () => {
      partito = true;
      osserva?.disconnect();
      video.muted = false;
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    }),
  );
}

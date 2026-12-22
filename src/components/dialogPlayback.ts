// A pending play() rejection must never restart a closed or superseded film.
let active: (() => void) | undefined;

export function dialogPlayback(modal: HTMLDialogElement, video: HTMLVideoElement) {
  let generation = 0;

  function reset() {
    generation++;
    if (active === dismiss) active = undefined;
    video.pause();
    video.currentTime = 0;
  }

  function dismiss() {
    reset();
    modal.close();
  }

  function play(failed: () => void) {
    if (active && active !== dismiss) active();
    active = dismiss;
    const attempt = ++generation;
    const current = () => attempt === generation && modal.open;
    const onError = (error: DOMException) => {
      if (current() && error.name !== 'AbortError') failed();
    };

    // Invoke play synchronously while the click still carries user activation.
    video.play().catch((error: DOMException) => {
      if (!current()) return;
      if (error.name === 'NotAllowedError' && !video.muted) {
        video.muted = true;
        video.play().catch(onError);
      } else {
        onError(error);
      }
    });
  }

  modal.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss();
  });
  window.addEventListener('pagehide', () => { if (modal.open) dismiss(); });
  return { play, reset, dismiss };
}

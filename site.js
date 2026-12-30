const watchLink = document.querySelector('[data-watch-film]');
const film = document.querySelector('#prism-film');
const playbackMessage = document.querySelector('#playback-message');

watchLink.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  film.focus({ preventScroll: true });
  playbackMessage.hidden = true;
  film.play().catch(() => {
    playbackMessage.hidden = film.error === null && !film.paused;
  });
});

film.addEventListener('playing', () => { playbackMessage.hidden = true; });
film.querySelector('source').addEventListener('error', () => { playbackMessage.hidden = false; });

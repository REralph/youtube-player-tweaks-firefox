// Thumbnail hover previews: always play with sound.
// YouTube starts every hover preview muted. Both round buttons (volume and CC)
// are hidden by player.css, so this presses YouTube's own hidden volume button
// whenever the preview under the mouse is muted. Previews that YouTube gives no volume button
// stay silent: YouTube mutes those again straight away.
(() => {
  if (window.top !== window) return;            // main page only, not embeds
  if (window.__ytptPreviewSound) return;
  window.__ytptPreviewSound = true;

  const CHECK_MS = 250;   // how often to look
  const REST_MS = 1000;   // wait after a press, so a press is never undone by the next one
  let mutedChecks = 0;    // must be muted twice in a row (waits out start-up flicker)
  let restUntil = 0;

  function tick() {
    const preview = document.querySelector('ytd-video-preview');
    const video = preview && preview.querySelector('video');
    const btn = preview && preview.querySelector('yt-mute-toggle-button button');
    // Only while the mouse is on it: sponsored cards can play by themselves.
    const hovered = video && preview.matches(':hover');

    if (!hovered || !btn || !video.muted) { mutedChecks = 0; return; }
    if (Date.now() < restUntil) return;
    if (++mutedChecks < 2) return;

    btn.click();
    mutedChecks = 0;
    restUntil = Date.now() + REST_MS;
  }

  setInterval(tick, CHECK_MS);
})();

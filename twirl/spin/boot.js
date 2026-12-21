// Runs inside the copied drawing engine. Plays the part of the app:
// once the engine is ready, it opens the snail in view-only mode.
window.Twirl = {
  postMessage(text) {
    const m = JSON.parse(text);
    if (m.t !== 'ready') return;
    fetch('snail.json').then(r => r.json()).then(d => {
      window.studio.open(d, { demo: true, yaw: 0.25, pro: true, pad: 1.22 });
      parent.postMessage('twirl-spin-ready', '*');
    });
  }
};

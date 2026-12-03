// Registers the service worker so the site works offline after the first visit.
// Include with data-root pointing at the site root, e.g. data-root="../../../".
(function () {
  if (!("serviceWorker" in navigator)) return;
  const script = document.currentScript;
  const root = (script && script.dataset.root) || "./";
  const status = document.getElementById("offline-status");

  window.addEventListener("load", () => {
    navigator.serviceWorker.register(root + "sw.js", { scope: root }).catch(() => {});
    navigator.serviceWorker.ready.then(() => {
      if (status) status.textContent = "✓ Saved for offline use";
    });
  });

  function updateOnline() {
    if (status && !navigator.onLine) status.textContent = "Offline: using saved copy";
  }
  window.addEventListener("offline", updateOnline);
  window.addEventListener("online", () => {
    if (status) status.textContent = "✓ Saved for offline use";
  });
  updateOnline();
})();

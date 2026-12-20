/* Jubilant Robots — "Install app" button + offline support.
   Used by both the website and the Website Studio.
   Any element with the attribute data-install becomes an install button.
   Buttons stay hidden where installing isn't possible (e.g. inside a preview frame). */
(() => {
  const buttons = () => document.querySelectorAll("[data-install]");
  const show = (on) => buttons().forEach((b) => (b.hidden = !on));
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let deferred = null;

  show(false);
  if (standalone) return; // already installed and opened as an app

  // Offline support (needs https, e.g. GitHub Pages)
  if ("serviceWorker" in navigator && window.isSecureContext) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  // Android / Chrome / Edge: the browser tells us when the app can be installed
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    show(true);
  });
  window.addEventListener("appinstalled", () => { deferred = null; show(false); });

  // iPhone / iPad: no automatic prompt, so show the steps instead
  const canIOS = isIOS && window.isSecureContext && window.top === window.self;
  if (canIOS) show(true);

  const help = () => {
    let box = document.getElementById("installHelp");
    if (!box) {
      box = document.createElement("div");
      box.id = "installHelp";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-label", "How to install the app");
      box.innerHTML =
        '<div class="ih-card"><b>Install the app on your iPhone</b>' +
        "<ol><li>Tap the <b>Share</b> button (the square with an arrow ↑) in Safari.</li>" +
        "<li>Scroll down and tap <b>Add to Home Screen</b>.</li>" +
        "<li>Tap <b>Add</b>. The app icon appears on your home screen.</li></ol>" +
        '<button type="button" class="ih-close">Got it</button></div>';
      const css = document.createElement("style");
      css.textContent =
        "#installHelp{position:fixed;inset:0;z-index:999;display:grid;place-items:end center;padding:16px;background:rgba(0,0,0,.45)}" +
        "#installHelp .ih-card{background:#fff;color:#0f1f2e;border-radius:20px;padding:22px;max-width:420px;width:100%;font:16px/1.5 Inter,system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.3)}" +
        "#installHelp ol{margin:10px 0 16px;padding-left:20px;display:grid;gap:6px}" +
        "#installHelp .ih-close{width:100%;min-height:46px;border:0;border-radius:12px;background:#0d9488;color:#fff;font-weight:600;font-size:16px;cursor:pointer}";
      document.head.appendChild(css);
      document.body.appendChild(box);
      box.addEventListener("click", (e) => { if (e.target === box || e.target.closest(".ih-close")) box.hidden = true; });
    }
    box.hidden = false;
    box.querySelector(".ih-close").focus();
  };

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-install]");
    if (!btn) return;
    e.preventDefault();
    if (deferred) {
      deferred.prompt();
      const { outcome } = await deferred.userChoice;
      deferred = null;
      if (outcome === "accepted") show(false);
    } else if (canIOS) {
      help();
    }
  });
})();

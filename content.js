(function () {
  "use strict";

  const hostname = location.hostname;

  function applyDarkMode(enabled) {
    document.documentElement.setAttribute(
      "data-dark-mode",
      enabled ? "on" : "off"
    );
  }

  chrome.storage.sync.get(
    { enabled: true, whitelist: [] },
    function (settings) {
      const isWhitelisted = settings.whitelist.some(function (domain) {
        return hostname === domain || hostname.endsWith("." + domain);
      });
      applyDarkMode(settings.enabled && !isWhitelisted);
    }
  );

  chrome.storage.onChanged.addListener(function (changes, area) {
    if (area !== "sync") return;

    chrome.storage.sync.get(
      { enabled: true, whitelist: [] },
      function (settings) {
        const isWhitelisted = settings.whitelist.some(function (domain) {
          return hostname === domain || hostname.endsWith("." + domain);
        });
        applyDarkMode(settings.enabled && !isWhitelisted);
      }
    );
  });
})();

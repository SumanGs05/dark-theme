(function () {
  "use strict";

  var toggleGlobal = document.getElementById("toggle-global");
  var toggleWhitelist = document.getElementById("toggle-whitelist");
  var statusBadge = document.getElementById("status-badge");
  var domainLabel = document.getElementById("current-domain");

  var currentHostname = "";

  function updateBadge(globalOn, whitelisted) {
    var active = globalOn && !whitelisted;
    statusBadge.textContent = active ? "ON" : "OFF";
    statusBadge.className = active ? "badge badge-on" : "badge badge-off";
  }

  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    if (!tabs[0] || !tabs[0].url) return;

    try {
      var url = new URL(tabs[0].url);
      currentHostname = url.hostname;
      domainLabel.textContent = currentHostname;
    } catch (e) {
      domainLabel.textContent = "N/A";
    }

    chrome.storage.sync.get(
      { enabled: true, whitelist: [] },
      function (settings) {
        toggleGlobal.checked = settings.enabled;

        var isWhitelisted = settings.whitelist.indexOf(currentHostname) !== -1;
        toggleWhitelist.checked = isWhitelisted;

        updateBadge(settings.enabled, isWhitelisted);
      }
    );
  });

  toggleGlobal.addEventListener("change", function () {
    var newValue = toggleGlobal.checked;
    chrome.storage.sync.set({ enabled: newValue }, function () {
      updateBadge(newValue, toggleWhitelist.checked);
    });
  });

  toggleWhitelist.addEventListener("change", function () {
    chrome.storage.sync.get({ whitelist: [] }, function (settings) {
      var list = settings.whitelist.slice();
      var idx = list.indexOf(currentHostname);

      if (toggleWhitelist.checked && idx === -1) {
        list.push(currentHostname);
      } else if (!toggleWhitelist.checked && idx !== -1) {
        list.splice(idx, 1);
      }

      chrome.storage.sync.set({ whitelist: list }, function () {
        updateBadge(toggleGlobal.checked, toggleWhitelist.checked);
      });
    });
  });
})();

chrome.runtime.onInstalled.addListener(function () {
  chrome.storage.sync.get({ enabled: true, whitelist: [] }, function (data) {
    chrome.storage.sync.set({
      enabled: data.enabled !== undefined ? data.enabled : true,
      whitelist: data.whitelist || [],
    });
  });
});

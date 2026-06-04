(function initPopup() {
  "use strict";

  var statusEl = document.getElementById("status");
  var detailsEl = document.getElementById("details");
  var actionsEl = document.getElementById("actions");
  var siteSlugEl = document.getElementById("siteSlug");
  var siteIdEl = document.getElementById("siteId");
  var orderIdEl = document.getElementById("orderId");
  var openDebugButton = document.getElementById("openDebug");
  var currentDebugUrl = null;

  function setUnsupported(message) {
    currentDebugUrl = null;
    statusEl.textContent = message;
    detailsEl.hidden = true;
    actionsEl.hidden = true;
  }

  function setSupported(parsedUrl) {
    currentDebugUrl = parsedUrl.debugUrl;
    statusEl.textContent = "Order page detected.";
    siteSlugEl.textContent = parsedUrl.siteSlug;
    siteIdEl.textContent = parsedUrl.siteId;
    orderIdEl.textContent = parsedUrl.orderId;
    detailsEl.hidden = false;
    actionsEl.hidden = false;
  }

  function getCurrentTab() {
    return chrome.tabs.query({
      active: true,
      currentWindow: true
    }).then(function onTabs(tabs) {
      return tabs[0];
    });
  }

  openDebugButton.addEventListener("click", function openDebugTab() {
    if (currentDebugUrl) {
      chrome.tabs.create({ url: currentDebugUrl });
    }
  });

  getCurrentTab().then(
    function onCurrentTab(tab) {
      if (!tab || !tab.url) {
        setUnsupported("Could not read the current tab URL.");
        return;
      }

      var parsedUrl = globalThis.WixOrderDebug.parseWixOrderUrl(tab.url);
      if (!parsedUrl.supported) {
        setUnsupported("No supported Wix order page detected.");
        return;
      }

      setSupported(parsedUrl);
    },
    function onCurrentTabFailure() {
      setUnsupported("Could not inspect the current tab.");
    }
  );
})();

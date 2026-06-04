(function initWixOrderDebugOverlay() {
  "use strict";

  var ROOT_ID = "wix-ecom-backoffice-root";
  var routeChangeEventName = "wix-order-debug-route-change";
  var currentDebugUrl = null;
  var routeHooksInstalled = false;

  function getParser() {
    return globalThis.WixOrderDebug && globalThis.WixOrderDebug.parseWixOrderUrl;
  }

  function removeRoot() {
    var existingRoot = document.getElementById(ROOT_ID);
    if (existingRoot) {
      existingRoot.remove();
    }
    currentDebugUrl = null;
  }

  function createRoot() {
    var host = document.createElement("div");
    host.id = ROOT_ID;
    var avatarUrl = chrome.runtime.getURL("assets/hindus.jpeg");

    var shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = [
      "<style>",
      ":host {",
      "  all: initial;",
      "  position: fixed;",
      "  right: 20px;",
      "  bottom: 20px;",
      "  z-index: 2147483647;",
      "  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;",
      "}",
      ".panel {",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "}",
      "button {",
      "  width: 75px;",
      "  height: 98px;",
      "  padding: 0;",
      "  border: 0;",
      "  border-radius: 50%;",
      "  cursor: pointer;",
      "  background: transparent;",
      "  box-shadow: none;",
      "  outline: 0;",
      "  overflow: hidden;",
      "  appearance: none;",
      "}",
      "img {",
      "  display: block;",
      "  width: 100%;",
      "  height: 100%;",
      "  object-fit: cover;",
      "}",
      "</style>",
      "<div class='panel' aria-label='Datta Phuge'>",
      "  <button class='open' type='button' title='Datta Phuge' aria-label='Datta Phuge'>",
      "    <img alt='' src='" + avatarUrl + "'>",
      "  </button>",
      "</div>"
    ].join("");

    shadow.querySelector(".open").addEventListener("click", function openDebugLink() {
      if (currentDebugUrl) {
        window.open(currentDebugUrl, "_blank", "noopener,noreferrer");
      }
    });

    document.documentElement.appendChild(host);
    return host;
  }

  function updateOverlay() {
    var parseWixOrderUrl = getParser();
    if (!parseWixOrderUrl) {
      removeRoot();
      return;
    }

    var parsed = parseWixOrderUrl(window.location.href);
    if (!parsed.supported) {
      removeRoot();
      return;
    }

    currentDebugUrl = parsed.debugUrl;

    if (!document.getElementById(ROOT_ID)) {
      createRoot();
    }
  }

  function installRouteHooks() {
    if (routeHooksInstalled) {
      return;
    }

    routeHooksInstalled = true;

    var originalPushState = history.pushState;
    var originalReplaceState = history.replaceState;

    history.pushState = function pushStateWithEvent() {
      var result = originalPushState.apply(this, arguments);
      window.dispatchEvent(new Event(routeChangeEventName));
      return result;
    };

    history.replaceState = function replaceStateWithEvent() {
      var result = originalReplaceState.apply(this, arguments);
      window.dispatchEvent(new Event(routeChangeEventName));
      return result;
    };

    window.addEventListener("popstate", updateOverlay);
    window.addEventListener(routeChangeEventName, updateOverlay);
  }

  installRouteHooks();
  updateOverlay();
  setInterval(updateOverlay, 1500);
})();

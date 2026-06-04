(function exposeUrlParser(globalScope) {
  "use strict";

  var SUPPORTED_HOST_RE = /^([a-z0-9-]+)\.manage\.wix\.com$/i;
  var UUID_RE = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
  var ORDER_PATH_RE = new RegExp(
    "^/dashboard/(" + UUID_RE + ")/ecom-platform/order-details/(" + UUID_RE + ")/?$",
    "i"
  );
  var DEBUG_BASE_URL = "https://bo.wix.com/wow/ep-backoffice";

  function buildDebugUrl(siteId, orderId) {
    var debugUrl = new URL(DEBUG_BASE_URL);
    debugUrl.searchParams.set("msid", siteId);
    debugUrl.searchParams.set("orderId", orderId);
    return debugUrl.toString();
  }

  function unsupported(reason) {
    return {
      supported: false,
      reason: reason
    };
  }

  function parseWixOrderUrl(rawUrl) {
    var url;

    try {
      url = new URL(rawUrl);
    } catch (error) {
      return unsupported("invalid-url");
    }

    if (url.protocol !== "https:") {
      return unsupported("unsupported-protocol");
    }

    var hostMatch = url.hostname.match(SUPPORTED_HOST_RE);
    if (!hostMatch) {
      return unsupported("unsupported-host");
    }

    var pathMatch = url.pathname.match(ORDER_PATH_RE);
    if (!pathMatch) {
      return unsupported("unsupported-path");
    }

    var siteId = pathMatch[1];
    var orderId = pathMatch[2];

    return {
      supported: true,
      siteSlug: hostMatch[1],
      siteId: siteId,
      orderId: orderId,
      debugUrl: buildDebugUrl(siteId, orderId)
    };
  }

  var api = {
    parseWixOrderUrl: parseWixOrderUrl,
    buildDebugUrl: buildDebugUrl
  };

  globalScope.WixOrderDebug = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);

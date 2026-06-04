const assert = require("node:assert/strict");
const { parseWixOrderUrl, buildDebugUrl } = require("../src/shared/urlParser");

const siteId = "39b4c1a8-f1b5-49c2-962e-20fddf4ca546";
const orderId = "a4944356-034c-4fe0-beea-c522e6ca4bab";
const supportedUrl =
  `https://qatestart-editorder.manage.wix.com/dashboard/${siteId}/ecom-platform/order-details/${orderId}`;

const parsed = parseWixOrderUrl(supportedUrl);
assert.equal(parsed.supported, true);
assert.equal(parsed.siteSlug, "qatestart-editorder");
assert.equal(parsed.siteId, siteId);
assert.equal(parsed.orderId, orderId);
assert.equal(
  parsed.debugUrl,
  `https://bo.wix.com/wow/ep-backoffice?msid=${siteId}&orderId=${orderId}`
);

assert.equal(parseWixOrderUrl(`${supportedUrl}/`).supported, true);
assert.equal(parseWixOrderUrl("https://google.com").supported, false);
assert.equal(
  parseWixOrderUrl(`https://qatestart-editorder.manage.wix.com/dashboard/${siteId}`).supported,
  false
);
assert.equal(
  parseWixOrderUrl("https://qatestart-editorder.manage.wix.com/dashboard/not-a-uuid/ecom-platform/order-details/not-a-uuid").supported,
  false
);
assert.equal(
  buildDebugUrl(siteId, orderId),
  `https://bo.wix.com/wow/ep-backoffice?msid=${siteId}&orderId=${orderId}`
);

console.log("urlParser tests passed");

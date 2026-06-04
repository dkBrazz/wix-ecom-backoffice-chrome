# Wix Ecom Backoffice

Chrome extension that detects Wix dashboard order-detail pages and prepares an internal backoffice link.

## Supported URL

```text
https://<site-slug>.manage.wix.com/dashboard/<site-id>/ecom-platform/order-details/<order-id>
```

The extension builds:

```text
https://bo.wix.com/wow/ep-backoffice?msid=<site-id>&orderId=<order-id>
```

## Install Locally

1. Open `chrome://extensions`.
2. Enable `Developer mode`.
3. Click `Load unpacked`.
4. Select this extension folder.

## Test Parser

```sh
node test/urlParser.test.js
```

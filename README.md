# flashnetworks-web

The Flash Networks public site, rebuilt on the [Flash design system](https://github.com/jacobswain/flash-design-system) and served by GitHub Pages. It replaces both the Squarespace clone in `flashnetworks-site` and the `tsf` draft (flash-networks.fly.dev), and leads with the three services: **Robot Radio**, **Easy Traffic** and **Easy Stream**, followed by the News, Sports and Weather Flash networks.

## Pages

| URL | File |
|---|---|
| `/` | `index.html`: hero, services, numbers, networks, why stations choose us, contact CTA |
| `/robot-radio/` | `robot-radio/index.html` |
| `/easy-traffic/` | `easy-traffic/index.html` |
| `/easy-stream/` | `easy-stream/index.html` |
| `/contact/` | `contact/index.html`: details and a form that opens the visitor's email app |
| any other | `404.html` |

## How it's built

The HTML is generated from the design system's React marketing components (`MarketingHeader`, `Hero`, `ProductShowcase`, `FeatureGrid`, `StatBand`, `CtaBand`, `ContactBlock`, `SiteFooter`, the form fields) and committed. GitHub Pages serves the files as is: no build step runs on GitHub, and there is no React in the browser.

- **Copy:** `tools/content.mjs` (every word on the site).
- **Layout:** `tools/render.jsx`.
- **Design system CSS:** `assets/css/flash-<version>.css`, vendored from the design system's `dist/static/flash.css`. Don't edit it; rebuild instead.
- **Site CSS:** `assets/css/site.css`, a few layout rules using only `--fl-*` tokens.
- **Wordmark:** `tools/wordmark.mjs`, the vector logo from the affiliate portal, inlined so CSS can color it.
- **Behavior:** `assets/js/site.js`: header scroll state, the mobile menu dialog, the contact form's mailto hand-off.

## Rebuild after editing

```sh
# once: a built design-system checkout next to this repo
git clone https://github.com/jacobswain/flash-design-system ../flash-design-system
(cd ../flash-design-system && npm ci && npm run build)

npm install
npm run build          # for the github.io preview URL
npm run build:domain   # once www.flashnetworks.net points here (only changes 404.html's base)
npm run serve          # http://localhost:8000
```

Commit the regenerated HTML.

## Going live on www.flashnetworks.net

The domain is still served by `jacobswain/flashnetworks-site`. To switch:

1. Run `npm run build:domain`, add a `CNAME` file containing `www.flashnetworks.net`, commit and push.
2. Remove the custom domain from `flashnetworks-site` (Settings, Pages), then add it here.

DNS does not change: it already points `www` at GitHub Pages.

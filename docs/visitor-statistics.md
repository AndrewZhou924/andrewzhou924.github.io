# Visitor statistics

The shared page layout supports a compact MapMyVisitors image widget. Its public
statistics page provides the provider's date ranges, traffic history, and geographic
breakdown. The old ClustrMaps configuration in the excluded backup page is not used.

## Connect this website

1. Open https://mapmyvisitors.com/add and create a **map** widget for
   `https://andrewzhou924.github.io/`.
2. Copy the generated **image embed**. Put its HTTPS `<img src>` value into
   `image_url` and its `<a href>` value into `stats_url` in
   `_data/visitor_map.yml`. No password, account token, or private API key belongs
   in this repository. The image URL must be `https://mapmyvisitors.com/map.png`
   with the generated `d` parameter; the report link is `/web/<site-id>`.
3. Keep the image's background white when configuring the widget. The site's
   existing dark-mode filter adjusts it without requesting a second counting image.
4. Review locally. Publishing is a separate action: after deployment, load one
   canonical website page and confirm both the successful image request and the
   corresponding visit on **this website's** statistics page.

The widget was registered on **2026-12-09** for
`https://andrewzhou924.github.io/`. The generated image embed is configured in
`_data/visitor_map.yml`; its public report is
[Visitor Traffic for andrewzhou924.github.io](https://mapmyvisitors.com/web/1c9z2).
The report's heading was checked against the canonical website URL. Its initial
total was zero before image checks. Three provider-side preview requests compared
image sizes and map contrast; the selected embed loads at 440 × 228 pixels. These
are installation checks, not evidence of live website visits. The report then
showed three total pageviews, all from those checks.

The widget shows **total pageviews**, with a white ocean, grey-blue land, and dark
text. The image is rendered at up to 414 CSS pixels inside the card, and uses the
same dark-mode filter as the site's paper figures. The native 440-pixel image keeps
the provider's counter text readable; a larger raster downscales that text too far.
The reserved canvas matches the returned image's aspect ratio.

The integration was **deployed on 2026-12-09**, starting with commit `5a165c8`.
GitHub Pages build and deployment run `48178176885` completed successfully. Live
Chrome checks confirmed a successful counting-image response from the canonical
website and an increase in the provider's live total from the three installation
checks. Theme changes did not request the counting image again.

Localhost continues to display a design preview with no invented counts or
geographic dots and no tracking requests, even with the real embed configured.
Historical website traffic is not imported.

## Local validation on 2026-12-09

The production Jekyll build, JavaScript syntax check, and whitespace check passed.
All 35 browser checks passed, covering the homepage and publication archive at
320, 390, 1024, and 1440 pixels in both themes, plus configured-image rendering,
host/environment restrictions, privacy opt-outs, duplicate initialization, and
failed or delayed requests. The browser checks replayed the already-loaded image
locally instead of contacting MapMyVisitors. Light and dark screenshots were also
visually reviewed. Recheck canonical-site counting after future integration changes.

## Counting and appearance

- Included on every page using the shared layout, unless `analytics: false` is set.
- Only a production build served from the exact HTTPS `site.url` can contact the
  counter. Local previews, other hosts, and empty/invalid configuration never do.
- The counting image loads immediately at low priority, even below the fold. It
  loads once per document; there is no polling, automatic retry, or reload on theme
  changes. Browser history restoration reuses the existing image.
- The browser's Do Not Track and Global Privacy Control signals suppress the widget.
- A failed/slow request shows a text fallback and a link to the report, never zero
  or a fabricated total. Actual displayed counts and dates come from the provider.
- This is a site-level map/count, not a replacement for detailed per-page analytics.
  Referrers use `strict-origin-when-cross-origin`; full query strings are not sent.
  Ad blockers, privacy settings, bots, and caching can affect measured totals.

MapMyVisitors receives the request's IP address and browser information, uses the
IP to estimate location, and stores visitor data according to its policy. Locations
are approximate. This implementation sends no names, email addresses, or API keys.

## Sources checked on 2026-12-08

- Image embed and shared-layout counting:
  https://mapmyvisitors.com/learn/tools/add-visitor-map-html/
- Widget creation and verification:
  https://mapmyvisitors.com/learn/tools/add-a-visitor-map-widget/
- Request-driven counting and image caching:
  https://mapmyvisitors.com/learn/questions/how-often-does-a-visitor-map-update/
- Data handling: https://mapmyvisitors.com/b/policy
- Decorative local-preview land outline: Natural Earth 1:110m land, public domain.
  https://www.naturalearthdata.com/about/terms-of-use/
  https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson

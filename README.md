# tonyckc.github.io

GitHub Pages publishes the root of the `tonyckc-patch-56` branch.

The visitor map is configured by `visitor-map-link` and `visitor-map-image`
in `index.html`. `js/visitor-map.js` shows its link only after the map image
loads; a failed request or an eight-second timeout displays an unavailable
message instead. The original ClustrMaps identifiers are preserved so the
widget can recover if its service returns.

On 2026-11-11, both Google and Cloudflare public DNS returned `127.0.0.1`
for `clustrmaps.com`, and HTTPS connections failed. This is an external
service outage; the fallback does not restore visitor statistics. Migrating
to another provider requires that provider's own widget URL and site ID.

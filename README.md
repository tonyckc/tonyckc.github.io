# tonyckc.github.io

GitHub Pages publishes the root of the `tonyckc-patch-56` branch.

The visitor globe uses the owner's MapMyVisitors embed code in `index.html`
(`mmvst_globe`). Keep this ID unchanged: the provider uses it to insert its
globe. The wrapper constrains the globe to 251 pixels and uses HTTPS.

`js/visitor-map.js` reveals the widget once the provider has inserted the
globe and links it to the verified public profile at
https://mapmyvisitors.com/web/1c9ez. The globe and the text link open that
profile in a new tab. Script failures or an eight-second timeout display
an unavailable message; a late successful response can still reveal the
widget. The text link remains available if the widget cannot load.

On 2026-11-11, both Google and Cloudflare public DNS returned `127.0.0.1`
for `clustrmaps.com`, and HTTPS connections failed. The old widget has been
replaced with MapMyVisitors. Statistics belong to the new provider; the old
ClustrMaps history has not been migrated.

The working widget identifier comes from the owner dashboard’s Customize
page (`/profile/1c9ez/widget/customize`). On 2026-11-11, its identifier was
verified against the globe data endpoint, which returned valid JSONP for
profile `1c9ez`. The separate Globe Code page generated a different, invalid
identifier: its data request returned HTML and the map image endpoint showed
“Incorrect map code”. Preserve the verified identifier when updating the embed.

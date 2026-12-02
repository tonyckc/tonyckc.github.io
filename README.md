# Kecheng Chen’s academic homepage

Static HTML and CSS for <https://tonyckc.github.io/>. The layout follows the compact academic style of [Shiqi Wang’s homepage](https://www.cs.cityu.edu.hk/~shiqwang/).

- `index.html`: biography, publications, academic services, honors, and contact details.
- `css/academic.css`: responsive layout and typography.
- `css/basketball.css` and `js/basketball.js`: inline SVG basketball animation between the profile and biography. Includes pause/replay controls, reduced-motion support, and offscreen/background pausing.
- `images/`: existing portrait and publication figures.
- `js/visitor-map.js`: existing visitor-map loading and fallback behavior.

No build step or package installation is required. Preview from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. Main content and links work without JavaScript.

GitHub Pages currently publishes the repository root on `tonyckc-patch-56`, not `main`. Preserve this source unless deliberately changing the Pages configuration. Older assets are retained to avoid breaking existing public URLs.

## Visitor map maintenance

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

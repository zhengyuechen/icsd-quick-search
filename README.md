# Quick Search for ICSD

A tiny Chrome extension that turns an ICSD link into a **one-click composition search**.
Open ICSD with `#elements=La O I` in the URL and the extension fills the **Composition**
and **Number of Elements** fields and clicks **Run Query** for you.

Useful because the ICSD basic search is a session-based JSF app whose search **cannot be
deep-linked** by URL alone — so a plain link can't run a search. This extension bridges that
gap: any page can hand ICSD a composition through the URL hash, and the search just runs.

## Install

**From the Chrome Web Store:** _link pending review._

**Unpacked (development, or before the store listing is live):**

1. Open `chrome://extensions/`
2. Turn on **Developer mode** (top-right)
3. Click **Load unpacked** and select this folder
4. Visit any `icsd.fiz-karlsruhe.de` page — the extension is now active

## Usage

Link to ICSD with the elements in the URL hash, space-separated (URL-encoded):

```html
<a href="https://icsd.fiz-karlsruhe.de/search/basic.xhtml#elements=Tb%20O%20I" target="_blank">
  Search ICSD for TbOI
</a>
```

Or open it from JavaScript:

```javascript
function searchICSD(elements) {
  // elements: "Tb O I" or ["Tb", "O", "I"]
  if (Array.isArray(elements)) elements = elements.join(" ");
  window.open(
    "https://icsd.fiz-karlsruhe.de/search/basic.xhtml#elements=" + encodeURIComponent(elements)
  );
}
```

The hash accepts either `La%20O%20I` (encoded spaces) or `La+O+I`.

## How it works

1. A page opens ICSD with `#elements=La O I` in the URL hash.
2. The content script reads the hash on page load (retrying up to 15 s for the slow JSF render).
3. It locates the **Composition** and **Number of Elements** inputs by their labels — resolving
   JSF `<label for>` wrappers down to the real `<input>` — fills them, and clicks **Run Query**.
4. The hash is cleared so a refresh won't re-run the search.

With no `#elements=` in the URL, the extension does nothing — normal ICSD use is unaffected.

## Requirements

You must have access to ICSD (institutional IP or credentials) and be logged in; the extension
only automates the search form, it does not provide or bypass access.

## Permissions & privacy

- Runs **only** on `icsd.fiz-karlsruhe.de` / `icsd.products.fiz-karlsruhe.de` (declared content-script matches).
- Requests **no** extra permissions, and reads **no** browsing data outside those pages.
- Collects, stores, and transmits **nothing** — all it does is fill a form and click a button.

## Development

Zero build step — plain Manifest V3 with a single content script:

```
manifest.json   # MV3 manifest, content-script registration
content.js       # hash parser + label-based field filler + submit
icon.png         # 48×48 (a 128×128 is still needed for the store listing — see below)
```

Edit and reload from `chrome://extensions/`. To package for the store, zip the folder
contents (not the parent folder).

> **Before submitting to the Chrome Web Store:** provide a **128×128** icon (the store
> requires it; 16/32/128 are also recommended in the manifest). The bundled `icon.png` is
> only 48×48.

## License

MIT — see [LICENSE](LICENSE).

---

*ICSD is a registered trademark of FIZ Karlsruhe. This is an independent, unaffiliated tool
that automates the public search form; it is not endorsed by or associated with FIZ Karlsruhe.*

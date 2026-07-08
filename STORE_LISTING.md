# Chrome Web Store submission — paste-ready copy

Not part of the extension; a reference for filling the developer-dashboard fields.
Upload package: `quick-search-for-icsd-v1.0.0.zip` (rebuild with
`zip quick-search-for-icsd-v1.0.0.zip manifest.json content.js icon16.png icon32.png icon48.png icon128.png`).

## Listing fields

- **Name:** Quick Search for ICSD
- **Summary (≤132):** One-click composition search on ICSD — open an ICSD link with `#elements=La O I` and it fills the form and runs the query.
- **Category:** Productivity
- **Language:** English
- **Visibility:** Unlisted (install by link) if this is mainly for the lab; Public if you want it discoverable.

### Detailed description

```
Quick Search for ICSD turns a chemical composition into a one-click search on the
Inorganic Crystal Structure Database (ICSD).

ICSD's basic search runs as a session-based web app, so a plain URL can't launch a
search. This extension bridges that: open an ICSD page with the elements in the URL
hash — for example

  https://icsd.fiz-karlsruhe.de/search/basic.xhtml#elements=Tb%20O%20I

— and it fills the Composition and Number of Elements fields and clicks Run Query for
you. With no #elements= in the URL it does nothing, so normal ICSD use is unaffected.

Handy for linking straight to an ICSD composition search from a lab notebook, a
spreadsheet, or any internal page.

Requirements: you must have your own ICSD access (institutional IP or credentials) and
be logged in. This extension only automates the public search form — it does not provide
or bypass access.

Privacy: runs only on icsd.fiz-karlsruhe.de / icsd.products.fiz-karlsruhe.de, requests no
extra permissions, makes no network calls, and collects or transmits nothing.

Independent, unaffiliated tool. ICSD is a registered trademark of FIZ Karlsruhe.
```

## Privacy / data-use (certification tab)

- **Single purpose:** Auto-fill and submit the ICSD basic-search form from a composition passed in the page URL hash.
- **Permission justification — host access** (`*://icsd.fiz-karlsruhe.de/*`, `*://icsd.products.fiz-karlsruhe.de/*`): a content script reads the page's `#elements=` hash and fills the Composition + Number of Elements fields, then clicks Run Query. It runs only on these ICSD domains and accesses no other site.
- **No other permissions requested** (no `permissions`, no `tabs`, no storage, no remote code).
- **Data collection:** none. Declare "does not collect user data"; check that data is not sold/transferred and not used for unrelated purposes or creditworthiness.
- **Privacy policy URL:** generally not required because no user data is handled. If the dashboard forces one, a one-line page stating "This extension collects no data" suffices.

## Notes for the reviewer (paste into "Notes to reviewer")

```
ICSD is a subscription/IP-gated database, so the search cannot be exercised without an
institutional login the reviewer may not have. The extension's full behavior is visible
in content.js and is simple:

1. On an ICSD page it reads the URL hash `#elements=<space-separated elements>`.
2. It fills the "Composition" and "Number of Elements" fields (matched by their labels).
3. It clicks "Run Query", then clears the hash so a refresh won't re-run.

With no `#elements=` in the URL it does nothing. No network requests, no remote code, no
data collection — only DOM fill + a button click on the two ICSD domains.

Example trigger URL (requires an ICSD login to see results):
https://icsd.fiz-karlsruhe.de/search/basic.xhtml#elements=Tb%20O%20I
```

## Screenshot

Ready: **`screenshot1-1280x800.png`** (1280×800) — ICSD basic search with the composition
auto-filled ("Tb O I", 3 elements). Upload it in the listing's *Screenshots* section;
screenshots are uploaded in the dashboard, **not** bundled in the extension zip. Source:
`screenshot1.png` (2692×1724).

## Still required (only you can do this)

- Chrome Web Store **developer account + one-time $5 fee** (enable 2-factor auth on the Google account first).

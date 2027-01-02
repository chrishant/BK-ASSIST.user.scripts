# BK-ASSIST.user.scripts

**BlueKaktus helper scripts for BOM, PO, receiving, inspection and material checking.**

Small browser-console tools that run inside a logged-in BK tab and reduce repetitive checking, clicking and entry work.

<p align="center">
  <a href="https://chrishant.github.io/BK-ASSIST.user.scripts/">
    <img src="docs/assets/bk-assist-qr.jpg" alt="BK Assist QR — Let's Start!" width="260">
  </a>
</p>

> Run these only in your own logged-in BK session. Refreshing BK removes injected helpers; paste the loader again to reopen.

---

## Quick start

### 1. ANY-BK — one loader for main BK screens

Open BK, log in, open browser console, paste, press Enter:

```js
fetch('https://chrishant.github.io/BK-ASSIST.user.scripts/BK/ANY-BK.js').then(r=>r.text()).then(eval)
```

Use ANY-BK for:

- **BOM**
- **PO**
- **PO Approval**
- **Receiving**
- **Inspection**

ANY-BK auto-detects the current screen.

### 2. Material Assistant — BK + SAP material finder

Open BK or SAP, open browser console, paste, press Enter:

```js
fetch('https://chrishant.github.io/BK-ASSIST.user.scripts/BK/FINDER/BK-SAP-Material-Assistant.user.js').then(r=>r.text()).then(eval)
```

Features:

- Search and copy material names and codes
- Convert meters to yards
- Estimate thread length from cones
- Find material details from BK/SAP data

### 3. Userscript manager install

If using Tampermonkey or Violentmonkey, install:

https://chrishant.github.io/BK-ASSIST.user.scripts/BK/BK-ASSIST.user.js

---

## Tools

| Tool | Use |
|---|---|
| ANY-BK | Main helper for BOM, PO, receiving and inspection screens |
| BOM Assist | BOM material checking, comparison and reports |
| PO Assist | PO totals, quantity checks and receiving support |
| Material Assistant | Material search, codes, unit conversion and thread estimation |
| Finder | Quick material lookup and copying |

---

## Notes

- No installation required for console loaders.
- Scripts run only in your browser.
- No BK data is uploaded by these helpers.
- Refreshing the BK page removes the injected helper.
- If a loader does not open, check that you are logged in and on a supported BK/SAP screen.

---

## Repository structure

```text
BK/
  ANY-BK.js
  BK-ASSIST.user.js
  FINDER/
    BK-SAP-Material-Assistant.user.js
  ...
docs/
  index.html
```

---

## Website

https://chrishant.github.io/BK-ASSIST.user.scripts/

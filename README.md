# BK-ASSIST.user.scripts

**BlueKaktus helper scripts for BOM, PO, receiving, inspection and material checking.**

Small browser-console tools that run inside a logged-in BK tab and reduce repetitive checking, clicking and entry work.

> Run these only in your own logged-in BK session. Refreshing BK removes injected helpers; paste the loader again to reopen.

---

## Quick start

### 1. ANY-BK — one loader for main BK screens

Open BK, log in, open browser console, paste, press Enter:

```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/ANY-BK.user.js').then(r=>r.text()).then(c=>new Function(c)())
```

`ANY-BK.user.js` checks the current BK URL and injects the matching script automatically. It also watches URL changes while you move between supported screens.

| BK screen URL contains | Helper loaded |
| --- | --- |
| `#/procurement/purchase-order` | `BK/po-dynamic.user.js` |
| `#/procurement/receiving` | `BK/receiving.user.js` |
| `#/procurement/inspection` | `BK/inspection-matpur-DySup.user.js` |

### 2. Material Assistant — BOM label/sticker entry

```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/BOM-assist/material-assistant.js').then(r=>r.text()).then(c=>new Function(c)())
```

Buyer → Brand → Category → Colour flow using the shared item master in `BK/BOM-assist/store/items/mat.json`. Common items show under every brand. Kids has no COO label, so COO is excluded when KIDS is selected.

Details: [`BK/BOM-assist/README.md`](BK/BOM-assist/README.md)

### 3. Finder — Job No checking and reports

```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/Finder/finder-console.js').then(r=>r.text()).then(eval)
```

Paste Job Nos, select Buyer / Brand / Category / Colour, tick required items, check BOM entries, filter issues, and download Report XLSX / Passed CSV / Failed CSV.

Details: [`BK/Finder/README.md`](BK/Finder/README.md)

If Chrome console blocks pasting, type `allow pasting` first, then paste the loader.

---

## Tools

| Tool | Use |
| --- | --- |
| **ANY-BK** | Single entry router for PO, receiving and inspection helpers |
| **Material Assistant** | Add/check BOM label and sticker items by buyer, brand, category and colour |
| **Finder** | Bulk Job No BOM checking against required items, with reports |
| **Others** | Extra helpers: checkbox select, detector, enter trigger, PO/PRO snippets |
| **HASH-KEY** | Access-key data used by some scripts |

Extra helper console lines are in [`BK/others/README.md`](BK/others/README.md).

---

## Repository structure

```text
BK-ASSIST.user.scripts/
├── README.md
├── LICENSE
├── BK/
│   ├── README.md
│   ├── ANY-BK.user.js
│   ├── BOM-assist/
│   │   ├── README.md
│   │   ├── material-assistant.js
│   │   ├── core/
│   │   ├── engine/
│   │   ├── ui/
│   │   └── store/items/mat.json
│   ├── Finder/
│   │   ├── README.md
│   │   └── finder-console.js
│   ├── others/
│   │   ├── README.md
│   │   ├── scripts/
│   │   └── misc/
│   ├── po-dynamic.user.js
│   ├── receiving.user.js
│   └── inspection-matpur-DySup.user.js
└── HASH-KEY/
    └── keys.json
```

---

## How it works

- Loaders fetch the latest script from this GitHub repo and run it in the current BK tab.
- Helpers act with the current BK user’s session and permissions.
- `mat.json` is the shared buyer/brand item master for Material Assistant and Finder.
- No BK password is stored in this repo.

## Safety notes

- Test carefully before using on important live records.
- Scripts can break if BK screen structure, routes or selectors change.
- Keep the BK tab active while a helper is running; background tabs may be throttled by Chrome.
- Review item master changes carefully: wrong item, rate or average data can create wrong BOM/PO checking results.

---

## License

Current license: **MIT** — see [`LICENSE`](LICENSE).

Note: this repo contains BK workflow helpers and operational item-master data. If the intention is internal/private use only, MIT is usually too open; consider a private repository or an “All rights reserved” notice instead.

# BK-ASSIST.user.scripts

BlueKaktus (BK) helper scripts for BOM, purchase order, receiving, inspection and material checking.

## Start here

Most work is inside [`BK/`](BK/README.md).

### ANY-BK: one loader for main BK screens

Open BK, log in, open browser console, paste this line, and press Enter:

```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/ANY-BK.user.js').then(r=>r.text()).then(c=>new Function(c)())
```

`ANY-BK.user.js` checks the current BK URL and injects the matching script:

| BK screen URL contains | Script injected |
| --- | --- |
| `#/procurement/purchase-order` | `BK/po-dynamic.user.js` |
| `#/procurement/receiving` | `BK/receiving.user.js` |
| `#/procurement/inspection` | `BK/inspection-matpur-DySup.user.js` |

### Material Assistant

For BOM label/sticker entry:

```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/BOM-assist/material-assistant.js').then(r=>r.text()).then(c=>new Function(c)())
```

Details: [`BK/BOM-assist/README.md`](BK/BOM-assist/README.md)

### Finder

For checking Job Nos against required label/sticker items and downloading reports:

```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/Finder/finder-console.js').then(r=>r.text()).then(eval)
```

Details: [`BK/Finder/README.md`](BK/Finder/README.md)

## Repository structure

```text
BK-ASSIST.user.scripts/
├── README.md
├── LICENSE
├── BK/
│   ├── README.md
│   ├── ANY-BK.user.js
│   ├── BOM-assist/       Material Assistant + mat.json item master
│   ├── Finder/           Finder console panel
│   ├── others/           Extra helper scripts
│   ├── po-dynamic.user.js
│   ├── receiving.user.js
│   └── inspection-matpur-DySup.user.js
├── BYWAYS/               Small standalone helper snippets
└── HASH-KEY/             Access-key data used by scripts
```

## Notes

- Run loaders only in your logged-in BK tab.
- Refreshing BK removes injected helpers; paste the loader again to reopen.
- Scripts act inside the current BK user session and permissions.
- If Chrome console blocks pasting, type `allow pasting` first.

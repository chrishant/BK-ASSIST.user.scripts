# BK Assist

BlueKaktus helper scripts for BOM, PO, receiving, inspection and material checking.

## Quick start: ANY-BK

Use one loader for the main BK scripts. Open BK, log in, open browser console, paste this line, and press Enter:

```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/ANY-BK.user.js').then(r=>r.text()).then(c=>new Function(c)())
```

`ANY-BK.user.js` checks the current BK URL and injects the matching script automatically. It also watches URL changes, so moving between supported BK screens loads the right helper.

| BK screen URL contains | Script injected |
| --- | --- |
| `#/procurement/purchase-order` | `po-dynamic.user.js` |
| `#/procurement/receiving` | `receiving.user.js` |
| `#/procurement/inspection` | `inspection-matpur-DySup.user.js` |

The root `USE-IT.js` file contains the same one-line ANY-BK loader for quick copying.

## Folders

```text
BK/
├── ANY-BK.user.js                  Single entry router for main BK scripts
├── po-dynamic.user.js              Purchase order helper
├── receiving.user.js               Receiving helper
├── inspection-matpur-DySup.user.js  Inspection helper
├── BOM-assist/                     Material Assistant for BOM label/sticker entry
├── Finder/                         Finder console panel for Job No checking
└── others/                         Extra helper scripts and misc snippets
```

## Material Assistant

For BOM material entry, use the loader inside `BOM-assist/use-it.js`, or paste:

```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/BOM-assist/material-assistant.js').then(r=>r.text()).then(c=>new Function(c)())
```

## Finder

Finder opens a right-side panel inside BK for checking Job Nos against required label/sticker items and downloading reports:

```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/Finder/finder-console.js').then(r=>r.text()).then(eval)
```

## Others

Extra scripts are arranged in `others/scripts/`, with console one-liners in `others/README.md`.

## Notes

- Run loaders only in your logged-in BK tab.
- Refreshing BK removes injected helpers; paste the loader again to reopen.
- Scripts act inside the current BK user session and permissions.

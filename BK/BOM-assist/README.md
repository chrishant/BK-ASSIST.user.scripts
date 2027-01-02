# BOM Assist — Material Assistant

Material Assistant helps add/check label and sticker items in BK BOM screens.

## Use via console

Open the BK BOM screen, log in, open browser console, paste this line, and press Enter:

```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/BOM-assist/material-assistant.js').then(r=>r.text()).then(c=>new Function(c)())
```

Refreshing BK removes the assistant; paste the line again to reopen.

## Structure

```text
BK/BOM-assist/
├── README.md
├── material-assistant.js   Main controller/loader
├── core/
│   └── assist-core.js      Item matching and present/missing/excluded logic
├── engine/
│   ├── assist-engine.js
│   ├── assist-engine-label.js
│   └── assist-engine-sticker.js
├── ui/
│   ├── assist-ui.js
│   └── assist-theme.js
└── store/
    └── items/
        └── mat.json        Buyer/brand/category item master
```

## Item master

`store/items/mat.json` is the shared item master:

- Buyer first, then brand-wise items
- Common items show under every brand
- Category: Sticker / Label
- Variant groups are alternatives, for example colour options
- Kids has no COO label, so COO is excluded when KIDS is selected

Finder also fetches this same `mat.json` for Job No checking.

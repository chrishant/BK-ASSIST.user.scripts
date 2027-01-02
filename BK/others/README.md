# BK Others

Small BK helper scripts and their console/bookmarklet loaders.

## Structure

```text
others/
├── scripts/   Main script files
└── misc/      Small one-off snippets
```

## Console usage

Open BK, log in, open browser console, paste one line, press Enter.

### Checkbox Select
```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/others/scripts/checkbox-select.js').then(r=>r.text()).then(c=>new Function(c)())
```

### PO CR/CQ
```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/others/scripts/po-cr-cq.js').then(r=>r.text()).then(c=>new Function(c)())
```

### PRO
```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/others/scripts/pro.js').then(r=>r.text()).then(c=>new Function(c)())
```

### Pro Odi
```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/others/scripts/pro-odi.js').then(r=>r.text()).then(c=>new Function(c)())
```

### Redi POP
```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/others/scripts/redi-pop.js').then(r=>r.text()).then(c=>new Function(c)())
```

### Tech Stack Detector
```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/others/scripts/detector.js').then(r=>r.text()).then(c=>new Function(c+';return detectTechStack')()())
```

### Enter Trigger
```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/others/scripts/enter-trigger.js').then(r=>r.text()).then(c=>new Function(c)())
```

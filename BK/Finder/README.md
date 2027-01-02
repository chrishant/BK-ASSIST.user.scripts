# Finder Console

Open BlueKaktus, log in, open browser console, paste this one line, and press Enter:

```js
fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/Finder/finder-console.js').then(r=>r.text()).then(eval)
```

Finder opens as a right-side panel inside the BK tab. It uses the same Buyer / Brand / Category / Color flow, item checklist, Check, Find filters and report downloads as Finder extension v1.4.8.

Notes:
- Run it only in your logged-in BK tab.
- It is read-only fetch / compare / report. It does not create POs.
- Refreshing BK closes the panel; paste the line again to reopen.

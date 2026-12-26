fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/refs/heads/main/BK/others/PO-cr-cq.js?t=' + Date.now(), { cache: 'no-store' })
   .then(r => r.text())
   .then(c => new Function(c)())
   .catch(err => console.error('Failed to load script:', err));

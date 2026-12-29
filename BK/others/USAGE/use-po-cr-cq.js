javascript:(function(){
   fetch('https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/refs/heads/main/BK/others/PO-cr-cq.js?t=' + Date.now(), { cache: 'no-store' })
      .then(r => {
         if (!r.ok) throw new Error('HTTP ' + r.status);
         return r.text();
      })
      .then(c => new Function(c)())
      .catch(err => alert('❌ Failed to load BK Assistant: ' + err.message));
})();

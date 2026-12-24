(function(_0xa,_0xb){var _0xc=function(_0xd){while(--_0xd){_0xa.push(_0xa.shift());}};_0xc(++_0xb);}((function(){return['bk_auth_hash','getItem','length','Enter BK Assistant Access Key:','encode','digest','SHA-256','subtle','16','0','padStart','join','https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/HASH-KEY/keys.json','no-store','cache','ok','\u274c Key server unreachable','json','keys','hash','active','expiry','find','removeItem','\u274c Access revoked or expired','setItem','#change_rate, #change_qty','querySelectorAll','classList','remove','ng-hide','forEach','subtree','childList','attributes','attributeFilter','class','body','observe','log','\u2705 Access verified \u2014 buttons unlocked.','warn','\ud83d\udeab Access denied \u2014 buttons remain hidden.'];})(),0x9c));

function _0x1a(_0x2b,_0x3c){_0x2b=_0x2b-0x0;var _0x4d=_0xlist[_0x2b];return _0x4d;}

async function _0x5e() {
   const _0x6f = "bk_auth_hash";
   let _0x7g = localStorage.getItem(_0x6f);

   if (!_0x7g) {
      const _0x8h = prompt("Enter BK Assistant Access Key:");
      if (!_0x8h) return false;

      const _0x9i = await crypto.subtle.digest(
         "SHA-256",
         new TextEncoder().encode(_0x8h)
      );

      _0x7g = [..._0x9i instanceof Uint8Array ? _0x9i : new Uint8Array(_0x9i)]
         .map(_0xj => _0xj.toString(16).padStart(2, "0"))
         .join("");
   }

   const _0xk = await fetch(
      "https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/HASH-KEY/keys.json",
      { cache: "no-store" }
   );

   if (!_0xk.ok) {
      alert("\u274c Key server unreachable");
      return false;
   }

   const _0xl = await _0xk.json();
   const _0xm = new Date();

   const _0xn = _0xl.keys.find(_0xo =>
      _0xo.hash === _0x7g &&
      _0xo.active &&
      new Date(_0xo.expiry) >= _0xm
   );

   if (!_0xn) {
      localStorage.removeItem(_0x6f);
      alert("\u274c Access revoked or expired");
      return false;
   }

   localStorage.setItem(_0x6f, _0x7g);
   return true;
}

function _0xp() {
   const _0xq = '#change_rate, #change_qty';
   const _0xr = () => document.querySelectorAll(_0xq)
      .forEach(_0xs => _0xs.classList.remove('ng-hide'));
   _0xr();
   new MutationObserver(_0xr).observe(document.body, {
      subtree: true, childList: true, attributes: true, attributeFilter: ['class']
   });
}

(async () => {
   const _0xt = await _0x5e();
   if (_0xt) {
      _0xp();
      console.log("\u2705 Access verified \u2014 buttons unlocked.");
   } else {
      console.warn("\ud83d\udeab Access denied \u2014 buttons remain hidden.");
   }
})();

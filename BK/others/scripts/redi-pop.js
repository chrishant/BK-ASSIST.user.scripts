var _0 = ["U", "resU", "split", "", "reverse", "join", "5c7542#", "sj.ido-orp/stpircs/srehto/KB/niam/sdaeh/sfer/stpircs.resu.TSISSA-KB/tnahsirhc/moc.tnetnocresubuhtig.war//:sptth", "CA", "noC ppA", "e667f0#", "sj.nocppa/moc.elpmaxe//:sptth", "P", "mreP", "b0a41a#", "sj.orp/stpircs/srehto/KB/niam/sdaeh/sfer/stpircs.resu.TSISSA-KB/tnahsirhc/moc.tnetnocresubuhtig.war//:sptth", "href", "searchParams", "set", "t", "now", "erots-on", "then", "ok", " PTTH", "status", "text", "catch", "message", "pupop-ntb-eerht", "_3", "getElementById", "remove", "removeEventListener", "nwodyek", "key", "epacsE", "createElement", "vid", "id", "attachShadow", "nepo", "innerHTML", "_6", "querySelector", "yalrevo.", "xob.", "forEach", "nottub", "_8", "className", "meti", "addEventListener", "kcilc", "appendChild", "esolc.", "target", "body", "meti.", "focus", "showPopup"];
(function () {
  "use strict";
  var _ = function (s, h) {
    return s + h;
  }(954581 ^ 954578, 234559 ^ 234557);
  const _1 = [{
    logo: _0[0],
    label: _0[1][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]),
    color: _0[6][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]),
    src: _0[7][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3])
  }, {
    logo: _0[8][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]),
    label: _0[9][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]),
    color: _0[10][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]),
    src: _0[11][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3])
  }, {
    logo: _0[12],
    label: _0[13][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]),
    color: _0[14][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]),
    src: _0[15][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3])
  }];
  _ = function () {
    return 104846 ^ 104847;
  }();
  function _g(src, label) {
    var _2 = function (s, h) {
      return s + h;
    }(922441 ^ 922447, 188426 ^ 188427);
    const _9 = new URL(src, location[_0[16]]);
    _2 = (172868 ^ 172877) + (178529 ^ 178530);
    _9[_0[17]][_0[18]](_0[19], Date[_0[20]]());
    fetch(_9[_0[16]], {
      cache: _0[21][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3])
    })[_0[22]](r => {
      if (!r[_0[23]]) throw new Error(_0[24][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]) + r[_0[25]]);
      return r[_0[26]]();
    })[_0[22]](code => new Function(code)())[_0[27]](err => alert(`❌ Failed to load ${label}: ${err[_0[28]]}`));
  }
  var _3 = function (s, h) {
    return s + h;
  }(577595 ^ 577592, 110275 ^ 110276);
  const _a = _0[29][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]);
  _3 = function () {
    return _0[30];
  }();
  function _h() {
    document[_0[31]](_a)?.[_0[32]]();
    document[_0[33]](_0[34][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]), _i);
  }
  function _i(e) {
    if (e[_0[35]] === _0[36][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3])) _h();
  }
  function _j() {
    _h();
    var _4 = function (s, h) {
      return s ^ h;
    }(661844, 661852);
    const _b = document[_0[37]](_0[38][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
    _4 = (206902 ^ 206896) + (145820 ^ 145820);
    _b[_0[39]] = _a;
    var _5 = function (s, h) {
      return s + h;
    }(136599 ^ 136606, 599809 ^ 599816);
    const _c = _b[_0[40]]({
      mode: _0[41][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3])
    });
    _5 = (105782 ^ 105791) + (323448 ^ 323455);
    _c[_0[42]] = `
      <style>
        .overlay { position: fixed; inset: 0; z-index: 2147483647; display: flex;
          align-items: center; justify-content: center; background: rgba(15,23,42,.45);
          font-family: "Segoe UI", system-ui, sans-serif; }
        .box { position: relative; background: #fff; color: #172033; border-radius: 12px;
          padding: 44px 24px 24px; display: flex; gap: 20px; }
        button { border: 0; background: none; cursor: pointer; font: inherit; color: inherit; }
        .item { display: flex; flex-direction: column; align-items: center; gap: 8px; width: 72px; }
        .logo { width: 56px; height: 56px; border-radius: 50%; color: #fff; display: flex;
          align-items: center; justify-content: center; font-size: 20px; font-weight: 700; }
        .item:hover .logo { filter: brightness(1.15); }
        button:focus-visible { outline: 2px solid #2457c5; outline-offset: 3px; }
        .close { position: absolute; top: 8px; right: 12px; font-size: 22px; }
      </style>
      <div class="overlay">
        <div class="box" role="dialog" aria-modal="true" aria-label="Menu">
          <button class="close" aria-label="Close">×</button>
        </div>
      </div>`;
    var _6 = _0[43];
    const _d = _c[_0[44]](_0[45][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
    _6 = function () {
      return 559874 ^ 559883;
    }();
    var _7 = function (s, h) {
      return s + h;
    }(294667 ^ 294659, 454489 ^ 454488);
    const _e = _c[_0[44]](_0[46][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
    _7 = (221480 ^ 221485) + (779948 ^ 779941);
    _1[_0[47]](({
      logo,
      label,
      color,
      src
    }) => {
      var _8 = function (s, h) {
        return s + h;
      }(927619 ^ 927626, 993167 ^ 993165);
      const _f = document[_0[37]](_0[48][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
      _8 = function () {
        return _0[49];
      }();
      _f[_0[50]] = _0[51][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]);
      _f[_0[42]] = `<span class="logo" style="background:${color}">${logo}</span><span>${label}</span>`;
      _f[_0[52]](_0[53][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]), () => {
        _h();
        _g(src, label);
      });
      _e[_0[54]](_f);
    });
    _c[_0[44]](_0[55][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]))[_0[52]](_0[53][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]), _h);
    _d[_0[52]](_0[53][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]), e => {
      if (e[_0[56]] === _d) _h();
    });
    document[_0[52]](_0[34][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]), _i);
    document[_0[57]][_0[54]](_b);
    _e[_0[44]](_0[58][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]))[_0[59]]();
  }
  window[_0[60]] = _j;
  _j();
})();

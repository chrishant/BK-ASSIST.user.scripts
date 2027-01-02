var _0 = ["hsah_htua_kb", "split", "", "reverse", "join", "_", "_2", "nosj.syek/YEK-HSAH/niam/stpircs.resu.TSISSA-KB/tnahsirhc/moc.tnetnocresubuhtig.war//:sptth", "ytq_egnahc# ,etar_egnahc#", "_3", "__bkAssistInitialized", "warn", ".tini-er gnippiks \u2014 dezilaitini ydaerla tnatsissA KB \uFE0F\u26A0", "crypto", "subtle", ")txetnoc eruces/SPTTH seriuqer( elbaliavanu eltbus.otpyrc", "_4", "digest", "652-AHS", "encode", "map", "toString", "padStart", "0", "erots-on", "_5", "ok", "status", "_6", "json", "isArray", "keys", ")yarra syek gnissim( esabatad yek demroflaM", "getItem", "_7", "_8", ":yeK sseccA tnatsissA KB retnE", "error", ":deliaf gnihsaH", ".txetnoc resworb siht ni yek yfirev ot elbanU \u274C", ":rorre revres yeK", "elbahcaernu revres yeK \u274C", "find", "tcejbo", "expiry", "hash", "active", "_11", "removeItem", "deripxe ro dekover sseccA \u274C", "setItem", "querySelectorAll", "forEach", "classList", "contains", "edih-gn", "remove", "_13", "body", "observe", "ssalc", "addEventListener", "dedaoLtnetnoCMOD", "2|1|0", "|", "disconnect", "_14", "log", ".dekcolnu snottub \u2014 deifirev sseccA \u2705", "\uD83D\uDEAB Access denied \u2014 buttons remain hidden.", ":noitacifirev gnirud rorre detcepxenU", ".sliated rof elosnoc ees \u2014 rorre detcepxenU \u274C"];
(async function () {
  "use strict";

  var _ = function (s, h) {
    return s + h;
  }(865864 ^ 865865, 960492 ^ 960494);
  const _1 = _0[0][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]);
  _ = function () {
    return _0[5];
  }();
  var _2 = _0[6];
  const _a = _0[7][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]);
  _2 = function () {
    return 266988 ^ 266986;
  }();
  var _3 = function (s, h) {
    return s ^ h;
  }(632788, 632788);
  const _b = _0[8][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]);
  _3 = function () {
    return _0[9];
  }();
  if (window[_0[10]]) {
    console[_0[11]](_0[12][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]));
    return;
  }
  window[_0[10]] = function () {
    return !![];
  }();
  async function _l(key) {
    if (!window[_0[13]]?.[_0[14]]) {
      throw new Error(_0[15][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]));
    }
    var _4 = _0[16];
    const _c = await crypto[_0[14]][_0[17]](_0[18][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]), new TextEncoder()[_0[19]](key));
    _4 = function () {
      return 121837 ^ 121835;
    }();
    return [...new Uint8Array(_c)][_0[20]](b => b[_0[21]](736087 ^ 736071)[_0[22]](760849 ^ 760851, _0[23]))[_0[4]](_0[2]);
  }
  async function _m() {
    var _5 = function (s, h) {
      return s + h;
    }(598730 ^ 598722, 484517 ^ 484513);
    const _d = await fetch(_a, {
      cache: _0[24][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2])
    });
    _5 = function () {
      return _0[25];
    }();
    if (!_d[_0[26]]) throw new Error(`Bad response: ${_d[_0[27]]}`);
    var _6 = _0[28];
    const db = await _d[_0[29]]();
    _6 = function () {
      return 253463 ^ 253461;
    }();
    if (!db || !Array[_0[30]](db[_0[31]])) {
      throw new Error(_0[32][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]));
    }
    return db;
  }
  async function _n() {
    var _7 = function (s, h) {
      return s ^ h;
    }(329327, 329326);
    let _e = localStorage[_0[33]](_1);
    _7 = function () {
      return _0[34];
    }();
    if (!_e) {
      var _8 = _0[35];
      const _f = prompt(_0[36][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]));
      _8 = (208053 ^ 208050) + (828695 ^ 828688);
      if (!_f) return ![];
      try {
        _e = await _l(_f);
      } catch (err) {
        console[_0[37]](_0[38][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]), err);
        alert(_0[39][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]));
        return ![];
      }
    }
    var _9 = function (s, h) {
      return s ^ h;
    }(914802, 914806);
    let db;
    _9 = function () {
      return 992981 ^ 992977;
    }();
    try {
      db = await _m();
    } catch (err) {
      console[_0[37]](_0[40][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]), err);
      alert(_0[41][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]));
      return ![];
    }
    var _10 = function (s, h) {
      return s + h;
    }(666584 ^ 666589, 152777 ^ 152778);
    const _g = new Date();
    _10 = function () {
      return 967766 ^ 967761;
    }();
    var _11 = function (s, h) {
      return s + h;
    }(612499 ^ 612503, 926046 ^ 926041);
    const _h = db[_0[31]][_0[42]](k => {
      if (!k || typeof k !== _0[43][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2])) return ![];
      const _i = new Date(k[_0[44]]);
      return k[_0[45]] === _e && k[_0[46]] === !![] && !isNaN(_i) && _i >= _g;
    });
    _11 = function () {
      return _0[47];
    }();
    if (!_h) {
      localStorage[_0[48]](_1);
      alert(_0[49][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]));
      return ![];
    }
    localStorage[_0[50]](_1, _e);
    return !![];
  }
  function _o() {
    var _12 = function (s, h) {
      return s ^ h;
    }(281345, 281346);
    let _j = null;
    _12 = (826364 ^ 826364) + (111456 ^ 111461);
    var _13 = function (s, h) {
      return s ^ h;
    }(431627, 431626);
    const _k = () => {
      document[_0[51]](_b)[_0[52]](btn => {
        if (btn[_0[53]][_0[54]](_0[55][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]))) {
          btn[_0[53]][_0[56]](_0[55][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]));
        }
      });
    };
    _13 = function () {
      return _0[57];
    }();
    _k();
    if (document[_0[58]]) {
      _j = new MutationObserver(_k);
      _j[_0[59]](document[_0[58]], {
        subtree: !![],
        childList: !![],
        attributes: !![],
        attributeFilter: [_0[60][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2])]
      });
    } else {
      document[_0[61]](_0[62][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]), () => {
        var _15 = _0[63].split(_0[64]),
          _16 = 0;
        while (!![]) {
          switch (+_15[_16++]) {
            case 0:
              _k();
              continue;
            case 1:
              _j[_0[59]](document[_0[58]], {
                subtree: !![],
                childList: !![],
                attributes: !![],
                attributeFilter: [_0[60][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2])]
              });
              continue;
            case 2:
              _j = new MutationObserver(_k);
              continue;
          }
          break;
        }
      }, {
        once: !![]
      });
    }
    return () => _j?.[_0[65]]();
  }
  try {
    var _14 = function (s, h) {
      return s + h;
    }(240808 ^ 240809, 238498 ^ 238506);
    const ok = await _n();
    _14 = function () {
      return _0[66];
    }();
    if (ok) {
      _o();
      console[_0[67]](_0[68][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]));
    } else {
      console[_0[11]](_0[69]);
    }
  } catch (err) {
    console[_0[37]](_0[70][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]), err);
    alert(_0[71][_0[1]](_0[2])[_0[3]]()[_0[4]](_0[2]));
  }
})();

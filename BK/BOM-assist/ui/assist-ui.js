(function () {
  const _0x1f0708 = window.BKAssist = window.BKAssist || {};
  _0x1f0708.mountUI = function _0x243b60(_0x581e32) {
    const {
      getBuyerBrand: _0x21fe61,
      getItems: _0x3652dc,
      getSelectors: _0x5f3b7d,
      setBrand: _0x2086c3,
      getBrandMode: _0x14704b,
      isBrandChosen: _0xa3fbf2,
      evaluateItems: _0x4759a7,
      buildPayload: _0x26d84a,
      runAutomation: _0xb9a61e,
      normalize: _0x595b62
    } = _0x581e32;
    const _0x15ec70 = {
      sticker: "<path d=\"M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z\"/><path d=\"M15 3v6h6\"/><path d=\"M8.5 13h.01\"/><path d=\"M15.5 13h.01\"/><path d=\"M9.5 16.5s.9 1 2.5 1 2.5-1 2.5-1\"/>",
      label: "<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\".6\" fill=\"currentColor\"/>",
      check: "<path d=\"M20 6 9 17l-5-5\"/>",
      x: "<path d=\"M18 6 6 18M6 6l12 12\"/>",
      chevronLeft: "<path d=\"m15 18-6-6 6-6\"/>",
      search: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m21 21-4.3-4.3\"/>",
      dots: "<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>",
      bang: "<path d=\"M12 6v7\"/><path d=\"M12 17h.01\"/>"
    };
    function _0x190c7b(_0x13d0f0, _0x43dec8 = 16) {
      const _0x4e3ce7 = document.createElement("span");
      _0x4e3ce7.className = "ico";
      _0x4e3ce7.innerHTML = "<svg width=\"" + _0x43dec8 + "\" height=\"" + _0x43dec8 + "\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">" + ((_0x15ec70[_0x13d0f0] || "") + "</svg>");
      return _0x4e3ce7;
    }
    function _0x40b6c2(_0x34fb9b, _0x19e51e, _0x4f9906) {
      const _0x30c290 = document.createElement(_0x34fb9b);
      if (_0x19e51e) {
        _0x30c290.className = _0x19e51e;
      }
      if (_0x4f9906 != null) {
        _0x30c290.textContent = _0x4f9906;
      }
      return _0x30c290;
    }
    const _0x409d00 = _0x1f0708.THEME_CSS;
    if (!document.getElementById("bk-icloud-launch-style")) {
      const _0x5c6458 = document.createElement("style");
      _0x5c6458.id = "bk-icloud-launch-style";
      _0x5c6458.textContent = _0x1f0708.LAUNCHER_CSS;
      document.head.appendChild(_0x5c6458);
    }
    const _0x6ff964 = document.querySelector("#AsstCtrlMainDiv_input_item > div.panel-heading > ul");
    if (!_0x6ff964) {
      console.error("Header UL not found.");
      return;
    }
    const _0x176737 = document.createElement("li");
    _0x176737.style.float = "right";
    _0x176737.style.marginLeft = "8px";
    const _0x16d98b = document.createElement("button");
    _0x16d98b.id = "bk-material-btn";
    _0x16d98b.className = "bk-ic-launch";
    _0x16d98b.textContent = "📋 Material Assistant";
    _0x176737.appendChild(_0x16d98b);
    _0x6ff964.appendChild(_0x176737);
    const _0x997e00 = document.createElement("div");
    _0x997e00.id = "bk-material-overlay";
    Object.assign(_0x997e00.style, {
      position: "fixed",
      inset: "0",
      zIndex: 999999,
      pointerEvents: "none"
    });
    document.body.appendChild(_0x997e00);
    const _0x220d03 = _0x997e00.attachShadow({
      mode: "open"
    });
    _0x220d03.innerHTML = "<style>" + _0x409d00 + "</style><div class=\"backdrop\"><div class=\"box\"\n                role=\"dialog\"\n                aria-modal=\"true\"\n                aria-labelledby=\"bk-title\"\n                tabindex=\"-1\"><div class=\"view\"></div></div></div><div\n            class=\"toast-wrap\"\n            aria-live=\"polite\">\n        </div>";
    const _0x3e37f0 = _0x220d03.querySelector(".backdrop");
    const _0x425dad = _0x220d03.querySelector(".box");
    const _0x227d9a = _0x220d03.querySelector(".toast-wrap");
    let _0xc661f8 = false;
    let _0x11d099 = null;
    let _0xc01e08 = null;
    function _0x15fa28() {
      _0xc661f8 = false;
      _0x3e37f0.classList.remove("open");
    }
    function _0x2adbd8() {
      _0x15fa28();
      if (_0x11d099 && _0x11d099.focus) {
        _0x11d099.focus({
          preventScroll: true
        });
      }
    }
    _0x3e37f0.addEventListener("click", _0x71d1de => {
      if (_0x71d1de.target === _0x3e37f0) {
        _0x2adbd8();
      }
    });
    document.addEventListener("keydown", _0x4a1640 => {
      if (_0x4a1640.key === "Escape" && _0xc661f8) {
        _0x2adbd8();
      }
    });
    _0x220d03.addEventListener("keydown", _0x27873d => {
      _0x27873d.stopPropagation();
      if (_0x27873d.key === "Escape") {
        _0x2adbd8();
        return;
      }
      if (_0x27873d.key === "Tab") {
        const _0x36e753 = [..._0x425dad.querySelectorAll("button:not(:disabled), input, select")].filter(_0x227043 => !_0x227043.hidden && _0x227043.offsetParent !== null);
        if (!_0x36e753.length) {
          return;
        }
        const _0x1f7191 = _0x220d03.activeElement;
        if (_0x27873d.shiftKey && (_0x1f7191 === _0x36e753[0] || _0x1f7191 === _0x425dad)) {
          _0x27873d.preventDefault();
          _0x36e753[_0x36e753.length - 1].focus();
        } else if (!_0x27873d.shiftKey && _0x1f7191 === _0x36e753[_0x36e753.length - 1]) {
          _0x27873d.preventDefault();
          _0x36e753[0].focus();
        }
        return;
      }
      if (_0x27873d.key === "ArrowDown" || _0x27873d.key === "ArrowUp") {
        const _0x508f5d = [..._0x425dad.querySelectorAll(".row:not([hidden]):not(:disabled), .tile")];
        if (!_0x508f5d.length) {
          return;
        }
        const _0x5be80f = _0x220d03.activeElement;
        const _0x13a261 = _0x508f5d.indexOf(_0x5be80f);
        const _0x37025f = _0x5be80f && _0x5be80f.tagName === "INPUT";
        if (_0x13a261 === -1 && !_0x37025f) {
          return;
        }
        _0x27873d.preventDefault();
        const _0x17d145 = _0x27873d.key === "ArrowDown" ? _0x508f5d[(_0x13a261 + 1) % _0x508f5d.length] : _0x508f5d[(_0x13a261 - 1 + _0x508f5d.length) % _0x508f5d.length];
        if (_0x37025f && _0x27873d.key === "ArrowDown") {
          _0x508f5d[0].focus();
        } else if (!_0x37025f) {
          _0x17d145.focus();
        }
      }
    });
    ["keyup", "keypress"].forEach(_0x351636 => {
      _0x220d03.addEventListener(_0x351636, _0x2d6563 => _0x2d6563.stopPropagation());
    });
    function _0x2def89(_0x23ddf7, _0x9d924a = "success") {
      const _0x1bcdbb = _0x40b6c2("div", "toast");
      const _0x5569a7 = _0x40b6c2("span", "ti");
      const _0x2c3233 = _0x40b6c2("span", "");
      _0x1bcdbb.appendChild(_0x5569a7);
      _0x1bcdbb.appendChild(_0x2c3233);
      _0x227d9a.appendChild(_0x1bcdbb);
      let _0x1c935e = null;
      function _0x54582a() {
        _0x1bcdbb.classList.remove("in");
        setTimeout(() => _0x1bcdbb.remove(), 450);
      }
      function _0x499714(_0x114b6c, _0x8698e3) {
        const _0x1ba48d = _0x1bcdbb.classList.contains("in");
        _0x1bcdbb.className = "toast " + _0x8698e3 + (_0x1ba48d ? " in" : "");
        _0x5569a7.textContent = "";
        if (_0x8698e3 === "loading") {
          _0x5569a7.appendChild(_0x40b6c2("span", "spin"));
        } else {
          _0x5569a7.appendChild(_0x190c7b(_0x8698e3 === "error" ? "bang" : "check", 13));
        }
        _0x2c3233.textContent = _0x114b6c;
        clearTimeout(_0x1c935e);
        if (_0x8698e3 !== "loading") {
          _0x1c935e = setTimeout(_0x54582a, _0x8698e3 === "error" ? 4800 : 3200);
        }
      }
      _0x499714(_0x23ddf7, _0x9d924a);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          _0x1bcdbb.classList.add("in");
        });
      });
      return {
        update: _0x499714
      };
    }
    function _0x31b94d(_0x541b00, _0x245e57, _0x5b184d = {}) {
      const {
        subtitle: _0x17f900,
        mode = "open",
        onBack: _0x436392,
        backLabel: _0x5442da
      } = _0x5b184d;
      const _0x4a13ec = _0xc661f8;
      const _0x5013d3 = _0x425dad.querySelector(".view");
      const _0x533791 = _0x425dad.scrollTop;
      const _0xcab6a8 = _0x40b6c2("div", "view");
      if (mode !== "none") {
        _0xcab6a8.classList.add("stagger");
      }
      if (_0x4a13ec && mode === "push") {
        _0xcab6a8.classList.add("enter-push");
      }
      if (_0x4a13ec && mode === "pop") {
        _0xcab6a8.classList.add("enter-pop");
      }
      const _0x7776f = _0x40b6c2("div", "head");
      const _0x33e7b3 = _0x40b6c2("div", "l");
      if (_0x436392) {
        const _0x432adf = _0x40b6c2("button", "navbtn");
        _0x432adf.appendChild(_0x190c7b("chevronLeft", 20));
        _0x432adf.appendChild(document.createTextNode(_0x5442da || "Back"));
        _0x432adf.onclick = _0x436392;
        _0x33e7b3.appendChild(_0x432adf);
      }
      const _0x411f12 = _0x40b6c2("div", "mid");
      const _0x5e1468 = _0x40b6c2("div", "title", _0x541b00);
      _0x5e1468.id = "bk-title";
      _0x411f12.appendChild(_0x5e1468);
      if (_0x17f900) {
        _0x411f12.appendChild(_0x40b6c2("div", "sub", _0x17f900));
      }
      const _0x5b2804 = _0x40b6c2("div", "r");
      const _0x1f4d5f = _0x40b6c2("button", "x");
      _0x1f4d5f.setAttribute("aria-label", "Close");
      _0x1f4d5f.appendChild(_0x190c7b("x", 14));
      _0x1f4d5f.onclick = _0x2adbd8;
      _0x5b2804.appendChild(_0x1f4d5f);
      _0x7776f.appendChild(_0x33e7b3);
      _0x7776f.appendChild(_0x411f12);
      _0x7776f.appendChild(_0x5b2804);
      _0xcab6a8.appendChild(_0x7776f);
      _0xcab6a8.appendChild(_0x245e57);
      if (_0x4a13ec) {
        const _0x1aec32 = _0x425dad.offsetHeight;
        _0x425dad.style.height = _0x1aec32 + "px";
        _0x5013d3.replaceWith(_0xcab6a8);
        _0x425dad.style.height = "auto";
        const _0x30b30b = _0x425dad.offsetHeight;
        _0x425dad.style.height = _0x1aec32 + "px";
        _0x425dad.offsetHeight;
        _0x425dad.style.height = _0x30b30b + "px";
        clearTimeout(_0xc01e08);
        _0xc01e08 = setTimeout(() => {
          _0x425dad.style.height = "";
        }, 420);
        if (mode === "none") {
          _0x425dad.scrollTop = _0x533791;
        }
      } else {
        _0x5013d3.replaceWith(_0xcab6a8);
        clearTimeout(_0xc01e08);
        _0x425dad.style.height = "";
        _0x425dad.scrollTop = 0;
        _0xc661f8 = true;
        _0x11d099 = document.activeElement;
        requestAnimationFrame(() => {
          _0x3e37f0.classList.add("open");
          _0x425dad.focus({
            preventScroll: true
          });
        });
      }
    }
    function _0x52e467() {
      const _0x4ae060 = _0x21fe61();
      if (!_0x4ae060) {
        return "BOM material assistant";
      }
      if (_0x14704b() === "user") {
        if (_0xa3fbf2()) {
          return "Brand: " + _0x4ae060;
        } else {
          return "Select a brand to begin";
        }
      }
      return "Buyer: " + _0x4ae060;
    }
    function _0x48a6fb() {
      const _0x409ba7 = _0x40b6c2("div", "stagger");
      const _0x88c91e = _0x40b6c2("div", "welcome st");
      _0x88c91e.style.setProperty("--i", "0");
      _0x88c91e.appendChild(_0x40b6c2("div", "welcome-title", "Choose material category"));
      _0x88c91e.appendChild(_0x40b6c2("div", "welcome-sub", _0x52e467()));
      _0x409ba7.appendChild(_0x88c91e);
      const _0xce3e3c = _0x40b6c2("div", "tiles");
      const _0x51313b = _0x40b6c2("button", "tile st");
      _0x51313b.style.setProperty("--i", "1");
      const _0x2c1d10 = _0x40b6c2("div", "appicon sticker");
      _0x2c1d10.appendChild(_0x190c7b("sticker", 32));
      _0x51313b.appendChild(_0x2c1d10);
      _0x51313b.appendChild(_0x40b6c2("div", "tile-name", "Sticker"));
      _0x51313b.appendChild(_0x40b6c2("div", "tile-meta", "Sticker materials"));
      _0x51313b.onclick = () => {
        _0xf25a78("Sticker", "STICKER");
      };
      const _0x2b8144 = _0x40b6c2("button", "tile st");
      _0x2b8144.style.setProperty("--i", "2");
      const _0x1e3a93 = _0x40b6c2("div", "appicon label");
      _0x1e3a93.appendChild(_0x190c7b("label", 32));
      _0x2b8144.appendChild(_0x1e3a93);
      _0x2b8144.appendChild(_0x40b6c2("div", "tile-name", "Labels"));
      _0x2b8144.appendChild(_0x40b6c2("div", "tile-meta", "Label materials"));
      _0x2b8144.onclick = () => {
        _0xf25a78("Labels", "LABEL");
      };
      _0xce3e3c.appendChild(_0x51313b);
      _0xce3e3c.appendChild(_0x2b8144);
      _0x409ba7.appendChild(_0xce3e3c);
      _0x409ba7.appendChild(_0x40b6c2("div", "hint st", "Select a category to check your BOM"));
      _0x31b94d("Material Assistant", _0x409ba7, {
        subtitle: "BOM Material Manager"
      });
    }
    function _0x1d4a4c(_0x2b70ff, _0x52b525, _0x46706d, _0x1ce2b2 = "Select color") {
      const _0xfe0dd0 = _0x40b6c2("button", "row " + _0x52b525 + " st");
      _0xfe0dd0.style.setProperty("--i", _0x46706d);
      const _0x134f4b = _0x40b6c2("span", "dot");
      if (_0x52b525 === "ok") {
        _0x134f4b.appendChild(_0x190c7b("check", 14));
      } else if (_0x52b525 === "missing") {
        _0x134f4b.appendChild(_0x190c7b("x", 14));
      } else {
        _0x134f4b.appendChild(_0x190c7b("bang", 14));
      }
      const _0x5f0770 = _0x40b6c2("span", "name", _0x2b70ff.item_name || _0x2b70ff.type || "Material");
      const _0x39245c = _0x52b525 === "ok" ? "Added" : _0x52b525 === "missing" ? "Missing" : _0x1ce2b2;
      const _0x37b3e4 = _0x40b6c2("span", "tag", _0x39245c);
      _0xfe0dd0.appendChild(_0x134f4b);
      _0xfe0dd0.appendChild(_0x5f0770);
      _0xfe0dd0.appendChild(_0x37b3e4);
      return _0xfe0dd0;
    }
    function _0xf25a78(_0x5e3849, _0xb3196f) {
      let _0x2a1c6f = {};
      function _0x5c02c4() {
        const _0x2fa835 = _0x40b6c2("div", "stagger");
        let _0xe59ceb = _0x5f3b7d(_0x2a1c6f, _0xb3196f);
        const _0x241e5a = _0xe59ceb.some(_0xeadb87 => _0xeadb87.key === "brand" && !_0xeadb87.value);
        if (_0x241e5a) {
          _0xe59ceb = _0xe59ceb.filter(_0x2169e2 => _0x2169e2.key === "brand");
        }
        const _0x2e5077 = _0x241e5a ? [] : _0x3652dc(_0xb3196f);
        const _0x4a36af = _0xe59ceb.find(_0x509f1f => !_0x509f1f.value);
        const _0x22c1c3 = _0x4a36af ? _0x4a36af.label.toLowerCase() : "color";
        _0xe59ceb.forEach((_0x1f48cc, _0xad3aa) => {
          const _0x2e6e38 = _0x40b6c2("div", "field st");
          _0x2e6e38.style.setProperty("--i", String(_0xad3aa));
          _0x2e6e38.appendChild(_0x40b6c2("div", "field-label", _0x1f48cc.label.toUpperCase()));
          const _0x405819 = _0x40b6c2("div", "chips");
          _0x1f48cc.options.forEach((_0x2b3473, _0x43e19b) => {
            const _0x3d4f96 = _0x40b6c2("button", "chip");
            _0x3d4f96.style.setProperty("--i", _0x43e19b);
            _0x3d4f96.setAttribute("aria-checked", _0x1f48cc.value === _0x2b3473 ? "true" : "false");
            if (_0x1f48cc.key === "color") {
              _0x3d4f96.appendChild(_0x40b6c2("span", "sw"));
            } else {
              _0x3d4f96.style.padding = "0 13px";
            }
            _0x3d4f96.appendChild(document.createTextNode(_0x2b3473));
            _0x3d4f96.onclick = () => {
              if (_0x1f48cc.key === "brand") {
                _0x2086c3(_0x2b3473);
                _0x2a1c6f = {};
              } else {
                _0x2a1c6f[_0x1f48cc.key] = _0x2b3473;
              }
              _0x5c02c4();
            };
            _0x405819.appendChild(_0x3d4f96);
          });
          if (!_0x1f48cc.options.length) {
            _0x2e6e38.appendChild(_0x40b6c2("div", "note", "No " + _0x1f48cc.label.toLowerCase() + " options configured for this buyer."));
          } else {
            _0x2e6e38.appendChild(_0x405819);
          }
          _0x2fa835.appendChild(_0x2e6e38);
        });
        const {
          entries: _0x30ffc9,
          missingItems: _0x371118,
          hasPending: _0x4c393a
        } = _0x4759a7(_0x2e5077, _0x2a1c6f);
        const _0xea525a = _0x30ffc9.filter(_0xentry => _0xentry.state !== "excluded").length;
        const _0x587d3d = _0x30ffc9.filter(_0x5b7370 => _0x5b7370.state === "pending").length;
        const _0x34e9a7 = _0x30ffc9.filter(_0x4e7a44 => _0x4e7a44.state === "ok").length;
        const _0x5b76e4 = _0x30ffc9.filter(_0x4d5682 => _0x4d5682.state === "missing").length;
        const _0x3dd840 = _0x40b6c2("div", "summary st");
        _0x3dd840.style.setProperty("--i", "1");
        const _0x15b9ba = _0x40b6c2("div", "sum-top");
        const _0x3703da = _0x40b6c2("span", "", "BOM status");
        const _0x3f9b25 = _0x40b6c2("b", "", _0x34e9a7 + " / " + _0xea525a);
        _0x15b9ba.appendChild(_0x3703da);
        _0x15b9ba.appendChild(_0x3f9b25);
        _0x3dd840.appendChild(_0x15b9ba);
        const _0xdb8ca1 = _0x40b6c2("div", "bar");
        const _0x5217ac = _0xea525a ? Math.round(_0x34e9a7 / _0xea525a * 100) : 0;
        const _0x24aafe = _0x40b6c2("i");
        _0x24aafe.style.width = _0x5217ac + "%";
        _0xdb8ca1.appendChild(_0x24aafe);
        _0x3dd840.appendChild(_0xdb8ca1);
        _0x2fa835.appendChild(_0x3dd840);
        if (_0x2e5077.length >= 5) {
          const _0x13ddbd = _0x40b6c2("div", "search st");
          _0x13ddbd.style.setProperty("--i", "2");
          _0x13ddbd.appendChild(_0x190c7b("search", 16));
          const _0x2b47c5 = document.createElement("input");
          _0x2b47c5.type = "search";
          _0x2b47c5.placeholder = "Search materials...";
          _0x2b47c5.autocomplete = "off";
          _0x13ddbd.appendChild(_0x2b47c5);
          _0x2fa835.appendChild(_0x13ddbd);
          _0x2b47c5.addEventListener("input", () => {
            const _0x251eb0 = _0x595b62(_0x2b47c5.value);
            _0x2fa835.querySelectorAll(".row").forEach(_0x9b9cb5 => {
              const _0x28c29a = _0x595b62(_0x9b9cb5.querySelector(".name")?.textContent);
              _0x9b9cb5.hidden = _0x251eb0 && !_0x28c29a.includes(_0x251eb0);
            });
          });
        }
        const _0x37ccce = _0x40b6c2("div", "list st");
        _0x37ccce.style.setProperty("--i", "3");
        if (!_0x2e5077.length) {
          const _0x5ab7d4 = _0x40b6c2("div", "empty");
          _0x5ab7d4.appendChild(_0x190c7b("dots", 24));
          _0x5ab7d4.appendChild(document.createTextNode(_0x241e5a ? "Choose a brand to see its materials." : "No materials configured for this category."));
          _0x37ccce.appendChild(_0x5ab7d4);
        } else {
          _0x30ffc9.filter(_0xentry => _0xentry.state !== "excluded").forEach((_0x2f312b, _0x2c4e98) => {
            if (_0x2f312b.state === "pending") {
              const _0x220f11 = {
                item_name: _0x2f312b.raw.type ? _0x2f312b.raw.type + " requires a " + _0x22c1c3 : "Select a " + _0x22c1c3
              };
              const _0x3c598e = _0x1d4a4c(_0x220f11, "pending", _0x2c4e98, "Select " + _0x22c1c3);
              _0x3c598e.disabled = true;
              _0x37ccce.appendChild(_0x3c598e);
              return;
            }
            _0x37ccce.appendChild(_0x1d4a4c(_0x2f312b.resolved, _0x2f312b.state, _0x2c4e98));
          });
        }
        _0x2fa835.appendChild(_0x37ccce);
        const _0xd4ae4b = _0x40b6c2("div", "actions");
        const _0x5079e4 = _0x40b6c2("button", "btn primary st");
        _0x5079e4.style.setProperty("--i", "4");
        if (_0x4c393a || _0x241e5a) {
          _0x5079e4.disabled = true;
          _0x5079e4.appendChild(_0x190c7b("bang", 16));
          _0x5079e4.appendChild(document.createTextNode(" Select a " + _0x22c1c3 + " First"));
        } else if (!_0x5b76e4) {
          _0x5079e4.disabled = true;
          if (_0x2e5077.length) {
            _0x5079e4.classList.add("done");
          }
          _0x5079e4.appendChild(_0x190c7b("check", 16));
          _0x5079e4.appendChild(document.createTextNode(_0x2e5077.length ? " All Materials Present" : " No Materials Configured"));
        } else {
          _0x5079e4.appendChild(_0x190c7b("check", 16));
          _0x5079e4.appendChild(document.createTextNode(" Add " + _0x5b76e4 + " " + (_0xb3196f === "STICKER" ? "Sticker" : "Label") + (_0x5b76e4 === 1 ? "" : "s")));
        }
        _0x5079e4.onclick = async () => {
          if (_0x4c393a || !_0x371118.length) {
            return;
          }
          const _0x4ca982 = _0x26d84a(_0xb3196f, _0x371118);
          if (!_0x4ca982.ok) {
            _0x2def89(_0x4ca982.error, "error");
            return;
          }
          const _0x2e8b60 = _0x4ca982.payload;
          _0x5079e4.disabled = true;
          _0x5079e4.innerHTML = "";
          _0x5079e4.appendChild(_0x40b6c2("span", "spin"));
          _0x5079e4.appendChild(document.createTextNode(" Starting..."));
          await _0xb9a61e(_0xb3196f, _0x2e8b60, {
            closePopup: _0x15fa28,
            showToast: _0x2def89
          });
        };
        _0xd4ae4b.appendChild(_0x5079e4);
        _0x2fa835.appendChild(_0xd4ae4b);
        _0x31b94d(_0x5e3849, _0x2fa835, {
          subtitle: _0x241e5a ? "Select a brand" : _0x34e9a7 + " present · " + (_0x5b76e4 + " missing") + (_0x587d3d ? " · " + _0x587d3d + " waiting" : ""),
          mode: "push",
          onBack: _0x48a6fb,
          backLabel: "Back"
        });
      }
      _0x5c02c4();
    }
    _0x16d98b.onclick = _0x48a6fb;
    console.log("✅ Material Assistant injected with modern UI.");
  };
})();
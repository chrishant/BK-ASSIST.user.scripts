(function () {
  const _0x255769 = window.BKAssist = window.BKAssist || {};
  const _0x4c0401 = "store/items/mat.json";
  const _0x1c1562 = 2;
  const _0x15ecba = 5;
  const _0x667216 = {
    STICKER: {
      title: "Sticker",
      legacyKey: "stickers",
      engine: "engine/assist-engine-sticker.js"
    },
    LABEL: {
      title: "Label",
      legacyKey: "labels",
      engine: "engine/assist-engine-label.js"
    }
  };
  function _0x203237(_0x5bafbb) {
    const _0x4797d1 = _0x5bafbb.includes("?") ? "&" : "?";
    return "" + _0x5bafbb + _0x4797d1 + "_=" + Date.now();
  }
  async function _0x5705c8() {
    const _0x4ac73f = "bk_auth_hash";
    let _0x5e6267 = localStorage.getItem(_0x4ac73f);
    if (!_0x5e6267) {
      const _0x7fb6e8 = prompt("Enter BK Assistant Access Key:");
      if (!_0x7fb6e8) {
        return false;
      }
      const _0x552cc2 = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(_0x7fb6e8));
      _0x5e6267 = [...new Uint8Array(_0x552cc2)].map(_0x5dddb7 => _0x5dddb7.toString(16).padStart(2, "0")).join("");
    }
    const _0x2cd722 = await fetch("https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/HASH-KEY/keys.json", {
      cache: "no-store"
    });
    if (!_0x2cd722.ok) {
      alert("❌ Key server unreachable");
      return false;
    }
    const _0x994ec2 = await _0x2cd722.json();
    const _0x41c49c = new Date();
    const _0x307cca = _0x994ec2.keys.find(_0x632724 => _0x632724.hash === _0x5e6267 && _0x632724.active && new Date(_0x632724.expiry) >= _0x41c49c);
    if (!_0x307cca) {
      localStorage.removeItem(_0x4ac73f);
      alert("❌ Access revoked or expired");
      return false;
    }
    localStorage.setItem(_0x4ac73f, _0x5e6267);
    return true;
  }
  let _0x28d5cc = null;
  let _0x50d7fd = null;
  let _0x3dba0c = null;
  function _0x41189f(_0x405867) {
    return (_0x405867 || "").toString().trim().replace(/\s+/g, " ").toUpperCase();
  }
  function _0x3f0c8b(_0x3fe2e1) {
    const _0x1a3e1a = {};
    Object.entries(_0x3fe2e1).forEach(([_0x1ba333, _0x3c2699]) => {
      const _0x2d5952 = _0x3c2699.brand || _0x1ba333;
      const _0x594da8 = [];
      Object.entries(_0x667216).forEach(([_0x9a1272, _0x24b4a3]) => {
        (_0x3c2699[_0x24b4a3.legacyKey] || []).forEach(_0x5a2978 => {
          if (_0x5a2978.needsColor) {
            _0x594da8.push({
              category: _0x9a1272,
              type: _0x5a2978.type,
              filterText: _0x5a2978.filterText,
              variants: (_0x5a2978.variants || []).map(_0xf8c87a => ({
                options: {
                  color: _0xf8c87a.color
                },
                brand: _0xf8c87a.brand,
                item_id: _0xf8c87a.item_id,
                item_name: _0xf8c87a.item_name,
                rate: _0xf8c87a.rate,
                excess: _0xf8c87a.excess,
                avg: _0xf8c87a.avg
              }))
            });
          } else {
            _0x594da8.push({
              category: _0x9a1272,
              ..._0x5a2978
            });
          }
        });
      });
      const _0x13ba8a = {
        [_0x2d5952]: {}
      };
      _0x594da8.forEach(_0x35c170 => (_0x35c170.variants || []).forEach(_0x45735b => {
        if (_0x45735b.brand) {
          _0x13ba8a[_0x45735b.brand] = {};
        }
      }));
      _0x1a3e1a[_0x1ba333] = {
        aliases: [],
        defaultBrand: _0x2d5952,
        common: _0x594da8,
        brands: _0x13ba8a
      };
    });
    console.warn("⚠ mat.json is in the old format — migrated in memory.");
    return {
      schema: _0x1c1562,
      defaults: {
        excess: _0x15ecba
      },
      categories: _0x667216,
      buyers: _0x1a3e1a
    };
  }
  function _0x5718cb(_0x1e8a6d) {
    const _0xe15dcf = _0x1e8a6d && _0x1e8a6d.schema ? _0x1e8a6d : _0x3f0c8b(_0x1e8a6d || {});
    _0xe15dcf.defaults = _0xe15dcf.defaults || {
      excess: _0x15ecba
    };
    _0xe15dcf.categories = _0xe15dcf.categories || _0x667216;
    _0xe15dcf.buyers = _0xe15dcf.buyers || {};
    return _0xe15dcf;
  }
  function _0x34a3ec(_0x59e486) {
    const _0xaefbdf = [];
    if (_0x59e486.schema !== _0x1c1562) {
      _0xaefbdf.push("schema is " + _0x59e486.schema + ", core expects " + _0x1c1562);
    }
    const _0x35bce1 = _0x59e486.categories || {};
    const _0x49b176 = new Map();
    let _0x2ca68e = null;
    const _0x3965ce = new Set();
    const _0x4e5eb2 = (_0x2ccd69, _0x5a6efb, _0x4e7632) => {
      if (!_0x35bce1[_0x5a6efb.category]) {
        _0xaefbdf.push(_0x2ccd69 + ": unknown category \"" + _0x5a6efb.category + "\" on \"" + _0x5a6efb.type + "\"");
      }
      [].concat(_0x4e7632 ?? _0x5a6efb.brand ?? "*").forEach(_0x5c5457 => {
        const _0xbcee4d = _0x41189f(_0x5c5457) + "|" + _0x41189f(_0x5a6efb.type);
        if (_0x3965ce.has(_0xbcee4d)) {
          _0xaefbdf.push(_0x2ccd69 + ": duplicate \"" + _0x5a6efb.type + "\" for brand \"" + _0x5c5457 + "\" (" + (_0x5a6efb.item_name || "") + ")");
        }
        _0x3965ce.add(_0xbcee4d);
      });
      [].concat(_0x5a6efb.brand || []).forEach(_0x300b1c => {
        if (_0x2ca68e && !_0x2ca68e.includes(_0x300b1c)) {
          _0xaefbdf.push(_0x2ccd69 + ": \"" + _0x5a6efb.type + "\" uses brand \"" + _0x300b1c + "\" not listed in brands");
        }
      });
      (_0x5a6efb.variants || [_0x5a6efb]).forEach(_0x31c361 => {
        const _0x5a9df7 = _0x2ccd69 + ": " + (_0x31c361.item_name || _0x5a6efb.type);
        if (_0x31c361.rate == null) {
          _0xaefbdf.push(_0x5a9df7 + " has no rate");
        }
        if (_0x31c361.item_id == null) {
          _0xaefbdf.push(_0x5a9df7 + " has no item_id");
        }
        if (_0x31c361.brand && _0x2ca68e && !_0x2ca68e.includes(_0x31c361.brand)) {
          _0xaefbdf.push(_0x5a9df7 + " uses brand \"" + _0x31c361.brand + "\" not listed in brands");
        }
        if (_0x31c361.item_id != null) {
          const _0x4950aa = _0x49b176.get(_0x31c361.item_id);
          if (_0x4950aa && _0x4950aa !== _0x31c361.item_name) {
            _0xaefbdf.push(_0x5a9df7 + " shares item_id " + _0x31c361.item_id + " with \"" + _0x4950aa + "\"");
          }
          _0x49b176.set(_0x31c361.item_id, _0x31c361.item_name);
        }
      });
    };
    Object.entries(_0x59e486.buyers || {}).forEach(([_0x1475de, _0x6405d4]) => {
      _0x2ca68e = Object.keys(_0x6405d4.brands || {});
      _0x3965ce.clear();
      const _0x41ac5c = new Set((_0x6405d4.common || []).map(_0x2abd9a => _0x41189f(_0x2abd9a.type)));
      (_0x6405d4.items || []).forEach(_0x4e970d => {
        if (_0x4e970d.brand && _0x41ac5c.has(_0x41189f(_0x4e970d.type))) {
          _0xaefbdf.push(_0x1475de + ": \"" + _0x4e970d.type + "\" is in common and also tagged for brand " + ("\"" + [].concat(_0x4e970d.brand).join(", ") + "\" (" + (_0x4e970d.item_name || "") + ") - it will show twice"));
        }
      });
      (_0x6405d4.common || []).forEach(_0x5ef04d => _0x4e5eb2(_0x1475de + "/common", _0x5ef04d));
      (_0x6405d4.items || []).forEach(_0x376f1b => _0x4e5eb2(_0x1475de + "/items", _0x376f1b));
      if (_0x6405d4.defaultBrand && !(_0x6405d4.brands || {})[_0x6405d4.defaultBrand]) {
        _0xaefbdf.push(_0x1475de + ": defaultBrand \"" + _0x6405d4.defaultBrand + "\" is not in brands");
      }
      Object.entries(_0x6405d4.brands || {}).forEach(([_0x1cb3d4, _0x78d601]) => {
        const _0x4861b0 = [...(_0x6405d4.common || []), ...(_0x6405d4.items || [])];
        if (_0x6405d4.brandSelect === "user" && !(_0x78d601.items || []).length && !_0x4861b0.some(_0x345b85 => _0x345b85.brand && _0x688c37(_0x345b85.brand, _0x1cb3d4))) {
          _0xaefbdf.push(_0x1475de + "/" + _0x1cb3d4 + ": brand has no items yet");
        }
        (_0x78d601.items || []).forEach(_0x162e67 => _0x4e5eb2(_0x1475de + "/" + _0x1cb3d4, _0x162e67, _0x1cb3d4));
      });
    });
    return _0xaefbdf;
  }
  async function _0x192f6a() {
    const _0x5e555f = await _0x5705c8();
    if (!_0x5e555f) {
      console.warn("✘ Material Assistant not started — access key check failed.");
      return false;
    }
    try {
      const _0x529218 = await _0x255769.fetchRepo(_0x4c0401);
      if (!_0x529218.ok) {
        throw new Error("HTTP " + _0x529218.status);
      }
      _0x28d5cc = _0x5718cb(await _0x529218.json());
      _0x34a3ec(_0x28d5cc).forEach(_0x4fa4fb => console.warn("⚠ mat.json:", _0x4fa4fb));
      console.log("✅ Loaded materials data (" + _0x4c0401 + ")");
      return true;
    } catch (_0x3cf665) {
      const _0x1db123 = "Failed to load materials.json (" + _0x3cf665.message + "). Material Assistant will not be available.";
      console.error("✘ " + _0x1db123);
      alert("✘ Material Assistant\n\n" + _0x1db123);
      return false;
    }
  }
  function _0x56c8a3(_0x3ae007) {
    const _0x5446fa = document.querySelector(_0x3ae007);
    if (_0x5446fa) {
      return angular.element(_0x5446fa).scope();
    } else {
      return null;
    }
  }
  function _0x59b03f() {
    if (!_0x28d5cc) {
      return null;
    }
    const _0x18e4c6 = _0x41189f(_0x56c8a3("#AsstCtrlMainDiv_input_item")?.main_model?.buyer_name);
    let _0x2f8195 = null;
    let _0x546d48 = 0;
    Object.entries(_0x28d5cc.buyers).forEach(([_0x1f13c9, _0x52fa7c]) => {
      [_0x1f13c9, ...(_0x52fa7c.aliases || [])].forEach(_0xb3fa2f => {
        const _0x19b62e = _0x41189f(_0xb3fa2f);
        if (_0x19b62e && _0x18e4c6.includes(_0x19b62e) && _0x19b62e.length > _0x546d48) {
          _0x2f8195 = _0x1f13c9;
          _0x546d48 = _0x19b62e.length;
        }
      });
    });
    if (!_0x2f8195) {
      console.warn("No material configuration found for buyer:", _0x18e4c6);
    }
    return _0x2f8195;
  }
  function _0xc7fa23() {
    const _0x9e3476 = _0x59b03f();
    if (_0x9e3476) {
      return _0x28d5cc.buyers[_0x9e3476];
    } else {
      return null;
    }
  }
  function _0x45e4ce() {
    const _0x2ba30e = _0xc7fa23();
    if (_0x2ba30e) {
      return Object.keys(_0x2ba30e.brands || {});
    } else {
      return [];
    }
  }
  function _0x1fcf3c(_0x19b7e2) {
    if (_0x19b7e2 == null) {
      _0x50d7fd = null;
      _0x3dba0c = null;
      return true;
    }
    const _0x56d57e = _0x45e4ce().find(_0x5e8e93 => _0x41189f(_0x5e8e93) === _0x41189f(_0x19b7e2));
    if (!_0x56d57e) {
      console.warn("Unknown brand for this buyer:", _0x19b7e2);
      return false;
    }
    _0x50d7fd = _0x56d57e;
    _0x3dba0c = _0x59b03f();
    return true;
  }
  function _0x456440() {
    const _0x87a897 = _0xc7fa23();
    if (!_0x87a897) {
      return null;
    }
    const _0x24b939 = Object.keys(_0x87a897.brands || {});
    if (_0x50d7fd && _0x3dba0c === _0x59b03f() && _0x24b939.includes(_0x50d7fd)) {
      return _0x50d7fd;
    }
    if (_0x87a897.defaultBrand && _0x24b939.includes(_0x87a897.defaultBrand)) {
      return _0x87a897.defaultBrand;
    }
    return _0x24b939[0] || null;
  }
  function _0x42286f() {
    const _0x1c4e6f = _0xc7fa23();
    if (!_0x1c4e6f) {
      return "single";
    }
    if (_0x1c4e6f.brandSelect) {
      return _0x1c4e6f.brandSelect;
    }
    const _0x3617c5 = Object.values(_0x1c4e6f.brands || {});
    if (_0x3617c5.length <= 1) {
      return "single";
    }
    const _0x329037 = [...(_0x1c4e6f.common || []), ...(_0x1c4e6f.items || [])].some(_0x4a7c69 => _0x4a7c69.brand);
    if (_0x329037 || _0x3617c5.some(_0x36decf => (_0x36decf.items || []).length)) {
      return "user";
    } else {
      return "variant";
    }
  }
  function _0x30e259() {
    return !!_0x50d7fd && _0x3dba0c === _0x59b03f() && !!_0x45e4ce().includes(_0x50d7fd);
  }
  function _0x58c74b(_0xad9727) {
    const _0x17b540 = _0xc7fa23();
    const _0x11a262 = _0x41189f(_0xad9727);
    if (!_0x17b540 || !_0x11a262) {
      return null;
    }
    let _0x1e7d8e = null;
    let _0x188b73 = 0;
    Object.entries(_0x17b540.brands || {}).forEach(([_0x4ad2c9, _0x3499b6]) => {
      [_0x4ad2c9, ...(_0x3499b6.aliases || [])].forEach(_0x4eab1e => {
        const _0x192bb0 = _0x41189f(_0x4eab1e);
        if (_0x192bb0 && _0x11a262.includes(_0x192bb0) && _0x192bb0.length > _0x188b73) {
          _0x1e7d8e = _0x4ad2c9;
          _0x188b73 = _0x192bb0.length;
        }
      });
    });
    return _0x1e7d8e;
  }
  function _0x17aeac() {
    return _0x28d5cc?.categories || _0x667216;
  }
  function _0x688c37(_0x3c0f1f, _0x2d8f4d) {
    if (_0x3c0f1f == null) {
      return true;
    }
    return [].concat(_0x3c0f1f).some(_0x4e61e6 => _0x41189f(_0x4e61e6) === _0x41189f(_0x2d8f4d));
  }
  function _0x22f7e1(_0x26ecc3) {
    if (typeof _0x26ecc3 === "string") {
      return _0x26ecc3;
    } else {
      return null;
    }
  }
  function _0x183459(_0xf9000, _0x8d22b) {
    const _0x43529a = _0xc7fa23();
    if (!_0x43529a) {
      return [];
    }
    const _0x3def03 = _0x8d22b || _0x456440();
    const _0xb87e0b = _0x43529a.brands?.[_0x3def03] || {};
    const _0x486dca = (_0xb87e0b.items || []).filter(_0x2a3ee1 => _0x2a3ee1.category === _0xf9000);
    const _0x367aaf = new Set([..._0x486dca.map(_0xbc7ebb => _0xbc7ebb.type), ...(_0xb87e0b.exclude || [])]);
    const _0x13e79e = [...(_0x43529a.common || []), ...(_0x43529a.items || [])].filter(_0x2bd091 => _0x2bd091.category === _0xf9000 && _0x688c37(_0x2bd091.brand, _0x3def03) && !_0x367aaf.has(_0x2bd091.type));
    return [..._0x13e79e, ..._0x486dca];
  }
  function _0x50da03(_0xe005c7) {
    const _0x561723 = {};
    (_0xe005c7 || []).forEach(_0x3cf4c3 => {
      (_0x3cf4c3.variants || []).forEach(_0xf3d309 => {
        Object.entries(_0x3119bc(_0xf3d309)).forEach(([_0x4aa46f, _0x36b653]) => {
          (_0x561723[_0x4aa46f] = _0x561723[_0x4aa46f] || new Set()).add(_0x36b653);
        });
      });
    });
    return Object.fromEntries(Object.entries(_0x561723).map(([_0x3302b5, _0x53fb6b]) => [_0x3302b5, [..._0x53fb6b]]));
  }
  function _0x3119bc(_0x56a26f) {
    if (_0x56a26f.options) {
      return _0x56a26f.options;
    }
    if (_0x56a26f.color) {
      return {
        color: _0x56a26f.color
      };
    } else {
      return {};
    }
  }
  function _0x580578(_0x2a1efd) {
    const _0x2cb61f = _0xc7fa23();
    if (!_0x2cb61f) {
      return false;
    }
    const _0x3ae0c6 = [...(_0x2cb61f.common || []), ...(_0x2cb61f.items || [])].some(_0x4259d9 => _0x4259d9.category === _0x2a1efd && _0x4259d9.brand);
    const _0x42a792 = Object.values(_0x2cb61f.brands || {}).some(_0x425e67 => (_0x425e67.items || []).some(_0x246304 => _0x246304.category === _0x2a1efd));
    return _0x3ae0c6 || _0x42a792;
  }
  function _0x1f6559(_0xefda64 = {}, _0x309849) {
    const _0x52bc75 = [];
    if (_0x42286f() === "user" && (!_0x309849 || _0x580578(_0x309849))) {
      _0x52bc75.push({
        key: "brand",
        label: "Brand",
        options: _0x45e4ce(),
        value: _0x30e259() ? _0x456440() : null
      });
    }
    const _0x49a029 = (_0x309849 ? [_0x309849] : Object.keys(_0x17aeac())).flatMap(_0x4d2c7d => _0x183459(_0x4d2c7d));
    Object.entries(_0x50da03(_0x49a029)).forEach(([_0x3554a9, _0x2b1169]) => {
      _0x52bc75.push({
        key: _0x3554a9,
        label: _0x3554a9.charAt(0).toUpperCase() + _0x3554a9.slice(1),
        options: _0x2b1169,
        value: _0xefda64[_0x3554a9] || null
      });
    });
    return _0x52bc75;
  }
  function _0x110f33(_0x2b00d4) {
    const _0x1fbf53 = _0x41189f(_0x2b00d4);
    return Object.entries(_0x17aeac()).find(([_0x35e2f7, _0x306bac]) => _0x41189f(_0x35e2f7) === _0x1fbf53 || _0x41189f(_0x306bac.legacyKey) === _0x1fbf53)?.[0] || null;
  }
  function _0x3acffc(_0x312a07) {
    if (!_0x312a07.variants) {
      return {
        ..._0x312a07
      };
    }
    return {
      category: _0x312a07.category,
      type: _0x312a07.type,
      filterText: _0x312a07.filterText,
      needsColor: true,
      excess: _0x312a07.excess,
      avg: _0x312a07.avg,
      variants: _0x312a07.variants.map(_0x17899f => ({
        color: _0x3119bc(_0x17899f).color,
        brand: _0x17899f.brand,
        options: _0x3119bc(_0x17899f),
        item_id: _0x17899f.item_id,
        item_name: _0x17899f.item_name,
        rate: _0x17899f.rate,
        excess: _0x17899f.excess,
        avg: _0x17899f.avg
      }))
    };
  }
  function _0xe08e44(_0x59c5ea, _0x151b05) {
    const _0xb7bd38 = _0x110f33(_0x59c5ea);
    if (!_0xb7bd38) {
      return [];
    }
    return _0x183459(_0xb7bd38, _0x151b05).map(_0x3acffc);
  }
  function _0x19e45d() {
    return _0x456440();
  }
  function _0x353fcd(_0x179c09) {
    const _0x4a2c6d = Object.keys(_0x17aeac()).flatMap(_0x22032a => _0x183459(_0x22032a, _0x179c09));
    return _0x50da03(_0x4a2c6d).color || [];
  }
  function _0x3a2bdd(_0x5bde13) {
    const _0x361f4f = new Set();
    _0x5bde13.forEach(_0x5585a3 => {
      (_0x5585a3.variants || []).forEach(_0x5e6a8f => {
        const _0x1723a1 = _0x3119bc(_0x5e6a8f).color;
        if (_0x1723a1) {
          _0x361f4f.add(_0x1723a1);
        }
      });
    });
    return [..._0x361f4f];
  }
  function _0x3a3340(_0xa3a3f, _0x474345) {
    if (!_0xa3a3f.variants) {
      return _0xed3d4b(_0xa3a3f, _0xa3a3f, {});
    }
    const _0x9e14a1 = {};
    if (typeof _0x474345 === "string") {
      if (_0x474345) {
        _0x9e14a1.color = _0x41189f(_0x474345);
      }
    } else {
      Object.entries(_0x474345 || {}).forEach(([_0x2496a9, _0x144216]) => {
        _0x9e14a1[_0x2496a9.toLowerCase()] = _0x41189f(_0x144216);
      });
    }
    const _0x230202 = _0xa3a3f.variants.find(_0x590c65 => {
      const _0x1edaf5 = Object.entries(_0x3119bc(_0x590c65));
      return _0x1edaf5.length > 0 && _0x1edaf5.every(([_0x123416, _0x48cfa0]) => _0x9e14a1[_0x123416.toLowerCase()] === _0x41189f(_0x48cfa0));
    });
    if (!_0x230202) {
      return null;
    }
    return _0xed3d4b(_0xa3a3f, _0x230202, _0x3119bc(_0x230202));
  }
  function _0xed3d4b(_0x4afe4e, _0x330296, _0xb8301) {
    return {
      category: _0x4afe4e.category,
      type: _0x4afe4e.type,
      item_id: _0x330296.item_id,
      item_name: _0x330296.item_name,
      filterText: _0x330296.filterText ?? _0x4afe4e.filterText,
      rate: _0x330296.rate,
      excess: _0x330296.excess ?? _0x4afe4e.excess,
      avg: _0x330296.avg ?? _0x4afe4e.avg,
      brand: _0x22f7e1(_0x330296.brand) ?? _0x22f7e1(_0x4afe4e.brand),
      options: _0xb8301,
      color: _0xb8301.color ?? null
    };
  }
  function _0x2a4369() {
    const _0x28046c = _0x56c8a3("#AsstCtrlMainDiv_input_item");
    return _0x28046c?.so_component_items_list || [];
  }
  function _0xbbbd7d(_0xb37f85) {
    const _0x728f50 = _0x2a4369();
    return _0x728f50.some(_0x2ea275 => _0x2ea275.item_id === _0xb37f85.item_id || _0x41189f(_0x2ea275.item_name) === _0x41189f(_0xb37f85.item_name));
  }
  function _0x3a8eb2(_0x1b110e, _0x51d676) {
    const _0x20227c = [];
    const _0x3a9529 = [];
    let _0x2db083 = false;
    _0x1b110e.forEach(_0x14e0b4 => {
      const _0x431f84 = _0x3a3340(_0x14e0b4, _0x51d676);
      if (!_0x431f84) {
        const selectedColor = typeof _0x51d676 === "string" ? _0x51d676 : _0x51d676?.color;
        const hasSelectedVariant = (_0x14e0b4.variants || []).some(
          variant => _0x41189f(_0x3119bc(variant).color) === _0x41189f(selectedColor)
        );
        if (selectedColor && _0x14e0b4.variants?.length && !hasSelectedVariant) {
          _0x20227c.push({
            raw: _0x14e0b4,
            resolved: null,
            state: "excluded"
          });
          return;
        }
        _0x2db083 = true;
        _0x20227c.push({
          raw: _0x14e0b4,
          resolved: null,
          state: "pending"
        });
        return;
      }
      const _0x10532d = _0xbbbd7d(_0x431f84);
      if (!_0x10532d) {
        _0x3a9529.push(_0x431f84);
      }
      _0x20227c.push({
        raw: _0x14e0b4,
        resolved: _0x431f84,
        state: _0x10532d ? "ok" : "missing"
      });
    });
    return {
      entries: _0x20227c,
      missingItems: _0x3a9529,
      hasPending: _0x2db083
    };
  }
  function _0x12481b(_0x40ec2f, _0xbd4a8, _0x1e7db2) {
    if (!_0x17aeac()[_0x40ec2f]) {
      return {
        ok: false,
        error: "Unknown category \"" + _0x40ec2f + "\"."
      };
    }
    const _0x5b99e5 = _0x1e7db2 || _0x456440();
    if (!_0x5b99e5) {
      return {
        ok: false,
        error: "Unable to resolve buyer brand."
      };
    }
    if (!_0x1e7db2 && _0xc7fa23()?.requireBrand && _0x42286f() === "user" && !_0x30e259()) {
      return {
        ok: false,
        error: "Select a brand first."
      };
    }
    const _0x232e29 = _0xbd4a8.filter(_0x3dd684 => _0x3dd684.rate == null);
    if (_0x232e29.length) {
      console.error("Items missing rate:", _0x232e29);
      return {
        ok: false,
        error: _0x232e29.length + " material(s) have no rate configured."
      };
    }
    const _0x3e25ab = _0xbd4a8.filter(_0x4b6e5b => _0x4b6e5b.avg == null);
    if (_0x3e25ab.length) {
      console.warn(_0x3e25ab.length + " item(s) have no \"avg\" in mat.json:", _0x3e25ab.map(_0x50dbe9 => _0x50dbe9.item_name));
    }
    const _0x4ec2da = _0x28d5cc?.defaults?.excess ?? _0x15ecba;
    const _0x789fd6 = _0x42286f() === "user";
    const _0x3c48ed = _0xbd4a8.map(_0x27842b => {
      const _0x3658f9 = _0x27842b.color != null && _0x41189f(_0x27842b.item_name).includes(_0x41189f(_0x27842b.color));
      const _0x34c47a = {
        ...(_0x27842b.options || {})
      };
      if (!_0x3658f9) {
        delete _0x34c47a.color;
      }
      return {
        filterText: _0x27842b.filterText ?? _0x40ec2f,
        type: _0x27842b.type,
        brand: _0x27842b.brand || (_0x789fd6 ? null : _0x5b99e5),
        color: _0x3658f9 ? _0x27842b.color : null,
        options: _0x34c47a,
        rate: _0x27842b.rate,
        excess: _0x27842b.excess ?? _0x4ec2da,
        avg: _0x27842b.avg ?? null,
        item_id: _0x27842b.item_id,
        item_name: _0x27842b.item_name
      };
    });
    return {
      ok: true,
      payload: _0x3c48ed
    };
  }
  async function _0x1407d3(_0xba6f1d, _0x12b178, _0x4b8b16 = {}) {
    const _0x4b8842 = _0x4b8b16.closePopup || (() => {});
    const _0x2aadbd = _0x4b8b16.showToast || (() => ({
      update() {}
    }));
    window.bkPendingBomItems = _0x12b178;
    window.dispatchEvent(new CustomEvent("bk:missing-items-ready", {
      detail: _0x12b178
    }));
    console.log("📦 Handed off " + _0x12b178.length + " item(s) " + ("to BOM automation [" + _0xba6f1d + "]:"));
    console.table(_0x12b178);
    _0x2de899();
    _0x4b8842();
    const _0x1a6b07 = _0x17aeac()[_0xba6f1d];
    const _0x5079d6 = _0x1a6b07?.engine;
    if (!_0x5079d6) {
      console.error("✘ No automation script configured for category \"" + _0xba6f1d + "\".");
      _0x2aadbd("Automation script is not configured.", "error");
      return;
    }
    const _0x2053db = _0x2aadbd("Starting " + (_0x1a6b07.title || _0xba6f1d) + " automation...", "loading");
    try {
      const _0x5d25c5 = await _0x255769.fetchRepo(_0x5079d6);
      const _0x25bfde = await _0x5d25c5.text();
      (0, eval)(_0x25bfde);
      _0x2053db.update("Automation started successfully.", "success");
      console.log("🚀 Automation script [" + _0xba6f1d + "] fetched and started.");
    } catch (_0x239f1e) {
      console.error("✘ Failed to fetch/run automation script for " + _0xba6f1d + ":", _0x239f1e);
      _0x2053db.update("Automation failed: " + _0x239f1e.message, "error");
    }
  }
  function _0x2de899() {
    const _0x491c7e = document.querySelector("a[title=\"Bom Item Costing Creation\"]");
    if (!_0x491c7e) {
      console.error("Bom Item Costing Creation button not found.");
      return false;
    }
    _0x491c7e.dispatchEvent(new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      view: window
    }));
    return true;
  }
  _0x255769.core = {
    init: _0x192f6a,
    getBuyerBrand: _0x19e45d,
    getMaterialList: _0xe08e44,
    getBuyerColors: _0x353fcd,
    collectAvailableColors: _0x3a2bdd,
    resolveItem: _0x3a3340,
    isItemInBom: _0xbbbd7d,
    normalize: _0x41189f,
    evaluateItems: _0x3a8eb2,
    buildPayload: _0x12481b,
    runAutomation: _0x1407d3,
    DEFAULT_EXCESS: _0x15ecba,
    getBuyerKey: _0x59b03f,
    getBuyerBrands: _0x45e4ce,
    getCurrentBrand: _0x456440,
    getBrandMode: _0x42286f,
    isBrandChosen: _0x30e259,
    setBrand: _0x1fcf3c,
    matchBrand: _0x58c74b,
    getItems: _0x183459,
    getOptionSets: _0x50da03,
    getSelectors: _0x1f6559,
    categoryDependsOnBrand: _0x580578,
    getCategories: _0x17aeac
  };
})();
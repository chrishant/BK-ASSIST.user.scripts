// ANY-BK: single entry script.
// It checks the current BK URL and injects the matching BK Assist script.
(function () {
  const routes = [
    {
      url: '#/procurement/purchase-order',
      script: 'https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/po-dynamic.user.js'
    },
    {
      url: '#/procurement/receiving',
      script: 'https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/receiving.user.js'
    },
    {
      url: '#/procurement/inspection',
      script: 'https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/inspection-matpur-DySup.user.js'
    }
  ];

  function unlockPage() {
    document.oncontextmenu = null;
    document.onselectstart = null;
    document.ondragstart = null;
    document.onkeydown = null;
    document.onkeyup = null;
    document.onkeypress = null;
    window.onkeydown = null;
    window.onkeyup = null;
    window.onkeypress = null;
    window.addEventListener('keydown', (event) => {
      if (event.key === 'F12' || event.keyCode === 123) {
        event.stopImmediatePropagation();
      }
    }, true);
    document.documentElement.style.userSelect = 'text';
    if (document.body) document.body.style.userSelect = 'text';
    window.addEventListener('contextmenu', (event) => event.stopImmediatePropagation(), true);
  }

  function injectScript(scriptUrl) {
    fetch(scriptUrl)
      .then((response) => response.text())
      .then((code) => {
        const script = document.createElement('script');
        script.textContent = code;
        document.documentElement.appendChild(script);
      })
      .catch((error) => console.error('BK Loader error:', error));
  }

  function routeByUrl() {
    const currentUrl = location.href;
    for (const route of routes) {
      if (currentUrl.includes(route.url)) {
        injectScript(route.script);
        return;
      }
    }
  }

  unlockPage();
  document.addEventListener('DOMContentLoaded', unlockPage);
  routeByUrl();

  let lastUrl = location.href;
  setInterval(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      routeByUrl();
    }
  }, 1000);
})();

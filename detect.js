(async () => {
  const url = 'https://raw.githubusercontent.com/chrishant/BK-ASSIST.user.scripts/main/BK/others/scripts/detector.js?' + Date.now();
  const code = await fetch(url, { cache: 'no-store' }).then(r => r.text());
  return (new Function(code + ';return detectTechStack'))()();
})()

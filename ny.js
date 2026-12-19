(function () {
  if (window.__nyTheme) return;
  window.__nyTheme = 1;

  var BASE = 'https://abuslim.github.io/betna-theme/';
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); }
  // Cairo midnight, 1 January 2027 (UTC+2 in winter, no DST in January)
  var TARGET = Date.UTC(2026, 11, 31, 22, 0, 0);
  function left() {
    var ms = TARGET - Date.now();
    if (ms <= 0) return null;
    var t = Math.floor(ms / 1000);
    return { d: Math.floor(t / 86400), h: Math.floor((t % 86400) / 3600), m: Math.floor((t % 3600) / 60), s: t % 60 };
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  var CSS = [
    '@import url("https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap");',
    ':root{--nyg:#E3C169;--nyg2:#B8912F;--nyc:#FCEFD8}',
    'html body .ab-announce{display:flex!important;flex-wrap:wrap!important;align-items:center;justify-content:center;gap:4px 9px;background:linear-gradient(180deg,#A3242C,#7A1418)!important;border-bottom:1px solid var(--nyg)!important;padding:6px 12px!important;height:auto!important;min-height:36px;line-height:1.55}',
    'html body .ab-announce *{color:var(--nyc)!important}',
    'html body .ab-announce::after{content:"· كل سنة وأنتم طيبين";color:var(--nyc);font-size:12.5px;font-weight:700;line-height:1.4;text-align:center}',
    '@media(max-width:600px){html body .ab-announce::after{font-size:11px}html body .ab-announce{padding:5px 10px!important;gap:2px 6px;min-height:34px}}',
    '#ny-hero{position:relative;max-width:1180px;margin:14px auto 6px;border-radius:18px;overflow:hidden;direction:rtl;font-family:"Cairo",system-ui,sans-serif;background:#6E1116 url("' + BASE + 'ny-1440.png") center/cover no-repeat;aspect-ratio:1440/400;box-shadow:0 16px 36px rgba(90,10,16,.32)}',
    '#ny-hero .ny-scrim{position:absolute;inset:0;background:linear-gradient(270deg,rgba(58,4,8,.86) 0%,rgba(58,4,8,.55) 34%,rgba(58,4,8,.12) 62%,rgba(58,4,8,0) 78%);pointer-events:none}',
    '#ny-hero .ny-txt{position:absolute;top:0;bottom:0;right:4%;width:48%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:8px 0}',
    '#ny-hero .ny-kicker{margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:.34em;color:var(--nyg);text-shadow:0 2px 8px rgba(0,0,0,.5)}',
    '#ny-hero .ny-title{margin:0;font-size:clamp(26px,3.2vw,44px);font-weight:900;line-height:1.3;background:linear-gradient(180deg,#FFF3CE 0%,#EBCB84 38%,#C89B41 58%,#F8E6B6 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 10px rgba(0,0,0,.55))}',
    '#ny-hero .ny-rule{width:74px;height:1px;margin:12px 0 10px;background:linear-gradient(90deg,transparent,var(--nyg),transparent)}',
    '#ny-hero .ny-count{display:flex;align-items:flex-start;justify-content:center;gap:clamp(10px,1.6vw,20px);direction:rtl}',
    '#ny-hero .ny-cell{display:flex;flex-direction:column;align-items:center;min-width:clamp(30px,3.4vw,44px)}',
    '#ny-hero .ny-v{display:block;font-size:clamp(20px,2.5vw,32px);font-weight:900;line-height:1.05;font-variant-numeric:tabular-nums;font-feature-settings:"tnum";background:linear-gradient(180deg,#FFF3CE,#E3C169 45%,#B8912F 70%,#F8E6B6);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 10px rgba(0,0,0,.5))}',
    '#ny-hero .ny-l{display:block;margin-top:3px;font-size:clamp(8px,.85vw,11px);font-weight:700;color:rgba(252,239,216,.82);text-shadow:0 2px 8px rgba(0,0,0,.5)}',
    '#ny-hero .ny-sub{margin:6px 0 0;font-size:clamp(11px,1.2vw,13px);font-weight:400;color:rgba(252,239,216,.85);text-shadow:0 2px 8px rgba(0,0,0,.5)}',
    '#ny-hero.ny-day .ny-count,#ny-hero.ny-day .ny-sub,#ny-hero.ny-day .ny-rule{display:none}',
    '@media(max-width:600px){#ny-hero{max-width:none;margin:10px 10px 2px;border-radius:14px;aspect-ratio:780/460;background-image:url("' + BASE + 'ny-780.png");background-position:center}#ny-hero .ny-scrim{background:linear-gradient(270deg,rgba(58,4,8,.9) 0%,rgba(58,4,8,.72) 40%,rgba(58,4,8,.3) 66%,rgba(58,4,8,.05) 82%)}#ny-hero .ny-txt{right:5%;left:34%;width:auto;padding:0}#ny-hero .ny-kicker{font-size:10px;letter-spacing:.28em;margin-bottom:5px}#ny-hero .ny-title{font-size:21px;line-height:1.35}#ny-hero .ny-rule{width:52px;margin:7px 0 6px}#ny-hero .ny-count{gap:9px}#ny-hero .ny-cell{min-width:26px}#ny-hero .ny-v{font-size:19px}#ny-hero .ny-l{font-size:8px;margin-top:2px}#ny-hero .ny-sub{display:none}}',
    '#ny-bar{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:7px 12px;direction:rtl;font-family:"Cairo",system-ui,sans-serif;background:linear-gradient(180deg,#A3242C,#7A1418);border-bottom:1px solid rgba(227,193,105,.75);box-shadow:0 4px 12px rgba(90,10,16,.18)}',
    '#ny-bar .ny-b-txt{font-size:13px;font-weight:700;color:#FCEFD8;white-space:nowrap}',
    '#ny-bar .ny-b-cd{display:flex;align-items:center;gap:3px;font-size:13px;font-weight:900;color:#E3C169;font-variant-numeric:tabular-nums;font-feature-settings:"tnum";white-space:nowrap}',
    '#ny-bar .ny-b-cd b{font-weight:900;color:#E3C169}',
    '#ny-bar .ny-b-sep{color:rgba(252,239,216,.5);margin:0 2px}',
    '@media(max-width:600px){#ny-bar{gap:6px;padding:6px 8px}#ny-bar .ny-b-txt{font-size:11px}#ny-bar .ny-b-cd{font-size:11px}}',
    'html body .ab-pgrid-price,html body .ab-plist-price,html body .ab-pgrid-price-row,html body .ab-currency{color:#8E6A16!important}',
    'html body .ab-plist-title,html body .ab-pgrid-title,html body .abx-house-title{color:#8E6A16!important}',
    'html body .ab-plist-title::after,html body .ab-pgrid-title::after{content:"";display:block;width:54px;height:2px;background:var(--nyg2);margin:10px auto 0;border-radius:2px}',
    'html body #abx-house .abx-house-sub{color:#8E6A16!important}',
    'html body #abx-house .abx-room-label{background:rgba(110,17,22,.92)!important;color:var(--nyc)!important;border:1px solid rgba(227,193,105,.65)!important}',
    'html body #abx-house .abx-house-figure{box-shadow:0 12px 30px rgba(110,17,22,.20),0 0 0 1px rgba(227,193,105,.4)!important}',
    'html body .ab-icon-btn.cart-btn svg{stroke:#8E6A16!important}',
    'html body .ab-footer{border-top:2px solid var(--nyg2)!important}'
  ].join('\n');

  var timer = null;
  function paintAll() {
    var p = left();
    if (!p) {
      var hs = document.querySelectorAll('#ny-hero');
      for (var x = 0; x < hs.length; x++) hs[x].classList.add('ny-day');
      var bs = document.querySelectorAll('#ny-bar');
      for (var y = 0; y < bs.length; y++) bs[y].style.display = 'none';
      if (timer) { clearInterval(timer); timer = null; }
      return;
    }
    var map = { d: String(p.d), h: pad2(p.h), m: pad2(p.m), s: pad2(p.s) };
    var cells = document.querySelectorAll('#ny-hero .ny-v, #ny-bar .ny-v');
    for (var i = 0; i < cells.length; i++) {
      var k = cells[i].getAttribute('data-k');
      if (map[k] !== undefined) cells[i].textContent = ar(map[k]);
    }
  }
  function isHome() {
    var p = (location.pathname || '/').replace(/\/+$/, '');
    return p === '' || p === '/' || p === '/home';
  }
  function buildBar() {
    if (document.getElementById('ny-bar')) return true;
    var header = document.querySelector('.ab-header');
    if (!header || !header.parentNode) return false;
    var bar = document.createElement('div');
    bar.id = 'ny-bar';
    bar.setAttribute('aria-label', 'كل سنة وأنتم طيبين');
    bar.innerHTML = '<span class="ny-b-txt">كل سنة وأنتم طيبين</span>' +
      '<span class="ny-b-cd"><b class="ny-v" data-k="d">٠</b><span>يوم</span><span class="ny-b-sep">·</span>' +
      '<b class="ny-v" data-k="h">٠٠</b>:<b class="ny-v" data-k="m">٠٠</b>:<b class="ny-v" data-k="s">٠٠</b></span>';
    header.parentNode.insertBefore(bar, header.nextSibling);
    return true;
  }
  function build() {
    if (!isHome()) {
      if (!buildBar()) return false;
      paintAll();
      if (!timer) timer = setInterval(paintAll, 1000);
      return true;
    }
    var host = document.querySelector('#abx-house');
    if (!host || !host.parentNode) return false;
    var hero = document.getElementById('ny-hero');
    if (!hero) {
      hero = document.createElement('section');
      hero.id = 'ny-hero';
      hero.setAttribute('aria-label', 'كل سنة وأنتم طيبين');
      hero.innerHTML = '<div class="ny-scrim"></div><div class="ny-txt">' +
        '<p class="ny-kicker">بيتنا</p>' +
        '<h2 class="ny-title">كل سنة وأنتم طيبين</h2>' +
        '<div class="ny-rule"></div>' +
        '<div class="ny-count">' +
        '<span class="ny-cell"><b class="ny-v" data-k="d">٠٠</b><i class="ny-l">أيام</i></span>' +
        '<span class="ny-cell"><b class="ny-v" data-k="h">٠٠</b><i class="ny-l">ساعات</i></span>' +
        '<span class="ny-cell"><b class="ny-v" data-k="m">٠٠</b><i class="ny-l">دقايق</i></span>' +
        '<span class="ny-cell"><b class="ny-v" data-k="s">٠٠</b><i class="ny-l">ثواني</i></span>' +
        '</div>' +
        '<p class="ny-sub">فاضل على السنة الجديدة</p></div>';
      host.parentNode.insertBefore(hero, host);
    }
    paintAll();
    if (!timer) timer = setInterval(paintAll, 1000);
    return true;
  }

  var s = document.createElement('style');
  s.id = 'ny';
  s.textContent = CSS;
  document.head.appendChild(s);

  var tries = 0;
  if (!build()) {
    var t = setInterval(function () {
      tries++;
      if (build() || tries > 40) clearInterval(t);
    }, 250);
  }
})();

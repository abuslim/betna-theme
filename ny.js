(function () {
  if (window.__nyTheme) return;
  window.__nyTheme = 1;

  var BASE = 'https://abuslim.github.io/betna-theme/';
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); }
  function daysLeft() {
    var now = new Date();
    var target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
    return Math.ceil((target - now) / 86400000);
  }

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
    '#ny-hero .ny-count{display:flex;align-items:baseline;gap:7px;line-height:1}',
    '#ny-hero .ny-num{font-size:clamp(34px,4.2vw,54px);font-weight:900;background:linear-gradient(180deg,#FFF3CE,#E3C169 45%,#B8912F 70%,#F8E6B6);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 10px rgba(0,0,0,.5))}',
    '#ny-hero .ny-unit{font-size:clamp(14px,1.7vw,20px);font-weight:700;color:var(--nyc);text-shadow:0 2px 8px rgba(0,0,0,.5)}',
    '#ny-hero .ny-sub{margin:6px 0 0;font-size:clamp(11px,1.2vw,13px);font-weight:400;color:rgba(252,239,216,.85);text-shadow:0 2px 8px rgba(0,0,0,.5)}',
    '#ny-hero.ny-day .ny-count,#ny-hero.ny-day .ny-sub,#ny-hero.ny-day .ny-rule{display:none}',
    '@media(max-width:600px){#ny-hero{max-width:none;margin:10px 10px 2px;border-radius:14px;aspect-ratio:780/460;background-image:url("' + BASE + 'ny-780.png");background-position:center}#ny-hero .ny-scrim{background:linear-gradient(270deg,rgba(58,4,8,.9) 0%,rgba(58,4,8,.72) 40%,rgba(58,4,8,.3) 66%,rgba(58,4,8,.05) 82%)}#ny-hero .ny-txt{right:5%;left:34%;width:auto;padding:0}#ny-hero .ny-kicker{font-size:10px;letter-spacing:.28em;margin-bottom:5px}#ny-hero .ny-title{font-size:21px;line-height:1.35}#ny-hero .ny-rule{width:52px;margin:8px 0 7px}#ny-hero .ny-num{font-size:31px}#ny-hero .ny-unit{font-size:14px}#ny-hero .ny-sub{font-size:10.5px;margin-top:4px}}',
    'html body .ab-pgrid-price,html body .ab-plist-price,html body .ab-pgrid-price-row,html body .ab-currency{color:#8E6A16!important}',
    'html body .ab-plist-title,html body .ab-pgrid-title,html body .abx-house-title{color:#8E6A16!important}',
    'html body .ab-plist-title::after,html body .ab-pgrid-title::after{content:"";display:block;width:54px;height:2px;background:var(--nyg2);margin:10px auto 0;border-radius:2px}',
    'html body #abx-house .abx-house-sub{color:#8E6A16!important}',
    'html body #abx-house .abx-room-label{background:rgba(110,17,22,.92)!important;color:var(--nyc)!important;border:1px solid rgba(227,193,105,.65)!important}',
    'html body #abx-house .abx-house-figure{box-shadow:0 12px 30px rgba(110,17,22,.20),0 0 0 1px rgba(227,193,105,.4)!important}',
    'html body .ab-icon-btn.cart-btn svg{stroke:#8E6A16!important}',
    'html body .ab-footer{border-top:2px solid var(--nyg2)!important}'
  ].join('\n');

  function build() {
    var d = daysLeft();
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
        '<div class="ny-count"><span class="ny-num"></span><span class="ny-unit">يوم</span></div>' +
        '<p class="ny-sub">فاضل على السنة الجديدة</p></div>';
      host.parentNode.insertBefore(hero, host);
    }
    var num = hero.querySelector('.ny-num');
    if (d > 0) { hero.classList.remove('ny-day'); if (num) num.textContent = ar(d); }
    else { hero.classList.add('ny-day'); }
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

(function () {
  if (window.__nyTheme) return;
  window.__nyTheme = 1;

  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); }
  function daysLeft() {
    var now = new Date();
    var target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
    return Math.ceil((target - now) / 86400000);
  }

  var CSS = [
    ':root{--nyg:#E3C169;--nyg2:#B8912F;--nyred:#9B2028;--nyred2:#6E1116;--nyc:#FCEFD8}',
    /* announcement bar */
    'html body .ab-announce{display:flex!important;flex-wrap:wrap!important;align-items:center;justify-content:center;gap:4px 9px;background:linear-gradient(180deg,#9B2028,#7A1418)!important;border-bottom:1px solid var(--nyg)!important;padding:6px 12px!important;height:auto!important;min-height:36px;line-height:1.55}',
    'html body .ab-announce *{color:var(--nyc)!important}',
    'html body .ab-announce::after{content:"· كل سنة وأنتم طيبين";color:var(--nyc);font-size:12.5px;font-weight:700;line-height:1.4;text-align:center}',
    '@media(max-width:600px){html body .ab-announce::after{font-size:11px}html body .ab-announce{padding:5px 10px!important;gap:2px 6px;min-height:34px}}',
    /* hero banner */
    '#ny-hero{position:relative;overflow:hidden;margin:14px 12px 4px;border-radius:20px;padding:26px 18px 24px;text-align:center;direction:rtl;background:radial-gradient(120% 90% at 82% 6%,rgba(227,193,105,.34) 0%,rgba(227,193,105,0) 58%),linear-gradient(165deg,#A3242C 0%,#8A1A20 48%,#6E1116 100%);border:1px solid rgba(227,193,105,.6);box-shadow:0 14px 34px rgba(110,17,22,.30),inset 0 1px 0 rgba(247,235,208,.10);font-family:inherit}',
    '#ny-hero::before{content:"";position:absolute;inset:6px;border:1px solid rgba(227,193,105,.32);border-radius:14px;pointer-events:none}',
    '#ny-hero .ny-star{position:absolute;color:var(--nyg);opacity:.85;font-size:15px;line-height:1;pointer-events:none}',
    '#ny-hero .ny-star.s1{top:14px;inset-inline-start:16px}',
    '#ny-hero .ny-star.s2{top:20px;inset-inline-end:18px;font-size:12px;opacity:.7}',
    '#ny-hero .ny-star.s3{bottom:16px;inset-inline-start:24px;font-size:11px;opacity:.6}',
    '#ny-hero .ny-kicker{position:relative;margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.18em;color:var(--nyg);text-transform:uppercase}',
    '#ny-hero .ny-title{position:relative;margin:0;font-size:clamp(25px,5.2vw,42px);font-weight:800;line-height:1.25;color:var(--nyc);text-shadow:0 2px 18px rgba(227,193,105,.3)}',
    '#ny-hero .ny-rule{position:relative;width:78px;height:2px;margin:14px auto 12px;background:linear-gradient(90deg,transparent,var(--nyg),transparent)}',
    '#ny-hero .ny-count{position:relative;display:flex;align-items:baseline;justify-content:center;gap:8px}',
    '#ny-hero .ny-num{font-size:clamp(46px,11vw,76px);font-weight:800;line-height:1;color:var(--nyg);letter-spacing:.02em;text-shadow:0 6px 24px rgba(227,193,105,.4)}',
    '#ny-hero .ny-unit{font-size:clamp(15px,3.4vw,20px);font-weight:700;color:var(--nyc)}',
    '#ny-hero .ny-sub{position:relative;margin:8px 0 0;font-size:clamp(11px,2.8vw,13px);color:rgba(247,235,208,.78);letter-spacing:.02em}',
    '#ny-hero.ny-day .ny-count,#ny-hero.ny-day .ny-sub,#ny-hero.ny-day .ny-rule{display:none}',
    '@media(max-width:600px){#ny-hero{margin:10px 10px 2px;padding:22px 14px 20px;border-radius:16px}#ny-hero::before{inset:5px;border-radius:12px}#ny-hero .ny-kicker{font-size:11px;margin-bottom:8px}#ny-hero .ny-rule{margin:11px auto 10px;width:64px}}',
    /* gold carried through the page */
    'html body .ab-pgrid-price,html body .ab-plist-price,html body .ab-pgrid-price-row,html body .ab-currency{color:#8E6A16!important}',
    'html body .ab-plist-title,html body .ab-pgrid-title,html body .abx-house-title{color:#8E6A16!important}',
    'html body .ab-plist-title::after,html body .ab-pgrid-title::after{content:"";display:block;width:54px;height:2px;background:var(--nyg2);margin:10px auto 0;border-radius:2px}',
    'html body #abx-house .abx-house-sub{color:#8E6A16!important}',
    'html body #abx-house .abx-room-label{background:rgba(110,17,22,.92)!important;color:var(--nyc)!important;border:1px solid rgba(227,193,105,.65)!important}',
    'html body #abx-house .abx-room:hover::after,html body #abx-house .abx-room:focus-visible::after{border-color:rgba(227,193,105,.8)!important}',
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
      hero.innerHTML = '<span class="ny-star s1">✦</span><span class="ny-star s2">✧</span><span class="ny-star s3">✦</span>' +
        '<p class="ny-kicker">بيتنا</p>' +
        '<h2 class="ny-title">كل سنة وأنتم طيبين</h2>' +
        '<div class="ny-rule"></div>' +
        '<div class="ny-count"><span class="ny-num"></span><span class="ny-unit">يوم</span></div>' +
        '<p class="ny-sub">فاضل على السنة الجديدة</p>';
      host.parentNode.insertBefore(hero, host);
    }
    var num = hero.querySelector('.ny-num');
    if (d > 0) {
      hero.classList.remove('ny-day');
      if (num) num.textContent = ar(d);
    } else {
      hero.classList.add('ny-day');
    }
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

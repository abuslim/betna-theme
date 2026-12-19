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

  var TREE = '<svg class="ny-tree" viewBox="0 0 44 58" aria-hidden="true" fill="none" stroke="#E3C169" stroke-width="2.2" stroke-linejoin="round">' +
    '<path d="M22 6 L33 22 H11 Z"/><path d="M22 17 L37 36 H7 Z"/><path d="M22 30 L41 50 H3 Z"/>' +
    '<path d="M22 50 v6"/><path d="M16 56 h12"/>' +
    '<path d="M22 1.5 l1.6 3.2 3.4.5-2.5 2.4.6 3.4-3.1-1.7-3.1 1.7.6-3.4-2.5-2.4 3.4-.5z" fill="#E3C169" stroke="none"/></svg>';

  var CSS = [
    ':root{--nyg:#E3C169;--nyg2:#B8912F;--nyred:#A3242C;--nyred2:#6E1116;--nyc:#FCEFD8}',
    /* announcement bar */
    'html body .ab-announce{display:flex!important;flex-wrap:wrap!important;align-items:center;justify-content:center;gap:4px 9px;background:linear-gradient(180deg,#A3242C,#7A1418)!important;border-bottom:1px solid var(--nyg)!important;padding:6px 12px!important;height:auto!important;min-height:36px;line-height:1.55}',
    'html body .ab-announce *{color:var(--nyc)!important}',
    'html body .ab-announce::after{content:"· كل سنة وأنتم طيبين";color:var(--nyc);font-size:12.5px;font-weight:700;line-height:1.4;text-align:center}',
    '@media(max-width:600px){html body .ab-announce::after{font-size:11px}html body .ab-announce{padding:5px 10px!important;gap:2px 6px;min-height:34px}}',
    /* banner */
    '#ny-hero{position:relative;overflow:hidden;max-width:1000px;margin:14px auto 4px;border-radius:20px;padding:30px 18px 26px;text-align:center;direction:rtl;background:radial-gradient(115% 85% at 80% 4%,rgba(227,193,105,.34) 0%,rgba(227,193,105,0) 58%),linear-gradient(165deg,#A3242C 0%,#8A1A20 48%,#6E1116 100%);border:1px solid rgba(227,193,105,.62);box-shadow:0 14px 34px rgba(110,17,22,.30),inset 0 1px 0 rgba(252,239,216,.12);font-family:inherit}',
    '#ny-hero::before{content:"";position:absolute;inset:6px;border:1px solid rgba(227,193,105,.34);border-radius:14px;pointer-events:none}',
    '#ny-hero .ny-garland{position:absolute;top:0;left:0;right:0;height:12px;background-image:radial-gradient(circle at 7px 5px,rgba(227,193,105,.95) 0 2.2px,rgba(227,193,105,0) 2.8px);background-size:18px 12px;background-repeat:repeat-x;opacity:.9}',
    '#ny-hero .ny-tree{position:absolute;bottom:12px;inset-inline-start:12px;width:40px;height:auto;opacity:.95;filter:drop-shadow(0 3px 8px rgba(0,0,0,.25))}',
    '#ny-hero .ny-star{position:absolute;color:var(--nyg);opacity:.9;line-height:1;pointer-events:none}',
    '#ny-hero .ny-star.s1{top:16px;inset-inline-end:16px;font-size:15px}',
    '#ny-hero .ny-star.s2{top:34px;inset-inline-end:30px;font-size:10px;opacity:.65}',
    '#ny-hero .ny-star.s3{bottom:18px;inset-inline-end:22px;font-size:12px;opacity:.7}',
    '#ny-hero .ny-kicker{position:relative;margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.18em;color:var(--nyg);text-transform:uppercase}',
    '#ny-hero .ny-title{position:relative;margin:0;font-size:clamp(25px,5.2vw,42px);font-weight:800;line-height:1.28;color:var(--nyc);text-shadow:0 2px 18px rgba(227,193,105,.35)}',
    '#ny-hero .ny-rule{position:relative;width:78px;height:2px;margin:14px auto 12px;background:linear-gradient(90deg,transparent,var(--nyg),transparent)}',
    '#ny-hero .ny-count{position:relative;display:flex;align-items:baseline;justify-content:center;gap:8px}',
    '#ny-hero .ny-num{font-size:clamp(48px,11.5vw,78px);font-weight:800;line-height:1;color:var(--nyg);letter-spacing:.02em;text-shadow:0 6px 24px rgba(227,193,105,.45)}',
    '#ny-hero .ny-unit{font-size:clamp(15px,3.4vw,20px);font-weight:700;color:var(--nyc)}',
    '#ny-hero .ny-sub{position:relative;margin:8px 0 0;font-size:clamp(11px,2.8vw,13px);color:rgba(252,239,216,.8);letter-spacing:.02em}',
    '#ny-hero.ny-day .ny-count,#ny-hero.ny-day .ny-sub,#ny-hero.ny-day .ny-rule{display:none}',
    '@media(max-width:600px){#ny-hero{margin:10px 10px 2px;max-width:none;padding:26px 14px 22px;border-radius:16px}#ny-hero::before{inset:5px;border-radius:12px}#ny-hero .ny-kicker{font-size:11px;margin-bottom:8px}#ny-hero .ny-rule{margin:11px auto 10px;width:64px}#ny-hero .ny-tree{width:32px;bottom:10px;inset-inline-start:10px}#ny-hero .ny-star.s1{font-size:13px;top:14px;inset-inline-end:12px}#ny-hero .ny-star.s3{bottom:14px;inset-inline-end:14px}}',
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
      hero.innerHTML = '<div class="ny-garland"></div>' + TREE +
        '<span class="ny-star s1">✦</span><span class="ny-star s2">✧</span><span class="ny-star s3">✦</span>' +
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

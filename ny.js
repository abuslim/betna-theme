(function () {
  if (window.__nyTheme) return;
  window.__nyTheme = 1;
  var LINE = 'كل سنة وأنتم طيبين';
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); }
  function daysLeft() {
    var now = new Date();
    var y = now.getFullYear();
    var target = new Date(y + 1, 0, 1, 0, 0, 0);
    return Math.ceil((target - now) / 86400000);
  }
  function cdText(d) {
    if (d <= 0) return '';
    if (d === 1) return 'فاضل يوم';
    if (d === 2) return 'فاضل يومين';
    if (d <= 10) return 'فاضل ' + ar(d) + ' أيام';
    return 'فاضل ' + ar(d) + ' يوم';
  }
  var CSS = [
    ':root{--nyg:#C8A24A;--nyd:#17281F;--nyc:#F2E4C2}',
    'html body .ab-announce{display:flex!important;flex-wrap:wrap!important;align-items:center;justify-content:center;gap:4px 9px;background:var(--nyd)!important;border-bottom:1px solid var(--nyg)!important;padding:6px 12px!important;height:auto!important;min-height:36px;line-height:1.55}',
    'html body .ab-announce *{color:var(--nyc)!important}',
    'html body .ab-announce::after{content:var(--nyline);color:var(--nyc);font-size:12.5px;font-weight:600;line-height:1.4;text-align:center}',
    '@media(max-width:600px){html body #ny-cd{display:none!important}html body .ab-announce::after{content:var(--nymob);flex:0 1 auto;font-size:11px;line-height:1.5}html body .ab-announce{padding:5px 10px!important;gap:2px 6px;min-height:34px}}',
    '#ny-cd{background:var(--nyg);color:#17281F;border-radius:999px;padding:2px 9px;font-size:11.5px;font-weight:700;white-space:nowrap}',
    'html body .ab-pgrid-price,html body .ab-plist-price,html body .ab-pgrid-price-row,html body .ab-currency{color:#8E6A16!important}',
    'html body .ab-plist-title,html body .ab-pgrid-title,html body .abx-house-title{color:#8E6A16!important}',
    'html body .ab-plist-title::after,html body .ab-pgrid-title::after{content:"";display:block;width:54px;height:2px;background:var(--nyg);margin:10px auto 0;border-radius:2px}',
    'html body .ab-card-cart-btn{background:var(--nyd)!important;color:var(--nyc)!important}',
    'html body .ab-icon-btn.cart-btn svg{stroke:#8E6A16!important}'
  ].join('\n');
  function apply() {
    if (!document.getElementById('ny')) {
      var s = document.createElement('style');
      s.id = 'ny';
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    var d = daysLeft();
    var cd = cdText(d);
    var root = document.documentElement;
    root.style.setProperty('--nyline', '" · ' + LINE + '"');
    root.style.setProperty('--nymob', cd ? '" · ' + LINE + ' · ' + cd + '"' : '" · ' + LINE + '"');
    var bar = document.querySelector('.ab-announce');
    if (bar) {
      var chip = document.getElementById('ny-cd');
      if (!cd) { if (chip) chip.remove(); }
      else {
        if (!chip) { chip = document.createElement('span'); chip.id = 'ny-cd'; bar.appendChild(chip); }
        chip.textContent = cd;
      }
    }
    return !!bar;
  }
  var tries = 0;
  if (!apply()) {
    var t = setInterval(function () {
      tries++;
      if (apply() || tries > 40) clearInterval(t);
    }, 250);
  }
})();

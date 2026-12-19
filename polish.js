/* betna polish 2026-12-19 */
(function(){
  var css = "body.is-wishlist-page .content_container.flex{display:flex!important;justify-content:center!important;align-items:center!important;flex-direction:column!important;gap:10px!important;text-align:center!important}"
    + "body.is-wishlist-page .abx-wish-sub{font-size:16px!important;color:#6b7280!important;font-weight:500!important}"
    + "body.is-wishlist-page .abx-wish-cta{display:inline-block;margin-top:8px;padding:13px 34px;border-radius:999px;background:#1F6B4F;color:#fff!important;font-weight:700;text-decoration:none;font-size:16px;box-shadow:0 10px 24px rgba(31,107,79,.25)}"
    + "@media(min-width:768px){"
    + "#betna-open:checked ~ .launch{left:24px!important;top:auto!important;bottom:24px!important}"
    + "#betna-ai .stage{background:rgba(10,20,28,.28)!important}"
    + "#betna-ai .holo{inset:auto 24px 96px auto!important;width:430px!important;height:min(660px,calc(100vh - 150px))!important;border-radius:20px!important;overflow:hidden!important;background:rgba(8,26,36,.97)!important;border:1px solid rgba(120,220,255,.18)!important;box-shadow:0 24px 60px rgba(0,0,0,.38)!important}"
    + "#betna-ai .holo iframe{display:block!important;width:100%!important;height:100%!important}"
    + "#betna-ai .stage>.close{left:calc(100vw - 444px)!important;right:auto!important;top:auto!important;bottom:calc(96px + min(660px,100vh - 150px) - 52px)!important;z-index:100003!important}"
    + "}";
  var s=document.createElement('style'); s.setAttribute('data-abx','polish'); s.textContent=css; document.head.appendChild(s);
  function fix(){
    var ins=document.querySelectorAll('.ab-footer input, .ab-footer-subscribe-input, input[type=email]');
    Array.prototype.forEach.call(ins,function(i){
      var ph=i.getAttribute('placeholder')||'';
      if(/يرجى|Subscribe|newsletter|بريد/i.test(ph)) i.setAttribute('placeholder','بريدك الإلكتروني');
    });
    if(document.body.classList.contains('is-wishlist-page')){
      var p=document.querySelector('.content_container.flex');
      if(p && !p.querySelector('.abx-wish-cta') && /قائمة الرغبات فارغة/.test(p.textContent||'')){
        var sp=document.createElement('span'); sp.className='abx-wish-sub'; sp.textContent='المنتجات اللي تعجبك هتتحفظ هنا';
        var a=document.createElement('a'); a.className='abx-wish-cta'; a.href='/collections/all-products'; a.textContent='اتفرج على المنتجات';
        p.appendChild(sp); p.appendChild(a);
      }
    }
  }
  var n=0;
  function loop(){ try{fix();}catch(e){} if(++n<25) setTimeout(loop,400); }
  if(document.readyState!=='loading') loop(); else document.addEventListener('DOMContentLoaded', loop);
})();

/* betna mobile ux fixes 2026-12-19 - desktop untouched, idempotent */
(function(){
  if(window.__betnaMobFix) return; window.__betnaMobFix=1;
  var d=document.documentElement;
  var CSS="@media (max-width:767px){"
    + "#betna-ai label.launch{left:auto!important;right:12px!important;top:auto!important;bottom:calc(55px + 14px + env(safe-area-inset-bottom))!important;width:56px!important;height:66px!important}"
    + "#betna-ai label.launch video,#betna-ai label.launch img{width:100%!important;height:100%!important;object-fit:contain!important}"
    + "html.betna-product #betna-ai label.launch{display:none!important}"
    + "html.betna-product .ab-mobile-bottom-nav{display:none!important}"
    + "html.betna-product #abx-sticky.abx-on{bottom:0!important}"
    + "html.betna-cart-open #abx-sticky{display:none!important}"
    + "html.betna-cart-open #betna-ai label.launch{display:none!important}"
    + "html.betna-typing .checkout_button{position:static!important;transform:none!important}"
    + "}";
  if(!document.getElementById('betna-mobile-fix')){
    var st=document.createElement('style'); st.id='betna-mobile-fix'; st.textContent=CSS; document.head.appendChild(st);
  }
  function isProduct(){ return /^\/products\//.test(location.pathname||''); }
  function cartOpen(){ return !!document.querySelector('[id^="headlessui-dialog-"]'); }
  function tick(){
    d.classList.toggle('betna-product', isProduct());
    d.classList.toggle('betna-cart-open', cartOpen());
  }
  tick(); setInterval(tick, 600);
  document.addEventListener('focusin', function(e){
    var t=e.target;
    if(t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) d.classList.add('betna-typing');
  }, true);
  document.addEventListener('focusout', function(){ d.classList.remove('betna-typing'); }, true);
  var AR={"Cart":"السلة","Wishlist":"المفضلة","Search":"بحث","Add to cart":"أضف للسلة","Quick view":"نظرة سريعة","Previous":"السابق","Next":"التالي","Previous page":"السابق","Next page":"التالي","quantity":"الكمية","Remove item":"حذف المنتج","Close panel":"إغلاق","Dark mode":"الوضع الداكن","Subscribe":"اشترك","Close":"إغلاق","Mobile toolbar":"شريط التنقل","Open cart":"افتح السلة"};
  function labels(){
    var els=document.querySelectorAll('[aria-label]');
    for(var i=0;i<els.length;i++){
      var v=els[i].getAttribute('aria-label'); if(!v) continue;
      var k=AR[v]||AR[v.trim()];
      if(k) els[i].setAttribute('aria-label',k);
    }
  }
  var TXT=[["اجمالي المنتجات","إجمالي المنتجات"],["يرجى اختيار المدينة","يرجى اختيار المحافظة"]];
  function texts(){
    var w=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while((n=w.nextNode())){
      var t=n.nodeValue; if(!t||t.length>80) continue;
      for(var i=0;i<TXT.length;i++){ if(t.indexOf(TXT[i][0])>-1){ t=t.split(TXT[i][0]).join(TXT[i][1]); n.nodeValue=t; } }
    }
  }
  var NEWS='اشترك في النشرة الإخبارية وتابع كل جديد في بيتنا';
  function footer(){
    var els=document.querySelectorAll('.ab-footer-newsletter-desc');
    for(var i=0;i<els.length;i++){
      if(els[i].textContent.trim()!==NEWS) els[i].textContent=NEWS;
    }
  }
  function sort(){
    try{
      var p=location.pathname||'';
      if(!/^\/collections(\/|$)/.test(p)) return;
      if(/[?&]sort=/.test(location.search||'')) return;
      history.replaceState(null,'',p+(location.search?location.search+'&':'?')+'sort=created_at%2Cdesc');
    }catch(e){}
  }
  function forceSort(){
    try{
      if(!/^\/collections(\/|$)/.test(location.pathname||'')) return true;
      if((location.search||'').indexOf('sort=created_at')<0) return true;
      var btns=[].slice.call(document.querySelectorAll('button')).filter(function(b){return /الأعلى تقييما|الأحدث|الأقدم|الأقل سعرا|الأعلى سعرا/.test(b.textContent||'');});
      if(!btns.length) return false;
      if(btns[0].textContent.replace(/\s+/g,' ').trim()==='الأحدث') return true;
      btns[0].click();
      setTimeout(function(){
        var opts=[].slice.call(document.querySelectorAll('li,div[role=menuitem],[role=option],button')).filter(function(e){return e.textContent.trim()==='الأحدث' && e.offsetParent!==null;});
        if(opts.length) opts[0].click();
      }, 500);
      return true;
    }catch(e){ return true; }
  }
  sort();
  var n=0;
  function loop(){ try{labels(); footer(); if(n<12) texts(); if(n<10) forceSort();}catch(e){} if(++n<25) setTimeout(loop,600); }
  if(document.readyState!=='loading') loop(); else document.addEventListener('DOMContentLoaded', loop);
})();

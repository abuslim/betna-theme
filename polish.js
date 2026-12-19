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
  if(document.readyState!=='loading') loop(); else document.addEventListener('DOMContentLoaded',loop);
})();

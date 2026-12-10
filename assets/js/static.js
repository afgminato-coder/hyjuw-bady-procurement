/* Shared behaviour for standalone pages (privacy, thank-you, 404): theme, language, titles. */
(function(){
  var r=document.documentElement,lang="en",T=window.HB_PAGE_TITLES||{};
  try{var th=localStorage.getItem("th");if(th)r.dataset.theme=th;var l=localStorage.getItem("lg");if(l)lang=l}catch(x){}
  if(!/^(en|ru)$/.test(lang))lang="en";
  function set(l){
    lang=l;r.lang=l;if(T[l])document.title=T[l];
    [].forEach.call(document.querySelectorAll(".sp-tools button"),function(b){b.setAttribute("aria-pressed",b.dataset.set===l)});
    try{localStorage.setItem("lg",l)}catch(x){}
  }
  [].forEach.call(document.querySelectorAll(".sp-tools button"),function(b){b.addEventListener("click",function(){set(b.dataset.set)})});
  set(lang);
  /* Mailto links open Gmail on Android */
  var UA=navigator.userAgent||"";
  if(/Android/i.test(UA))[].forEach.call(document.querySelectorAll('a[href^="mailto:"]'),function(a){var to=a.getAttribute("href").slice(7);a.href="https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(to)});
})();

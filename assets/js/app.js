/* HYJUW BADY H.K. – site behaviour: router, i18n, carousel, calculator, search, glass effects. */
(function(){
  var $=function(i){return document.getElementById(i)};
  var D=window.HB_LOCALES,lang="en",page="home",layer="l0",first=true,cur=0;
  var names=["home","about","services","estimate","contact"],calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mp=$("mp"),sp=$("sp"),bm=$("bm"),bs=$("bs"),main=$("main"),hero=$("hero"),pg=$("pg");
  var cs=$("cs"),ca=$("ca"),cp=$("cp"),ct=$("ct"),ce=$("ce"),cr=$("cr"),cq=$("cq");
  var SYS={sp:{u:"u_kg",d:"d_powder",pv:1.5,t:70,e:65,k:"p"},sl:{u:"u_l",d:"d_liquid",pv:50,t:60,e:60,k:"l"}};
  function meta(h){
    var ti=t("tt_"+h)+" | HYJUW BADY H.K.";document.title=ti;
    var d=document.querySelector('meta[name="description"]'),o=document.querySelector('meta[property="og:title"]'),od=document.querySelector('meta[property="og:description"]'),md=t("md_"+h);
    if(d&&md)d.setAttribute("content",md);if(o)o.setAttribute("content",ti);if(od&&md)od.setAttribute("content",md);
  }
  function t(k){return (lang!=="en"&&D[lang][k])||D.en[k]||""}
  function fill(s,o){return s.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}
  document.querySelectorAll("[data-i18n]").forEach(function(el){el.dataset.en=el.textContent});

  /* Smart mailto / Android Gmail intent / iOS Mail */
  var UA=navigator.userAgent||"",AND=/Android/i.test(UA),IOS=/iPhone|iPad|iPod/i.test(UA)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  function mail(to,sub,body){
    var q=[];if(sub)q.push("subject="+encodeURIComponent(sub));if(body)q.push("body="+encodeURIComponent(body));
    var plain="mailto:"+to+(q.length?"?"+q.join("&"):"");
    if(IOS)return plain;
    var web="https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(to)+(sub?"&su="+encodeURIComponent(sub):"")+(body?"&body="+encodeURIComponent(body):"");
    if(AND)return "intent:"+to+(q.length?"?"+q.join("&"):"")+"#Intent;action=android.intent.action.SENDTO;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url="+encodeURIComponent(web)+";end";
    return plain;
  }
  document.querySelectorAll('a[href^="mailto:"]').forEach(function(a){a.href=mail(a.getAttribute("href").slice(7))});

  /* Hero Carousel */
  var slides=[].slice.call(document.querySelectorAll(".slide")),dots=$("dots"),stageLbl=$("heroStageLabel");
  slides.forEach(function(s,i){var b=document.createElement("button");b.addEventListener("click",function(){go(i)});dots.appendChild(b)});
  function go(i){
    cur=(i+slides.length)%slides.length;
    slides.forEach(function(s,j){s.classList.toggle("on",j===cur)});
    var ebKey=slides[cur].dataset.eb;stageLbl.dataset.i18n=ebKey;stageLbl.dataset.en=D.en[ebKey];stageLbl.textContent=t(ebKey);
    document.querySelectorAll(".metric-chip").forEach(function(c,j){c.classList.toggle("on",j===cur)});
    [].forEach.call(dots.children,function(b,j){b.setAttribute("aria-current",j===cur);b.setAttribute("aria-label",fill(t("a_slide"),{n:j+1}))});
    $("cn").textContent="0"+(cur+1);
    pg.classList.remove("go");void pg.offsetWidth;if(!calm)pg.classList.add("go");
  }
  pg.addEventListener("animationend",function(){go(cur+1)});
  hero.addEventListener("mouseenter",function(){hero.classList.add("pause")});hero.addEventListener("mouseleave",function(){hero.classList.remove("pause")});
  hero.addEventListener("focusin",function(){hero.classList.add("pause")});hero.addEventListener("focusout",function(){hero.classList.remove("pause")});
  var x0=null;hero.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});
  hero.addEventListener("touchend",function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)go(cur+(d<0?1:-1));x0=null});

  /* i18n & Material Calculator */
  function info(){
    var tab=document.querySelector('.layer-tab[data-k="'+layer+'"] .layer-tab-title');
    $("it").textContent=tab?tab.textContent:"";
    $("idd").textContent=t(layer+"d");
  }
  function calc(){
    var s=SYS[cs.value],a=+ca.value,tt=+ct.value,p=+cp.value,e=+ce.value;
    if(!(a>0&&tt>0&&p>0&&e>0&&e<=100)){cr.textContent=t("calc_err");cq.hidden=true;return}
    var q=((s.k==="p"?a*tt*p/1000:a*tt/1000/(p/100))/(e/100)).toFixed(1),o={q:q,u:t(s.u),c:t(cs.value).toLowerCase(),a:a,t:tt};
    cr.textContent=fill(t("calc_res"),o);cq.hidden=false;cq.dataset.m=fill(t("calc_est"),o);
  }
  function labels(){
    var v=cs.value||"sp";cs.innerHTML="";
    ["sp","sl"].forEach(function(k){var o=document.createElement("option");o.value=k;o.textContent=t(k);cs.appendChild(o)});
    cs.value=v;$("cpl").textContent=t(SYS[v].d);calc();
  }
  function load(){var s=SYS[cs.value];cp.value=s.pv;ct.value=s.t;ce.value=s.e;labels()}
  function setLang(l){
    lang=l;document.documentElement.lang=l;
    document.querySelectorAll("[data-i18n]").forEach(function(el){
      if(el.querySelector(".sheen")){
        var sh=el.querySelector(".sheen");
        el.textContent=(l!=="en"&&D[l][el.dataset.i18n])||el.dataset.en;
        el.prepend(sh);
      } else {
        el.textContent=(l!=="en"&&D[l][el.dataset.i18n])||el.dataset.en;
      }
    });
    document.querySelectorAll("[data-ia]").forEach(function(el){el.setAttribute("aria-label",t(el.dataset.ia))});
    $("q").placeholder=t("ph");
    document.querySelectorAll(".lg button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===l)});
    info();labels();go(cur);search();meta(page);
    try{localStorage.setItem("lg",l)}catch(x){}
  }
  document.querySelectorAll(".lg button").forEach(function(b){b.addEventListener("click",function(){setLang(b.dataset.l)})});

  /* Theme Switcher */
  function dark(){return document.documentElement.dataset.theme!=="light"}
  function sync(){$("tg").setAttribute("aria-checked",dark())}
  try{var th=localStorage.getItem("th");if(th)document.documentElement.dataset.theme=th}catch(x){}
  $("tg").addEventListener("click",function(){var r=document.documentElement;r.dataset.theme=dark()?"light":"dark";sync();try{localStorage.setItem("th",r.dataset.theme)}catch(x){}});
  sync();

  /* Panels & Live Search */
  [].forEach.call(mp.children,function(c,i){c.style.setProperty("--i",i)});
  function setMenu(o){mp.classList.toggle("open",o);bm.setAttribute("aria-expanded",o);document.body.classList.toggle("lock",o);document.body.classList.toggle("menu-open",o);main.inert=o;if(o)setSearch(false)}
  $("scrim").addEventListener("click",function(){setMenu(false)});
  function setSearch(o){sp.classList.toggle("open",o);bs.setAttribute("aria-expanded",o);if(o){setMenu(false);$("q").focus()}}
  bm.addEventListener("click",function(){setMenu(!mp.classList.contains("open"))});
  bs.addEventListener("click",function(){setSearch(!sp.classList.contains("open"))});
  $("qc").addEventListener("click",function(){setSearch(false);bs.focus()});
  addEventListener("keydown",function(e){if(e.key==="Escape"){if(sp.classList.contains("open")){setSearch(false);bs.focus()}else if(mp.classList.contains("open")){setMenu(false);bm.focus()}}});
  function hl(el,s,q){var i=s.toLowerCase().indexOf(q);if(i<0){el.textContent=s;return}el.textContent="";el.append(s.slice(0,i));var m=document.createElement("mark");m.textContent=s.slice(i,i+q.length);el.append(m,s.slice(i+q.length))}
  function search(){
    var q=$("q").value.trim().toLowerCase(),sr=$("sr"),sc=$("sc");sr.textContent="";
    if(!q){sc.hidden=true;return}
    var r=[];
    document.querySelectorAll(".page").forEach(function(p){
      var h1=p.querySelector("h1"),ld=p.querySelector(".lead");
      if(h1)r.push({g:"tag_page",t:h1.textContent,x:ld?ld.textContent:"",h:p.dataset.page});
      p.querySelectorAll(".row").forEach(function(w){r.push({g:"tag_service",t:w.querySelector("h3").textContent,x:w.querySelector("p").textContent,h:"services"})});
    });
    r=r.filter(function(i){return (i.t+" "+i.x).toLowerCase().indexOf(q)>-1});
    sc.hidden=false;sc.textContent=fill(t(r.length?"res_n":"no_res"),{n:r.length,q:$("q").value.trim()});
    r.slice(0,12).forEach(function(i){
      var a=document.createElement("a");a.href="#"+i.h;
      var g=document.createElement("em");g.textContent=t(i.g);var b=document.createElement("b"),s=document.createElement("span");
      var j=i.x.toLowerCase().indexOf(q),sn=j>60?"…"+i.x.slice(j-50):i.x;sn=sn.slice(0,150);
      hl(b,i.t,q);hl(s,sn,q);a.append(g,b,s);
      a.addEventListener("click",function(){setSearch(false)});sr.appendChild(a);
    });
  }
  $("q").addEventListener("input",search);

  /* Scroll, Dropdowns & 3D Tilt Specular Sheen */
  var fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
  main.tabIndex=-1;
  document.querySelector(".skip").addEventListener("click",function(e){e.preventDefault();main.focus()});
  var np=$("navPill"),tt=$("top"),ring=$("tr");
  function onScroll(){
    var y=scrollY,sm=y>24,h=document.documentElement.scrollHeight-innerHeight;
    np.classList.toggle("sm",sm);
    tt.classList.toggle("show",y>450);ring.style.strokeDashoffset=150.8*(1-(h>0?Math.min(1,y/h):0));
    var lv=document.querySelector(".stack-viewport");
    if(lv&&!calm&&page==="home"){var br=lv.getBoundingClientRect(),pp=Math.max(0,Math.min(1,1-(br.top-innerHeight*.2)/(innerHeight*.7)));lv.style.setProperty("--g",(26+pp*30).toFixed(1)+"px")}
  }
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  tt.addEventListener("click",function(){scrollTo({top:0,behavior:calm?"auto":"smooth"})});

  var dds=[].slice.call(document.querySelectorAll(".dd"));
  function closeDD(x){dds.forEach(function(d){if(d!==x){d.classList.remove("open");d.firstElementChild.setAttribute("aria-expanded","false")}})}
  dds.forEach(function(d){var b=d.firstElementChild;b.addEventListener("click",function(e){e.stopPropagation();var o=!d.classList.contains("open");closeDD(d);d.classList.toggle("open",o);b.setAttribute("aria-expanded",o)})});
  document.addEventListener("click",function(){closeDD()});
  addEventListener("keydown",function(e){if(e.key==="Escape")closeDD()});

  var tiltEls=[].slice.call(document.querySelectorAll("[data-tilt]")),mags=[].slice.call(document.querySelectorAll(".btn-glass"));
  if(!calm){
    if(fine){
      tiltEls.forEach(function(card){
        var maxDeg=card.classList.contains("brand-showcase")?2.5:6;
        card.addEventListener("mousemove",function(e){
          var r=card.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
          card.style.transform="perspective(1200px) rotateX("+(((y-r.height/2)/(r.height/2))*-maxDeg).toFixed(2)+"deg) rotateY("+(((x-r.width/2)/(r.width/2))*maxDeg).toFixed(2)+"deg) translateY(-4px)";
          card.style.setProperty("--mx",x+"px");card.style.setProperty("--my",y+"px");
        });
        card.addEventListener("mouseleave",function(){card.style.transform=""});
      });
      document.addEventListener("pointermove",function(e){
        var root=document.documentElement.style;
        root.setProperty("--px",(e.clientX/innerWidth*2-1).toFixed(3));root.setProperty("--py",(e.clientY/innerHeight*2-1).toFixed(3));
        tiltEls.forEach(function(c){
          if(!c.offsetParent)return;var r=c.getBoundingClientRect(),n=e.clientX>r.left-150&&e.clientX<r.right+150&&e.clientY>r.top-150&&e.clientY<r.bottom+150;
          c.classList.toggle("near",n);if(n){c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")}
        });
        mags.forEach(function(b){
          if(!b.offsetParent||b.closest(".slide:not(.on)"))return;
          var r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),R=Math.max(r.width,r.height)/2+10;
          if(Math.hypot(dx,dy)<R){b.classList.add("mag-on");b.style.translate=(dx*.05).toFixed(1)+"px "+(dy*.05).toFixed(1)+"px"}
          else if(b.classList.contains("mag-on")){b.classList.remove("mag-on");b.style.translate=""}
        });
      },{passive:true});
    }
    addEventListener("deviceorientation",function(e){
      if(e.beta===null||e.gamma===null)return;
      var gx=Math.max(-1,Math.min(1,e.gamma/30)),gy=Math.max(-1,Math.min(1,(e.beta-45)/30));
      tiltEls.forEach(function(card){
        if(!card.offsetParent)return;
        var r=card.getBoundingClientRect();
        if(r.bottom<0||r.top>innerHeight)return;
        var maxDeg=card.classList.contains("brand-showcase")?2.5:5;
        card.style.transform="perspective(1200px) rotateX("+(-gy*maxDeg).toFixed(2)+"deg) rotateY("+(gx*maxDeg).toFixed(2)+"deg)";
        card.style.setProperty("--mx",((gx+1)*0.5*r.width).toFixed(0)+"px");
        card.style.setProperty("--my",((gy+1)*0.5*r.height).toFixed(0)+"px");
      });
    },{passive:true});
  }

  /* iOS touches: lens refraction flag, rotating rim light, swipe-down sheet */
  var root=document.documentElement;
  try{if(!calm&&!IOS&&/Chrome|Edg/.test(UA)&&(navigator.deviceMemory||8)>=4&&CSS.supports("backdrop-filter","url(#lens) blur(1px)"))root.classList.add("lens")}catch(x){}
  var sa0=-9;addEventListener("scroll",function(){var v=Math.round(scrollY*.12/3)*3;if(v!==sa0){sa0=v;root.style.setProperty("--sa",v)}},{passive:true});
  var sy=null;mp.addEventListener("touchstart",function(e){if(mp.scrollTop<=0)sy=e.touches[0].clientY},{passive:true});
  mp.addEventListener("touchend",function(e){if(sy!==null&&e.changedTouches[0].clientY-sy>80&&innerWidth<=760)setMenu(false);sy=null});

  /* SPA Router */
  var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12}):null;
  document.querySelectorAll(".rv").forEach(function(el){if(io)io.observe(el);else el.classList.add("in")});
  function show(next,h){
    page=h;document.querySelectorAll(".page").forEach(function(p){p.classList.remove("out");p.classList.toggle("on",p===next)});
    meta(h);window.scrollTo({top:0,behavior:"instant"});
    if(!first)next.focus({preventScroll:true});first=false;
    if(h==="home")go(cur);
  }
  function route(){
    var h=(location.hash||"#home").slice(1),anchor=null;if(h==="faq"||h==="reviews"){anchor=h;h="home"}if(names.indexOf(h)<0)h="home";
    var c=document.querySelector(".page.on"),next=document.querySelector('.page[data-page="'+h+'"]');
    document.querySelectorAll(".mi,.dn>a,.tab").forEach(function(a){a.getAttribute("href")==="#"+h?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});document.documentElement.style.setProperty("--ti",Math.max(0,["home","services","estimate","about","contact"].indexOf(h)));
    setMenu(false);setSearch(false);clearTimeout(window._t);
    if(c&&c!==next&&!calm){c.classList.add("out");window._t=setTimeout(function(){show(next,h)},200)}else show(next,h);
    if(anchor)setTimeout(function(){var e=$(anchor);if(e)e.scrollIntoView({behavior:calm?"auto":"smooth"})},calm?0:260);
  }
  addEventListener("hashchange",route);
  document.querySelectorAll(".mp a").forEach(function(a){a.addEventListener("click",function(){if(a.getAttribute("href")==="#"+page)setMenu(false)})});

  /* 3D Isometric Coating Stack + Swatches + Calculator + Email */
  function selectCoatingLayer(k){
    layer=k;
    document.querySelectorAll(".layer-plate,.layer-tab").forEach(function(el){
      el.setAttribute("aria-pressed",el.dataset.k===k);
    });
    info();
  }
  document.querySelectorAll(".layer-plate,.layer-tab").forEach(function(el){
    el.addEventListener("click",function(){selectCoatingLayer(el.dataset.k)});
  });
  document.querySelectorAll(".sw").forEach(function(b){b.addEventListener("click",function(){
    document.querySelectorAll(".sw").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
    document.documentElement.style.setProperty("--top",b.dataset.c);
  })});
  [ca,cp,ct,ce].forEach(function(x){x.addEventListener("input",calc)});cs.addEventListener("change",load);
  cq.addEventListener("click",function(){var m=$("m");m.value=(m.value?m.value+"\n":"")+cq.dataset.m});
  $("send").addEventListener("click",function(){
    var n=$("n"),e=$("e"),m=$("m"),msg=$("msg");
    [n,e,m].forEach(function(x){x.removeAttribute("aria-invalid")});msg.textContent="";
    if(!m.value.trim()){m.setAttribute("aria-invalid","true");msg.textContent=t("e_msg");m.focus();return}
    if(e.value&&!e.checkValidity()){e.setAttribute("aria-invalid","true");msg.textContent=t("e_mail");e.focus();return}
    var body=m.value.trim()+(e.value?"\n\n"+t("reply")+e.value:"");
    var a=document.createElement("a");a.href=mail("hyjuwbady.procurement@gmail.com",fill(t("subj"),{n:n.value||t("web")}),body);a.style.display="none";document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){location.href="thank-you.html"},900);
  });

  /* Reviews */
  (function(){
    var R=window.HB_REVIEWS||[],g=$("reviewsGrid"),em=$("reviewsEmpty");
    R.forEach(function(r){
      var f=document.createElement("figure");f.className="liquid-glass review rv in";
      var st=document.createElement("div");st.className="stars";var n=Math.max(1,Math.min(5,+r.rating||5));st.textContent="★★★★★".slice(0,n)+"☆☆☆☆☆".slice(0,5-n);st.setAttribute("role","img");st.setAttribute("aria-label",n+" / 5");
      var q=document.createElement("blockquote");q.textContent=r.text;
      var c=document.createElement("figcaption"),b=document.createElement("strong");b.textContent=r.name;c.append(b,[r.company,r.date].filter(Boolean).join(" · "));
      f.append(st,q,c);g.appendChild(f);
    });
    em.hidden=R.length>0;g.hidden=!R.length;
    $("reviewMail").addEventListener("click",function(e){e.preventDefault();location.href=mail("hyjuwbady.procurement@gmail.com",t("rev_subj"),t("rev_body"))});
  })();

  var saved=null;try{saved=localStorage.getItem("lg")}catch(x){}
  setLang(saved==="ru"||((navigator.language||"").slice(0,2)==="ru"&&!saved)?"ru":"en");
  load();route();
})();

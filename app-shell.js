/* Shared mobile navigation for Kwaya ya Kristu Mfalme */
(function(){
  const pages=[
    ["members.html","Waimbaji","👥"],["attendance.html","Mahudhurio","📋"],
    ["songs.html","Nyimbo","🎵"],["song-books.html","Vitabu vya Nyimbo","📚"],
    ["mass-programmes.html","Mpango wa Misa","📖"],["contributions.html","Michango","💰"],
    ["reports.html","Ripoti","📊"],["events.html","Ratiba","📅"],
    ["announcements.html","Taarifa","📢"],["documents.html","Nyaraka","📄"],
    ["chat.html","Chat","💬"],["account-links.html","Akaunti","🔗"],
    ["sacraments.html","Sakramenti","✝️"],["settings.html","Mipangilio","⚙️"],
    ["member-dashboard.html","Eneo la Mwimbaji","🎤"]
  ];
  function init(){
    if(!document.body || document.querySelector(".mobile-nav") || document.querySelector(".app-bottom-nav")) return;
    const current=location.pathname.split("/").pop()||"dashboard.html";
    const nav=document.createElement("nav");
    nav.className="app-bottom-nav";
    nav.setAttribute("aria-label","Menyu kuu");
    nav.innerHTML='<a href="dashboard.html" '+(current==="dashboard.html"?'class="active"':'')+'><i>🏠</i>Mwanzo</a>'+
      '<a href="members.html" '+(current==="members.html"?'class="active"':'')+'><i>👥</i>Waimbaji</a>'+
      '<a href="attendance.html" '+(current==="attendance.html"?'class="active"':'')+'><i>📋</i>Mahudhurio</a>'+
      '<a href="songs.html" '+(current==="songs.html"?'class="active"':'')+'><i>🎵</i>Nyimbo</a>'+
      '<button type="button" aria-haspopup="dialog" aria-expanded="false"><i>☰</i>Zaidi</button>';
    const overlay=document.createElement("div");
    overlay.className="app-more-overlay";
    overlay.setAttribute("aria-hidden","true");
    overlay.innerHTML='<section class="app-more-sheet" role="dialog" aria-modal="true" aria-label="Huduma nyingine"><div class="app-more-head"><div><b>Huduma nyingine</b><small>Chagua sehemu unayotaka kufungua</small></div><button type="button" aria-label="Funga">✕</button></div><div class="app-more-grid">'+
      pages.map(p=>'<a href="'+p[0]+'">'+p[2]+'<span>'+p[1]+'</span></a>').join("")+
      '</div></section>';
    const toggle=(open)=>{overlay.classList.toggle("open",open);overlay.setAttribute("aria-hidden",String(!open));nav.querySelector("button").setAttribute("aria-expanded",String(open));};
    nav.querySelector("button").addEventListener("click",()=>toggle(true));
    overlay.querySelector(".app-more-head button").addEventListener("click",()=>toggle(false));
    overlay.addEventListener("click",e=>{if(e.target===overlay)toggle(false)});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")toggle(false)});
    document.body.append(nav,overlay);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
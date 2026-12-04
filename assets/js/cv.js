/* CV page: the filter buttons above the publication list, and the reference numbers in the text. */
(function(){
  var pills=document.querySelectorAll('.cv-filters a');
  function show(b){
    var f=b.dataset.f;
    pills.forEach(function(x){x.classList.toggle('is-on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false');});
    document.querySelectorAll('ol.cv-pubs li').forEach(function(li){li.hidden=!(f==='all'||li.dataset.k===f);});
    document.querySelectorAll('.cv-publist').forEach(function(g){var any=g.querySelector('ol.cv-pubs li:not([hidden])');g.hidden=g.classList.contains('cv-thesis')?f!=='all':!any;});
  }
  pills.forEach(function(b){
    b.setAttribute('role','button');
    b.setAttribute('aria-pressed',b.classList.contains('is-on')?'true':'false');
    b.addEventListener('click',function(e){e.preventDefault();show(b);});
    b.addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault();b.click();}});
  });
  /* A reference number whose entry is filtered out switches the list back to All before jumping to it.
     The site's smooth scrolling leaves the address unchanged, so :target never applies: the entry is
     marked here, and focus moves to it so that keyboard and screen-reader users land on it too. */
  document.querySelectorAll('a.cv-ref').forEach(function(a){
    a.addEventListener('click',function(){
      var t=document.getElementById(a.getAttribute('href').slice(1));
      if(!t)return;
      if(t.getClientRects().length===0&&pills.length){show(pills[0]);}
      document.querySelectorAll('ol.cv-pubs li.is-target').forEach(function(x){x.classList.remove('is-target');});
      t.classList.add('is-target');
      t.setAttribute('tabindex','-1');
      t.focus({preventScroll:true});
    });
  });
})();

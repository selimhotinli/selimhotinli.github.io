/* Arrows from the terms of an equation to what they stand for. Each .rp-schema[data-links] lists
   [id of the term, id of the target, colour, arrowhead]; the arrows are redrawn when the layout changes. */
(function(){
  var NS='http://www.w3.org/2000/svg';
  function box(el,root){var r=el.getBoundingClientRect(),R=root.getBoundingClientRect();return {x:r.left-R.left+r.width/2,top:r.top-R.top,bottom:r.bottom-R.top};}
  function draw(){
    document.querySelectorAll('.rp-schema[data-links]').forEach(function(root){
      var svg=root.querySelector('svg.rp-links');if(!svg)return;
      while(svg.firstChild)svg.removeChild(svg.firstChild);
      if(root.clientWidth<600)return;
      JSON.parse(root.getAttribute('data-links')).forEach(function(l){
        var a=document.getElementById(l[0]),b=document.getElementById(l[1]);if(!a||!b)return;
        var A=box(a,root),B=box(b,root),y1=A.bottom+5,y2=B.top-7,m=(y1+y2)/2;
        var p=document.createElementNS(NS,'path');
        p.setAttribute('d','M'+A.x.toFixed(1)+' '+y1.toFixed(1)+' C'+A.x.toFixed(1)+' '+m.toFixed(1)+' '+B.x.toFixed(1)+' '+m.toFixed(1)+' '+B.x.toFixed(1)+' '+y2.toFixed(1));
        p.setAttribute('fill','none');p.setAttribute('stroke',l[2]);p.setAttribute('stroke-width','2');p.setAttribute('marker-end','url(#rp-arrow-'+l[3]+')');
        svg.appendChild(p);
      });
    });
  }
  var tries=0;
  function whenMath(){
    if(window.MathJax&&MathJax.startup&&MathJax.startup.promise){MathJax.startup.promise.then(function(){draw();setTimeout(draw,400);});}
    else if(++tries<200){setTimeout(whenMath,150);}
  }
  whenMath();
  window.addEventListener('load',draw);
  window.addEventListener('resize',draw);
  document.querySelectorAll('.rp-schema img').forEach(function(i){i.addEventListener('load',draw);});
})();

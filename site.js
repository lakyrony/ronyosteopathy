(function(){
  var $=function(i){return document.getElementById(i);},hd=$('hd'),bg=$('burger');
  function top(){hd.classList.toggle('on',scrollY>30);}addEventListener('scroll',top,{passive:true});top();
  function menu(o){hd.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);}
  bg.onclick=function(){menu(!hd.classList.contains('open'));};
  $('nav').onclick=function(e){if(e.target.closest('a'))menu(false);};
  addEventListener('keydown',function(e){if(e.key==='Escape')menu(false);});
  $('ab').onclick=function(){var m=$('am');m.hidden=!m.hidden;this.setAttribute('aria-expanded',!m.hidden);};
  $('am').onclick=function(e){var b=e.target.closest('button');if(b)document.body.classList.toggle(b.dataset.c);};
  $('stmt').onclick=function(){$('dlg').showModal();};$('dx').onclick=function(){$('dlg').close();};
})();

/* the hands from the logo are one unbroken line: scrolling draws it */
(function(){
  var p=document.querySelector('.hands path');
  if(!p||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var s=p.ownerSVGElement,on=false;p.style.strokeDasharray='1 1';
  function draw(){on=false;var r=s.getBoundingClientRect(),v=innerHeight,k=(v*.94-r.top)/(v*.62);p.style.strokeDashoffset=1-Math.max(0,Math.min(1,k));}
  addEventListener('scroll',function(){if(!on){on=true;requestAnimationFrame(draw);}},{passive:true});addEventListener('resize',draw);draw();
})();

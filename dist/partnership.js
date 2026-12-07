'use strict';
(() => {
  const chapter=document.querySelector('#partner'),london=chapter.querySelector('.partner-photo-london'),dubai=chapter.querySelector('.partner-photo-dubai'),arc=document.querySelector('#arc'),traveller=document.querySelector('#traveller');
  const length=arc.getTotalLength(),reduced=matchMedia('(prefers-reduced-motion: reduce)'),compact=matchMedia('(max-width:900px)');let previous=-1;
  const clamp=value=>Math.max(0,Math.min(1,value));
  const ease=value=>value*value*(3-2*value);
  function render(value){const p=reduced.matches||compact.matches?1:clamp(value);if(Math.abs(p-previous)<.0005)return;previous=p;const route=ease(clamp((p-.04)/.88)),point=arc.getPointAtLength(route*length);arc.style.strokeDashoffset=String(length*(1-route));traveller.setAttribute('cx',point.x.toFixed(2));traveller.setAttribute('cy',point.y.toFixed(2));
    if(!reduced.matches&&!compact.matches){const t=ease(p);london.style.transform=`translate3d(0,${12-t*24}px,0) rotate(${-4+t*2.5}deg)`;dubai.style.transform=`translate3d(0,${26-t*38}px,${30+t*8}px) rotate(${4-t*2.5}deg)`;}else{london.style.transform='';dubai.style.transform='';}
  }
  window.updatePartnership=render;
  function refresh(){previous=-1;const rect=chapter.getBoundingClientRect();render(-rect.top/Math.max(1,rect.height-innerHeight));}
  reduced.addEventListener('change',refresh);compact.addEventListener('change',refresh);addEventListener('resize',refresh);refresh();
})();

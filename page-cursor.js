(() => {
  'use strict';
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const art = {"normal":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><path d=\"M2 2v22l6-6 4 10 4-2-4-9h9Z\" fill=\"#fff\" stroke=\"#0b255f\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M25.5 6c-1 3.8-4 6-4 8.5a4 4 0 0 0 8 0c0-2.5-3-4.7-4-8.5Z\" fill=\"#46e7ef\" stroke=\"#0b255f\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>","action":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><path d=\"M2 2v22l6-6 4 10 4-2-4-9h9Z\" fill=\"#46e7ef\" stroke=\"#0b255f\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M25.5 6c-1 3.8-4 6-4 8.5a4 4 0 0 0 8 0c0-2.5-3-4.7-4-8.5Z\" fill=\"#fff\" stroke=\"#0b255f\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>"};
  const hotspots = {"normal":[2,2],"action":[2,2]};
  const marker = document.createElement('div');
  marker.setAttribute('aria-hidden','true');
  marker.hidden = true;
  marker.style.cssText='position:fixed;width:32px;height:32px;pointer-events:none;z-index:2147483647;user-select:none;left:0;top:0';
  document.body.append(marker);
  const style = document.createElement('style');
  style.textContent='[data-page-cursor-active]{cursor:none!important}';
  document.head.append(style);
  let previous, currentArt;
  function hide(){if(previous)previous.removeAttribute('data-page-cursor-active');previous=null;marker.hidden=true;}
  function move(event){
    if(!fine.matches || event.pointerType !== 'mouse' || !(event.target instanceof Element)){hide();return;}
    const kind=getComputedStyle(event.target).getPropertyValue('--page-cursor-art').trim();
    if(!Object.hasOwn(art,kind)){hide();return;}
    if(previous!==event.target){if(previous)previous.removeAttribute('data-page-cursor-active');previous=event.target;previous.setAttribute('data-page-cursor-active','');}
    if(currentArt!==kind){marker.innerHTML=art[kind];currentArt=kind;}
    const [x,y]=hotspots[kind];
    marker.style.transform='translate('+(event.clientX-x)+'px,'+(event.clientY-y)+'px)';
    marker.hidden=false;
  }
  document.addEventListener('pointermove',move,{passive:true});
  document.addEventListener('pointerout',event=>{if(!event.relatedTarget)hide();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();});
  window.addEventListener('blur',hide);
  fine.addEventListener('change',hide);
})();

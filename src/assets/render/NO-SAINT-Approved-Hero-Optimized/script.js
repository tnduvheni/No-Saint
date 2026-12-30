(() => {
 'use strict';
 const hero = document.getElementById('hero');
 const top = document.getElementById('headline-top');
 const bottom = document.getElementById('headline-bottom');
 const nav = document.getElementById('navigation');
 const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
 let target=0,current=0,frame=0;
 const clamp=n=>Math.max(0,Math.min(1,n));
 function read(){
   const travel=Math.max(1,hero.offsetHeight-hero.firstElementChild.offsetHeight);
   target=reducedMotion.matches?0:clamp(-hero.getBoundingClientRect().top/travel);
   nav.classList.toggle('scrolled',scrollY>12);
   if (!frame) frame=requestAnimationFrame(draw);
 }
 function draw(){
   current += (target-current)*.16;
   if(Math.abs(current-target)<.0008)current=target;
   if(innerWidth<=700){
     const board=hero.querySelector('.artboard').getBoundingClientRect();
     const visible=innerWidth*1672/board.width;
     const usable=visible*.93;
     const noScale=Math.min(1,usable/543);
     const saintScale=Math.min(1,usable/936);
     const shift=current*visible*.10;
     top.setAttribute('transform','translate('+(836-543*noScale/2-shift)+' 385) scale('+noScale+') translate(-315 -427)');
     bottom.setAttribute('transform','translate('+(836-936*saintScale/2+shift)+' 518) scale('+saintScale+') translate(-474 -628.5)');
   } else {
     // Fixed image composition. Only the real headline moves.
     top.setAttribute('transform','translate('+(-60*current).toFixed(2)+' 0)');
     bottom.setAttribute('transform','translate('+(48*current).toFixed(2)+' 0)');
   }
   frame=current===target?0:requestAnimationFrame(draw);
 }
 addEventListener('scroll',read,{passive:true});
 addEventListener('resize',read,{passive:true});
 reducedMotion.addEventListener?.('change',read);
 document.fonts?.ready.then(read);
 read();
 let activeDialog=null,activeOpener=null;
 function openDialog(name,button){
   const dialog=document.getElementById(name+'-panel');
   if(!dialog)return;
   if(activeDialog===dialog)return;
   if(activeDialog){
     activeOpener?.setAttribute('aria-expanded','false');
     activeDialog.close();
   }
   activeOpener=button.closest('dialog')?document.querySelector('.collection-nav')||document.querySelector('.menu-button'):button;
   activeDialog=dialog;
   activeOpener?.setAttribute('aria-expanded','true');
   document.documentElement.style.overflow='hidden';
   dialog.showModal();
 }
 document.querySelectorAll('[data-open]').forEach(button=>{
   const dialog=document.getElementById(button.dataset.open+'-panel');
   if(!dialog)return;
   button.setAttribute('aria-controls',dialog.id);
   button.setAttribute('aria-expanded','false');
   button.addEventListener('click',event=>{
     event.preventDefault();
     openDialog(button.dataset.open,button);
   });
 });
 document.querySelectorAll('dialog').forEach(dialog=>{
   dialog.querySelector('[data-close]')?.addEventListener('click',()=>dialog.close());
   dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
   dialog.addEventListener('close',()=>{
     if(activeDialog!==dialog)return;
     activeDialog=null;
     document.documentElement.style.overflow='';
     activeOpener?.setAttribute('aria-expanded','false');
     activeOpener?.focus({preventScroll:true});
     activeOpener=null;
   });
   dialog.querySelectorAll('a:not([data-open])').forEach(link=>link.addEventListener('click',()=>dialog.close()));
 });
})();

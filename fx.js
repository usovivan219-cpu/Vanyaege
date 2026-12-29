// анимации и свайпы
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
button{position:relative;overflow:hidden}button:active{transform:scale(.92)}
.rip{position:absolute;border-radius:50%;background:#fff6;pointer-events:none}
nav svg{display:block;margin:0 auto 2px;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:.25s}nav .on svg{transform:translateY(-3px) scale(1.15)}
.gold{position:fixed;inset:0;z-index:99;pointer-events:none;display:grid;place-items:center;font-size:40px;font-weight:800;color:#fff;background:radial-gradient(circle,rgba(var(--a),.9),rgba(var(--a),.4) 40%,transparent 70%);animation:gold 1.6s ease-out forwards}
@keyframes gold{0%{opacity:0;transform:scale(.3)}20%{opacity:1;transform:scale(1.08)}70%{opacity:1;transform:none}100%{opacity:0;transform:scale(1.25)}}
progress{transition:.3s}</style>`);
const nav=[...document.querySelectorAll('nav button')];
['M3 11l9-8 9 8v10H3z','M4 19h16M6 19L18 5M6 5l12 14','M12 12m-2 0a2 2 0 104 0 2 2 0 10-4 0M3 12c3-9 15-9 18 0-3 9-15 9-18 0','M12 8a4 4 0 100-8M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c2-7 14-7 16 0','M13 2L4 14h7l-1 8 10-13h-7z'].forEach((d,i)=>nav[i].insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let dir=0,first;
new MutationObserver(()=>{if(calm||v.firstElementChild===first)return;first=v.firstElementChild;
[...v.children].forEach((e,i)=>e.animate([{opacity:0,translate:dir?`${dir*60}px 0`:'0 18px'},{opacity:1,translate:'0 0'}],{duration:240,delay:Math.min(i,8)*30,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));dir=0}).observe(v,{childList:true});
document.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||calm)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,c=document.createElement('span');c.className='rip';
c.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.append(c);c.animate([{transform:'scale(0)'},{transform:'scale(1)',opacity:0}],450).onfinish=()=>c.remove()});
const oldCheck=check;check=()=>{oldCheck();const ok=$('r').textContent.startsWith('✓');
if(!ok){$('in').animate([0,-10,10,-6,6,0].map(x=>({translate:x+'px 0'})),300);navigator.vibrate?.(120);return}
navigator.vibrate?.([60,50,60]);const d=document.createElement('div');d.className='gold';d.textContent='Верно!';document.body.append(d);setTimeout(()=>d.remove(),1700)};
/* свайпы между разделами; во время решения выключены, чтобы не потерять задачу */
let x=0,y=0,skip=true;
document.addEventListener('touchstart',e=>{skip=!!e.target.closest('input,textarea,select,#full,#pl,nav')||!!$('in');x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{if(skip)return;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
if(Math.abs(dx)<80||Math.abs(dx)<Math.abs(dy)*1.6)return;const step=dx<0?1:-1,n=nav.findIndex(b=>b.classList.contains('on'))+step;
if(nav[n]){dir=step;nav[n].click()}},{passive:true});
})();

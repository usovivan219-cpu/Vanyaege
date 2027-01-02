// серия дней как в Дуолинго
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>.st{text-align:center}.st .n{font-size:64px;font-weight:900;line-height:1.1;color:#ff9b30}.week{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:12px;font-size:13px}.week i{display:grid;place-items:center;height:40px;border-radius:50%;background:#262626;font-style:normal;font-size:19px;margin-top:4px}.week .on{background:#ff8a1f}.week .now{outline:2px solid #ffb020}.light .week i{background:#ddd}.light .week .on{background:#ff8a1f}
.fire{position:fixed;inset:0;z-index:99;display:grid;place-content:center;text-align:center;background:#000e;color:#fff;animation:fp .4s ease-out}.fire b{font-size:110px}.fire div{font-size:28px;font-weight:800;margin:10px 30px}@keyframes fp{from{opacity:0;scale:.6}}</style>`);
const read=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch(e){return d}};
const key=d=>d.toLocaleDateString('sv'),today=()=>key(new Date());
const count=()=>window.streak?window.streak():0;
const word=n=>n%10==1&&n%100!=11?'день':n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'дня':'дней';
function card(){const days=read('days',{}),n=count(),best=Math.max(n,+localStorage.best||0);localStorage.best=best;
const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);let week='';
['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].forEach(w=>{const k=key(d);week+=`<span>${w}<i class="${days[k]?'on':''}${k==today()?' now':''}">${days[k]?'🔥':''}</i></span>`;d.setDate(d.getDate()+1)});
return `<div class="c st"><div class="n">🔥 ${n}</div><b>${word(n)} подряд</b><div class="week">${week}</div><div class="m">${days[today()]?'Сегодня засчитано!':'Реши хотя бы одну задачу, чтобы продлить серию.'} Рекорд: ${best}. Один пропуск в неделю серию не сбивает.</div></div>`}
const oldHome=home;home=()=>{oldHome();v.querySelector('.hero').insertAdjacentHTML('beforebegin',card())};
/* праздник в первый раз за день */
let had=!!read('days',{})[today()],date=today();
setInterval(()=>{if(date!=today()){date=today();had=false}if(had||!read('days',{})[date])return;had=true;const n=count(),o=document.createElement('div');o.className='fire';
o.innerHTML=`<b>🔥</b><div>${n} ${word(n)} подряд!</div><div class="m">Нажми, чтобы продолжить</div>`;o.onclick=()=>o.remove();document.body.append(o);navigator.vibrate?.([60,50,120]);setTimeout(()=>o.remove(),4000)},800);
home();
})();

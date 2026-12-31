// кнопка «назад», плеер во время решения, настройки, цель и статистика
(()=>{
document.head.insertAdjacentHTML('beforeend','<style>.solving #pl{padding:3px 8px}.solving #pl img{width:32px;height:32px}.solving #pl #tr .m{display:none}.solving #pl button{width:40px;min-height:40px}</style>');
const read=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch(e){return d}};
let ui=read('ui',{sound:true,sens:1,list:''});
const save=()=>localStorage.ui=JSON.stringify(ui);
/* Android «назад»: плеер → назад по экрану → главная → выход */
window.vfBack=()=>{const f=document.getElementById('full');if(f&&f.classList.contains('open')){f.classList.remove('open');return true}
const b=[...v.querySelectorAll('button')].find(b=>b.textContent.trim().startsWith('‹'));if(b){b.click();return true}
if(!document.body.classList.contains('home')){if(document.getElementById('rt')&&!confirm('Выйти из раша? Прогресс раша пропадёт.'))return true;home();return true}
return false};
/* плеер сжимается, пока решаешь; свайп по нему переключает трек */
new MutationObserver(()=>document.body.classList.toggle('solving',!!v.querySelector('#in,#ab,#hb,input[data-j]'))).observe(v,{childList:true,subtree:true});
const pl=document.getElementById('pl');let x=0;
pl.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
pl.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>60)N(d<0?'next':'prev')},{passive:true});
/* движение под ритм */
const feed=window.vfAudio;const k=n=>Math.min(1,n*ui.sens);
window.vfAudio=(b,m,h,s)=>{if(ui.sound&&feed)feed(k(b),k(m),k(h),s.map(k))};
const oldHome=home;home=()=>{oldHome();const h=v.querySelector('.hero');
if(ui.list){h.insertAdjacentHTML('afterend','<button class="w" id="mylist">▶ Мой плейлист</button>');document.getElementById('mylist').onclick=()=>window.Native&&Native.openUrl(ui.list)}
if(me_.goal)h.insertAdjacentHTML('afterend',`<div class="c">Цель: <b>${Number(me_.goal)}</b> баллов</div>`)};
const oldMe=me;me=()=>{oldMe();const done=read('done',{}),mock=read('mock',[]),total=T.reduce((s,t)=>s+t.q.length,0);
const solved=T.reduce((s,t)=>s+t.q.filter((_,j)=>done[t.h+':'+j]).length,0);
v.insertAdjacentHTML('beforeend',`<div class="c"><b>Статистика</b><br>Задач из тем: ${solved} из ${total}<br>С новыми числами: ${done.extra||0}<br>Дней с занятиями: ${Object.keys(read('days',{})).length}<br>Ошибок в повторении: ${read('err',[]).length}<br>Лучший пробник: ${mock.length?Math.max(...mock.map(m=>m.score))+' из 12':'пока нет'}</div>
<div class="c"><b>Цель по баллам</b><input id="goal" type="number" min="0" max="100" placeholder="Например, 90"></div>
<div class="c"><b>Плеер</b><button class="w" id="snd"></button><div class="m">Чувствительность волны</div><input id="sens" type="range" min="0.5" max="2" step="0.1"><input id="pll" placeholder="Ссылка на плейлист Яндекс Музыки"></div>`);
const $$=i=>document.getElementById(i),label=()=>$$('snd').textContent='Движение под ритм: '+(ui.sound?'включено':'выключено');
$$('goal').value=me_.goal||'';$$('goal').oninput=()=>{me_.goal=Math.min(100,Math.max(0,+$$('goal').value||0))||'';keep()};
label();$$('snd').onclick=()=>{ui.sound=!ui.sound;save();label()};
$$('sens').value=ui.sens;$$('sens').oninput=()=>{ui.sens=+$$('sens').value;save()};
$$('pll').value=ui.list;$$('pll').oninput=()=>{const u=($$('pll').value.match(/https:\/\/music\.yandex\.\S+/)||[''])[0];ui.list=u;save()}};
home();
})();

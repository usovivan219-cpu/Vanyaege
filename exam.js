// диагностика и мини-пробник по 1-й части математики
(()=>{
document.head.insertAdjacentHTML('beforeend','<style>.nums{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.nums button{padding:0;min-height:48px}.nums .has{background:rgba(var(--a),.55)}.nums .now{background:rgb(var(--a));color:#000}.q{font-size:23px}</style>');
let hist=[];try{hist=JSON.parse(localStorage.mock||'[]')}catch(e){}
let run=null,timer;
const rnd=a=>a[Math.random()*a.length|0];
function make(limit){const list=[];for(let n=1;n<=12;n++){const ts=T.filter(t=>t.s=='m'&&t.num==n);if(!ts.length)continue;const t=rnd(ts);list.push({n,q:t.g?t.g():rnd(t.q),a:''})}
run={list,i:0,limit,start:Date.now()};show()}
window.startExam=m=>{if(run&&!confirm('Начать заново? Незаконченный вариант пропадёт.'))return;make(m*60)};
window.resumeExam=()=>show();
function show(){clearInterval(timer);scrollTo(0,0);const x=run.list[run.i],last=run.i==run.list.length-1;
v.innerHTML=`<h1>${run.limit?'Мини-пробник':'Диагностика'}</h1><div id="ex" class="m"></div><div class="nums">${run.list.map((e,i)=>`<button class="${i==run.i?'now':e.a?'has':''}" data-i="${i}">${e.n}</button>`).join('')}</div><div class="c q">Задание №${x.n}<br>${x.q[0]}<input id="in" placeholder="Ответ"></div><button class="p w" id="nx">${last?'Закончить и проверить':'Следующее'}</button>${last?'':'<button class="w" id="fin">Закончить сейчас</button>'}`;
$('in').value=x.a;$('in').oninput=()=>x.a=$('in').value.trim();
v.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{run.i=+b.dataset.i;show()});
const ask=()=>{const empty=run.list.filter(e=>!e.a).length;if(!empty||confirm('Без ответа: '+empty+'. Всё равно закончить?'))end()};
$('nx').onclick=()=>{if(last)ask();else{run.i++;show()}};if($('fin'))$('fin').onclick=ask;
tick();timer=setInterval(tick,500)}
function tick(){if(!run||!$('ex'))return clearInterval(timer);const s=(Date.now()-run.start)/1000,left=run.limit-s;
if(run.limit&&left<=0)return end();const t=run.limit?left:s;$('ex').textContent=(run.limit?'Осталось ':'Прошло ')+Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}
function end(){clearInterval(timer);const r=run;run=null;const res=r.list.map(e=>({...e,ok:!!e.a&&norm(e.a)===norm(e.q[1])})),score=res.filter(e=>e.ok).length;
res.forEach(e=>!e.ok&&window.addMistake?.(e.q));window.markDay?.();
hist.unshift({d:new Date().toLocaleDateString('ru'),type:r.limit?'Пробник':'Диагностика',score,max:res.length,weak:res.filter(e=>!e.ok).map(e=>e.n)});hist=hist.slice(0,20);localStorage.mock=JSON.stringify(hist);result(res,score)}
function result(res,score){scrollTo(0,0);const weak=res.filter(e=>!e.ok);
v.innerHTML=`<h1>${score} из ${res.length}</h1><div class="c">Это первичные баллы за первую часть.</div>`+
(weak.length?'<h2>Что подтянуть</h2>'+weak.map(e=>`<div class="c"><b>№${e.n}. ${NUMS.m[e.n-1]}</b><br>${e.q[0]}<br>Твой ответ: <span class="my"></span><br>Правильный: ${e.q[1]}<div class="m">${e.q[2]}</div><button class="p w" onclick="num('m',${e.n})">Повторить теорию</button></div>`).join(''):'<div class="c">Всё верно. Отличная работа!</div>')+'<button class="w" onclick="home()">На главную</button>';
v.querySelectorAll('.my').forEach((s,i)=>s.textContent=weak[i].a||'нет ответа')}
const oldHome=home;home=()=>{oldHome();const l=hist[0];
v.querySelector('.hero').insertAdjacentHTML('afterend',(run?'<button class="p w" onclick="resumeExam()">Продолжить вариант</button>':'')+
`<button class="w" onclick="startExam(0)">Диагностика: что я знаю</button><button class="w" onclick="startExam(30)">Мини-пробник, 30 минут</button>`+
(hist.length?`<div class="c"><b>Мои результаты</b>${hist.slice(0,5).map(h=>`<div>${h.d} · ${h.type}: ${h.score} из ${h.max}</div>`).join('')}${l.weak.length?`<div class="m">Слабые номера: ${l.weak.join(', ')}</div>`:''}</div>`:''))};
home();
})();

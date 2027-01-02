// курс по дням: тест уровня, темп, совет ИИ, уроки по ступенькам
(()=>{
document.head.insertAdjacentHTML('beforeend','<style>.day{margin:22px 0 6px;font-weight:800;text-align:center}.node{display:block;width:86px;height:86px;border-radius:50%;margin:10px auto 4px;font-size:32px;padding:0;box-shadow:0 7px 0 #0008}.node.lock{filter:grayscale(1);opacity:.4}.cap{text-align:center;font-size:15px}</style>');
const read=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch(e){return d}};
let C=read('course',null);const save=()=>localStorage.course=JSON.stringify(C);
const iso=d=>d.toLocaleDateString('sv'),el=i=>document.getElementById(i);
const TEMPO={slow:.7,mid:1,fast:1.5},WD=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];
const diag=()=>read('mock',[]).find(m=>m.type=='Диагностика');
const examDays=()=>me_.date?Math.max(0,Math.ceil((new Date(me_.date)-Date.now())/864e5)):150;
const opt=(id,list,cur)=>`<select id="${id}">${list.map(([a,b])=>`<option value="${a}"${a==cur?' selected':''}>${b}</option>`).join('')}</select>`;
/* этапы: темы → контрольная; в конце пробники */
const STAGES=['Фундамент: уравнения и вероятность','Геометрия и векторы','Функции и текстовые задачи','Вторая часть','Финиш: пробники'];
function lessons(target){const weak=diag()?.weak||[],out=[];
[[6,7,4,5],[1,2,3],[8,9,10,11,12]].forEach((nums,s)=>{let c=0;
T.filter(t=>t.s=='m'&&nums.includes(t.num)).sort((a,b)=>(a.h[0]=='★')-(b.h[0]=='★')||weak.includes(b.num)-weak.includes(a.num)||nums.indexOf(a.num)-nums.indexOf(b.num))
.forEach(t=>{out.push({k:'t',h:t.h,s});if(++c%5==0)out.push({k:'r',s})});out.push({k:'c',s},{k:'m',s})});
if(target>=70)[[13,0],[15,0],[15,1],[16,0],[16,1],[14,0],[17,0],[18,0],[19,0]].forEach(([n,i])=>out.push({k:'p',n,i,s:3}));
out.push({k:'r',s:4},{k:'m',s:4},{k:'r',s:4},{k:target>=70?'f':'m',s:4});return out}
const perDay=()=>Math.max(1,Math.round(C.min*TEMPO[C.tempo]/15));
const name=l=>l.k=='c'?'Контрольная '+(l.s+1):l.k=='f'?'Полный пробник':l.k=='t'?l.h:l.k=='r'?'Повторение':l.k=='m'?'Пробник':'Часть 2, №'+l.n;
const icon=l=>({t:'📘',r:'🔁',m:'🏁',p:'✍️',c:'📝',f:'🏆'})[l.k];
window.coursePage=()=>{scrollTo(0,0);if(!C)return setup();
if(C.list.some(l=>l.s==null)){const old=C.list.filter((l,i)=>C.done[i]).map(name);C.list=lessons(C.target);C.done={};C.list.forEach((l,i)=>{const p=old.indexOf(name(l));if(p>=0){C.done[i]=1;old.splice(p,1)}});save()}
const left=C.list.map((l,i)=>[l,i]).filter(([l,i])=>!C.done[i]),done=C.list.length-left.length,per=perDay();
const need=Math.ceil(left.length/per),have=Math.floor(examDays()/7*C.days.length);
let html=`<button onclick="home()">‹ Назад</button><h1>Мой курс</h1><div class="c">Пройдено ${done} из ${C.list.length}<div class="bar"><i style="width:${done/C.list.length*100}%"></i></div>${C.days.map(d=>WD[d]).join(', ')} по ${C.min} мин · ${per} ур. в день<br>Осталось учебных дней по плану: ${need}, до экзамена их ${have}.<br>${need>have?'<b>Не успеваем: добавь день или ускорь темп.</b>':'Успеваем, остаток времени на пробники и повторение.'}</div>`;
html+='<div class="c"><b>Этапы</b>'+STAGES.map((s,k)=>{const l=C.list.map((x,i)=>[x,i]).filter(([x])=>x.s==k);if(!l.length)return'';const p=l.filter(([x,i])=>C.done[i]).length/l.length,res=(C.res||[]).find(r=>r.s==k);return `<div>${p==1?'✓':k+1+'.'} ${s}${res?` · ${res.t}: ${res.score} из ${res.max}`:''}<div class="bar"><i style="width:${p*100}%"></i></div></div>`}).join('')+'</div>';
const d=new Date();let n=0;
for(let day=0;day<6&&n<left.length;d.setDate(d.getDate()+1)){if(!C.days.includes(d.getDay()))continue;
html+=`<div class="day">${iso(d)==iso(new Date())?'Сегодня':WD[d.getDay()]+', '+d.toLocaleDateString('ru',{day:'numeric',month:'long'})}</div>`;
for(let j=0;j<per&&n<left.length;j++,n++){const[l,i]=left[n];html+=`<button class="node ${n?'lock':'p'}" data-l="${i}" style="translate:${[0,60,0,-60][n%4]}px">${icon(l)}</button><div class="cap">${name(l)}</div>`}day++}
v.innerHTML=html+'<button class="w" id="re">Изменить план</button>';
v.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{if(b.classList.contains('lock'))return alert('Сначала пройди предыдущий урок');start(+b.dataset.l)});el('re').onclick=setup};
function setup(){scrollTo(0,0);const dg=diag(),c=C||{days:[1,3,5],min:30,tempo:'mid',target:80};
v.innerHTML=`<button onclick="home()">‹ Назад</button><h1>План подготовки</h1>
<div class="c"><b>1. Твой уровень</b><br>${dg?`Тест: ${dg.score} из ${dg.max}. Слабые номера: ${dg.weak.join(', ')||'нет'}`:'Пройди тест из 12 задач, потом вернись сюда.'}<button class="w" onclick="startExam(0)">${dg?'Пройти тест заново':'Пройти тест'}</button></div>
<div class="c"><b>2. Когда экзамен</b><input id="dt" type="date">Цель по баллам<input id="tg" type="number" value="${c.target}">Дни занятий<br>${[1,2,3,4,5,6,0].map(d=>`<label style="display:inline-block;margin-right:12px"><input type="checkbox" data-d="${d}"${c.days.includes(d)?' checked':''}>${WD[d]}</label>`).join('')}<br>Сколько за раз${opt('mn',[[15,'15 минут'],[30,'30 минут'],[45,'45 минут'],[60,'1 час'],[90,'1,5 часа']],c.min)}Темп${opt('tp',[['slow','спокойный'],['mid','обычный'],['fast','быстрый']],c.tempo)}
<button class="w" id="ai">🎓 ИИ: сколько мне заниматься?</button><p id="adv" style="white-space:pre-wrap"></p></div><button class="p w" id="mk">Составить курс</button>`;
el('dt').value=me_.date||'';el('dt').onchange=()=>{me_.date=el('dt').value;keep()};
el('ai').onclick=advise;
el('mk').onclick=()=>{const days=[...v.querySelectorAll('[data-d]:checked')].map(x=>+x.dataset.d);if(!days.length)return alert('Выбери хотя бы один день');
const target=+el('tg').value||80,old=C?C.list.filter((l,i)=>C.done[i]).map(name):[],list=lessons(target),done={};
list.forEach((l,i)=>{const p=old.indexOf(name(l));if(p>=0){done[i]=1;old.splice(p,1)}});
C={days,min:+el('mn').value,tempo:el('tp').value,target,list,done};save();coursePage()}}
async function advise(){const out=el('adv'),cfg=read('ai',{}),dg=diag(),score=dg?dg.score:null;
const set=(n,m)=>{const order=[1,3,5,2,4,6,0].slice(0,n);v.querySelectorAll('[data-d]').forEach(x=>x.checked=order.includes(+x.dataset.d));el('mn').value=m};
const simple=()=>{const n=score==null?3:score<5?5:score<9?4:3,m=examDays()<90?60:45;set(n,m);return `Совет без ИИ: ${n} раза в неделю по ${m} минут. Настройки выше уже выставил.`};
if(!cfg.key){out.textContent=simple();return}out.textContent='Думаю…';
const stop=new AbortController(),tm=setTimeout(()=>stop.abort(),45000);
try{const url=cfg.url?cfg.url.replace(/\/+$/,'').replace(/(\/chat\/completions)?$/,'/chat/completions'):'https://api.deepseek.com/chat/completions';
const r=await fetch(url,{method:'POST',signal:stop.signal,headers:{'Content-Type':'application/json',Authorization:'Bearer '+cfg.key},body:JSON.stringify({model:cfg.model||'deepseek-flash',thinking:cfg.url?undefined:{type:'disabled'},messages:[{role:'user',content:`Ты репетитор ЕГЭ по профильной математике. До экзамена ${examDays()} дней, цель ${el('tg').value} баллов, тест первой части: ${score??'не пройден'} из 12, слабые номера: ${dg?.weak.join(',')||'нет данных'}. Посоветуй реалистичный режим без перегрузки. Ответь только JSON: {"days":число от 2 до 6,"minutes":15, 30, 45, 60 или 90,"text":"по-русски, до 5 предложений, как готовиться по этапам"}`}]})});
if(!r.ok)throw Error(r.status);const j=JSON.parse((await r.json()).choices[0].message.content.match(/\{[\s\S]*\}/)[0]);
set(Math.min(6,Math.max(2,+j.days||3)),[15,30,45,60,90].includes(+j.minutes)?+j.minutes:45);out.textContent=j.text+'\n\nСовет ИИ, он может ошибаться.'}
catch(e){out.textContent='ИИ не ответил. '+simple()}clearTimeout(tm)}
const finish=i=>{C.done[i]=1;save();window.markDay?.()};
function start(i){const l=C.list[i];
if(l.k=='m'){finish(i);return startExam(30)}
if(l.k=='c')return control(i);if(l.k=='f')return full(i);
if(l.k=='p'){part2(l.n,l.i);const b=document.createElement('button');b.className='p w';b.textContent='Урок пройден';b.onclick=()=>{finish(i);coursePage()};return v.append(b)}
const t=T.find(t=>t.h==l.h);
const pool=T.filter(x=>x.s=='m'&&C.list.some((y,j)=>C.done[j]&&y.h==x.h));
const q=l.k=='t'?[...t.q,...(t.g?[t.g(),t.g(),t.g()]:[])].slice(0,5):Array.from({length:6},()=>{const x=(pool.length?pool:T)[Math.random()*(pool.length||T.length)|0];return x.g?x.g():x.q[0]});
const total=q.length;let ok=0;
const ask=()=>{scrollTo(0,0);if(!q.length){finish(i);v.innerHTML=`<h1>Урок пройден! 🎉</h1><div class="c">Все ${total} задач решены.</div><button class="p w" onclick="coursePage()">Дальше по курсу</button>`;return}
v.innerHTML=`<button onclick="coursePage()">‹ Выйти</button><div class="bar"><i style="width:${ok/total*100}%"></i></div><div class="c" style="font-size:23px">${q[0][0]}<input id="in" placeholder="Ответ"><button class="p w" id="go">Проверить</button><p id="fb"></p></div>`;
el('go').onclick=()=>{const a=el('in').value;if(!a.trim())return;const x=q.shift(),right=norm(a)===norm(x[1]);
if(right){ok++;done[l.k=='t'?l.h+':'+(ok-1):'extra']=l.k=='t'?1:(done.extra||0)+1;localStorage.done=JSON.stringify(done)}else{q.push(x);window.addMistake?.(x)}
el('fb').textContent=right?'✓ Верно!':`✗ Ответ: ${x[1]}. ${x[2]}. Эта задача вернётся в конце.`;el('go').textContent='Дальше';el('go').onclick=ask}};
if(l.k!='t')return ask();
v.innerHTML=`<button onclick="coursePage()">‹ Выйти</button><h1>${t.h}</h1><div class="c" style="font-size:22px">${t.t?t.t+'<br><br>':''}<b>Пример</b><br>${t.q[0][0]}<br>${t.q[0][2]}. Ответ: ${t.q[0][1]}</div><button class="w" id="th">Полная теория</button><button class="p w" id="go">Тренироваться</button>`;
el('th').onclick=()=>open_(T.indexOf(t));el('go').onclick=ask}
const right=(a,q)=>!!a&&norm(a)===norm(q[1]);
const result=(s,t,score,max)=>{C.res=[{s,t,score,max},...(C.res||[]).filter(r=>r.s!=s)];save()};
function control(i){const l=C.list[i];
const list=C.list.filter(x=>x.k=='t'&&x.s==l.s).map(x=>T.find(t=>t.h==x.h)).sort(()=>Math.random()-.5).slice(0,12).map(t=>({t,q:t.g?t.g():t.q[1]}));
v.innerHTML=`<button onclick="coursePage()">‹ Выйти</button><h1>Контрольная ${l.s+1}</h1><div class="c">Без подсказок. Чтобы пройти этап, нужно 70%.</div>`+list.map((x,j)=>`<div class="c">${j+1}. ${x.q[0]}<input ${j?'':'id="in"'} data-a="" placeholder="Ответ"></div>`).join('')+'<button class="p w" id="go">Сдать</button>';
el('go').onclick=()=>{const a=[...v.querySelectorAll('[data-a]')].map(x=>x.value.trim());if(a.includes('')&&!confirm('Есть задачи без ответа. Сдать?'))return;
const bad=list.filter((x,j)=>!right(a[j],x.q)),score=list.length-bad.length,pass=score>=Math.ceil(list.length*.7);
bad.forEach(x=>window.addMistake?.(x.q));result(l.s,'контрольная',score,list.length);C.tries=C.tries||{};C.tries[i]=(C.tries[i]||0)+1;if(pass)finish(i);save();scrollTo(0,0);
v.innerHTML=`<h1>${score} из ${list.length}</h1><div class="c">${pass?'Этап пройден! 🎉':'Пока не хватает. Повтори темы ниже и попробуй ещё раз.'}</div>`+bad.map(x=>`<div class="c">${x.t.h}<br>${x.q[0]}<br>Ответ: ${x.q[1]}<div class="m">${x.q[2]}</div><button class="w" data-th="${T.indexOf(x.t)}">Теория</button></div>`).join('')+`<button class="p w" onclick="coursePage()">К курсу</button>${!pass&&C.tries[i]>1?'<button class="w" id="skip">Идти дальше, вернусь позже</button>':''}`;
v.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>open_(+b.dataset.th));if(el('skip'))el('skip').onclick=()=>{finish(i);coursePage()}}}
/* полный пробник: черновик сохраняется, можно выйти и вернуться */
function full(i){const rnd=a=>a[Math.random()*a.length|0];
if(!C.draft){const one=[];for(let n=1;n<=12;n++){const t=rnd(T.filter(t=>t.s=='m'&&t.num==n));one.push(t.g?t.g():t.q[0])}
C.draft={start:Date.now(),one,two:[13,14,15,16,17,18,19].map(n=>({n,i:Math.random()*P2[n].length|0})),a:[]};save()}
const D=C.draft,left=Math.max(0,235-((Date.now()-D.start)/60000|0));scrollTo(0,0);
v.innerHTML=`<button onclick="coursePage()">‹ Выйти</button><h1>Полный пробник</h1><div class="c">Осталось минут: ${left} из 235. Вторую часть решай на бумаге.</div>`+D.one.map((q,j)=>`<div class="c">№${j+1}. ${q[0]}<input ${j?'':'id="in"'} data-a="${j}" placeholder="Ответ"></div>`).join('')+D.two.map(x=>`<div class="c">№${x.n}. ${P2[x.n][x.i].task}</div>`).join('')+'<button class="p w" id="go">Сдать работу</button>';
v.querySelectorAll('[data-a]').forEach(x=>{x.value=D.a[x.dataset.a]||'';x.oninput=()=>{D.a[x.dataset.a]=x.value.trim();save()}});
el('go').onclick=()=>{if(!confirm('Сдать работу?'))return;const first=D.one.filter((q,j)=>right(D.a[j],q)).length;D.one.forEach((q,j)=>!right(D.a[j],q)&&window.addMistake?.(q));scrollTo(0,0);
v.innerHTML=`<h1>Проверка</h1><div class="c">Первая часть: ${first} из 12<br>Оцени вторую часть честно по своему решению.</div>`+D.two.map(x=>`<div class="c">№${x.n}. ${P2[x.n][x.i].task}<div class="fm">${P2[x.n][x.i].ans}</div><select data-p>${CRIT[x.n].map((c,b)=>`<option value="${b}">${b}: ${c}</option>`).join('')}</select></div>`).join('')+'<button class="p w" id="sum">Посчитать баллы</button>';
el('sum').onclick=()=>{const total=first+[...v.querySelectorAll('[data-p]')].reduce((s,x)=>s+ +x.value,0);delete C.draft;result(4,'пробник',total,32);finish(i);scrollTo(0,0);
v.innerHTML=`<h1>${total} из 32</h1><div class="c">Это первичные баллы. Тестовые переводятся по официальной шкале года.</div><button class="p w" onclick="coursePage()">К курсу</button>`}}}
const oldHome=home;home=()=>{oldHome();v.querySelector('.hero').insertAdjacentHTML('beforebegin','<button class="p w" onclick="coursePage()">📅 Мой курс по дням</button>')};
home();
})();

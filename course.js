// курс: ИИ-учитель, шкалы прогресса, план на день, уровни и достижения
(()=>{
document.head.insertAdjacentHTML('beforeend','<style>.bar{height:12px;border-radius:9px;background:#2a2a2a;overflow:hidden;margin:8px 0}.bar i{display:block;height:100%;background:rgb(var(--a));border-radius:9px;transition:width .6s}.grid button small{display:block;font-size:11px}.msg{white-space:pre-wrap;border-radius:18px;padding:14px;margin:8px 0;background:#1b1b1d}.msg.u{background:rgba(var(--a),.28);margin-left:40px}.light .msg,.light .bar{background:#eee}</style>');
const read=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch(e){return d}};
const bar=p=>`<div class="bar"><i style="width:${Math.round(p*100)}%"></i></div>`;
const got=t=>Math.min(3,Object.keys(done).filter(k=>k.startsWith(t.h+':')).length)/3;
const avg=l=>l.length?l.reduce((s,t)=>s+got(t),0)/l.length:0;
const xp=()=>(Object.keys(done).filter(k=>k!=='extra').length+(done.extra||0))*10+read('mock',[]).length*50;
const today=()=>new Date().toLocaleDateString('sv');
/* практика в темах тоже идёт в прогресс */
document.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b||!b.nextElementSibling.textContent.startsWith('✓'))return;
const key=T[cur].h+':'+b.dataset.c;if(!done[key]){done[key]=1;localStorage.done=JSON.stringify(done)}window.markDay?.()});
const oldList=list;list=s=>{oldList(s);const mine=T.filter(t=>t.s==s);
v.querySelector('h1').insertAdjacentHTML('afterend',`<div class="c">Освоено ${Math.round(avg(mine)*100)}% добавленных тем${bar(avg(mine))}</div>`);
v.querySelectorAll('.grid button').forEach((b,i)=>{const l=mine.filter(t=>t.num==i+1);if(l.length)b.insertAdjacentHTML('beforeend',`<small>${Math.round(avg(l)*100)}%</small>`)})};
/* план: повторить ошибки, новая тема, набрать 5 задач */
const oldHome=home;home=()=>{oldHome();
let day=read('plan',{});if(day.d!==today()){day={d:today(),from:xp()};localStorage.plan=JSON.stringify(day)}
const due=read('err',[]).filter(e=>e.due<=today()).length,solved=Math.min(5,(xp()-day.from)/10|0),x=xp(),next=T.findIndex(t=>got(t)<1);
v.querySelector('.hero').insertAdjacentHTML('afterend',`<div class="c"><b>Уровень ${(x/100|0)+1}</b> · ${x} XP${bar(x%100/100)}</div>
<div class="c"><b>План на сегодня</b><button class="w" onclick="review()">${due?'○ Повторить ошибки: '+due:'✓ Ошибки повторены'}</button>${next<0?'':`<button class="w" onclick="open_(${next})">→ Тема: ${T[next].h}</button>`}<div>${solved>=5?'✓':'○'} Решить 5 задач: ${solved} из 5</div>${bar(solved/5)}</div><button class="p w" onclick="teacher()">🎓 Спросить ИИ-учителя</button>`)};
const oldMe=me;me=()=>{oldMe();const n=Object.keys(done).length,days=Object.keys(read('days',{})).length,mock=read('mock',[]);
v.insertAdjacentHTML('beforeend','<div class="c"><b>Достижения</b>'+[['Первая задача',n,1],['10 задач',n,10],['50 задач',n,50],['7 дней занятий',days,7],['Первый пробник',mock.length,1],['10 из 12 на пробнике',Math.max(0,...mock.map(m=>m.score)),10]].map(([t,a,b])=>`<div>${a>=b?'🏆':'🔒'} ${t}</div>${bar(Math.min(1,a/b))}`).join('')+'</div>')};
/* чат */
let chat=[];
window.teacher=(topic)=>{scrollTo(0,0);
v.innerHTML=`<button onclick="home()">‹ Назад</button><h1>ИИ-учитель</h1><div id="log"></div><button data-q="Объясни эту тему проще, на примере из жизни.">Объясни проще</button> <button data-q="Дай мне одну задачу по этой теме и не говори ответ.">Дай задачу</button> <button data-q="Спроси меня по теме, чтобы проверить понимание.">Проверь меня</button><textarea id="msg" placeholder="Напиши вопрос"></textarea><button class="p w" id="send">Отправить</button><div class="m">ИИ может ошибаться.</div>`;
const draw=()=>{const l=document.getElementById('log');if(!l)return;l.textContent='';chat.forEach(m=>{const d=document.createElement('div');d.className='msg'+(m.role=='user'?' u':'');d.textContent=m.content;l.append(d)})};
const send=async text=>{const cfg=read('ai',{});if(!text.trim())return;
if(!cfg.key){chat.push({role:'assistant',content:'Сначала впиши API-ключ в «Профиле».'});return draw()}
chat.push({role:'user',content:text});const wait={role:'assistant',content:'Думаю…'};const hist=chat.slice(-8);chat.push(wait);draw();
const stop=new AbortController(),tm=setTimeout(()=>stop.abort(),45000);
try{const url=cfg.url?cfg.url.replace(/\/+$/,'').replace(/(\/chat\/completions)?$/,'/chat/completions'):'https://api.deepseek.com/chat/completions';
const r=await fetch(url,{method:'POST',signal:stop.signal,headers:{'Content-Type':'application/json',Authorization:'Bearer '+cfg.key},body:JSON.stringify({model:cfg.model||'deepseek-flash',thinking:cfg.url?undefined:{type:'disabled'},max_tokens:900,messages:[{role:'system',content:'Ты добрый репетитор ЕГЭ по профильной математике и физике. Объясняй школьнику коротко и по шагам, формулы без LaTeX. Сначала подсказывай, готовый ответ давай только по прямой просьбе.'+(topic?' Тема: '+topic:'')},...hist]})});
if(!r.ok)throw Error('ошибка '+r.status);wait.content=(await r.json()).choices[0].message.content}
catch(e){wait.content='Не получилось: '+(e.name=='AbortError'?'нет ответа':e.message)}clearTimeout(tm);draw()};
document.getElementById('send').onclick=()=>{const a=document.getElementById('msg');send(a.value);a.value=''};
v.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>send(b.dataset.q));draw()};
const oldOpen=open_;open_=(...a)=>{oldOpen(...a);const b=document.createElement('button');b.className='w';b.textContent='🎓 Спросить учителя по этой теме';b.onclick=()=>{chat=[];teacher(T[cur].h)};v.append(b)};
home();
})();

// extra.js — ИИ-помощник (кастомный URL / ключ / модель) и раш с соперником
(()=>{
document.head.insertAdjacentHTML('beforeend','<style>select,textarea{width:100%;min-height:48px;border-radius:14px;border:0;background:#222;color:#fff;font:16px system-ui;padding:12px;margin:6px 0}.light select,.light textarea{background:#fff;color:#000}label{display:block;padding:8px 0}label input{width:20px;height:20px;margin:0 10px 0 0;vertical-align:middle;padding:0}progress{width:100%;accent-color:rgb(var(--a))}nav button{padding:0 6px;font-size:13px}</style>');
document.querySelector('nav').insertAdjacentHTML('beforeend','<button onclick="rush()">Раш</button>');

let cfg={};try{cfg=JSON.parse(localStorage.ai||'{}')}catch(e){}
function apiEndpoint(){
  const raw=(cfg.url||'').trim().replace(/\/+$/,'');
  if(!raw) return 'https://api.deepseek.com/chat/completions';
  return /\/chat\/completions$/.test(raw) ? raw : raw+'/chat/completions';
}

const oldMe=me;
me=()=>{
  oldMe();
  v.insertAdjacentHTML('beforeend',`
    <div class="c">
      <b>ИИ / Кастомный API</b>
      <input id="url" placeholder="Кастомный URL сайта (пусто = DeepSeek)">
      <input id="key" type="password" placeholder="API-ключ">
      <input id="mod" placeholder="Модель (напр. deepseek-chat / gpt-4o-mini)">
      <button class="p" id="ks">Сохранить</button>
    </div>
  `);
  $('url').value=cfg.url||'';
  $('key').value=cfg.key||'';
  $('mod').value=cfg.model||'deepseek-chat';
  $('ks').onclick=()=>{
    cfg={url:$('url').value.trim(),key:$('key').value.trim(),model:$('mod').value.trim()};
    localStorage.ai=JSON.stringify(cfg);
    $('ks').textContent='Сохранено';
  };
};

async function ask(text){
  const out=$('aiout');
  if(!cfg.key){out.textContent='Впиши API-ключ в «Профиле».';return}
  out.textContent='Думаю…';
  const stop=new AbortController(), tm=setTimeout(()=>stop.abort(),45000);
  try{
    const body={
      model:cfg.model||'deepseek-chat',
      max_tokens:900,
      messages:[
        {role:'system',content:'Ты репетитор ЕГЭ. Отвечай по-русски, коротко, формулы обычными символами без LaTeX. Не называй ответ и не давай полное решение, пока тебя прямо об этом не попросят.'},
        {role:'user',content:text}
      ]
    };
    const r=await fetch(apiEndpoint(),{
      method:'POST',
      signal:stop.signal,
      headers:{'Content-Type':'application/json',Authorization:'Bearer '+cfg.key},
      body:JSON.stringify(body)
    });
    if(!r.ok) throw Error(r.status==401?'неверный ключ':r.status==402?'на счёте нет денег':'ошибка '+r.status);
    const data=await r.json();
    out.textContent=(data.choices?.[0]?.message?.content||'Пустой ответ')+'\n\nИИ может ошибаться.';
  }catch(e){
    out.textContent='Не получилось: '+(e.name=='AbortError'?'нет ответа':e.message);
  }
  clearTimeout(tm);
}

const oldTask=task;
task=()=>{
  oldTask();
  const q=(g||T[cur].q[k])[0];
  v.insertAdjacentHTML('beforeend','<div class="c">Помощник<textarea id="my" placeholder="Твой ход решения (для проверки)"></textarea><button data-ai="Дай только одну подсказку.">Подсказка</button> <button data-ai="Объясни теорию для этой задачи проще.">Проще</button> <button data-ai="Проверь мой ход решения и укажи первую ошибку.">Проверить ход</button> <button data-ai="Дай полное решение по шагам с ответом.">Полное решение</button> <button data-ai="Придумай похожую задачу без решения.">Похожая</button><p id="aiout" style="white-space:pre-wrap"></p></div>');
  v.querySelectorAll('[data-ai]').forEach(b=>b.onclick=()=>ask(`Задача: ${q}\nМой ход: ${$('my').value||'нет'}\n${b.dataset.ai}`));
};

let timer;
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
window.rush=(s='m')=>{
  clearInterval(timer);tab(4);
  const nums=[...new Set(T.filter(t=>t.s==s).map(t=>t.num))].sort((a,b)=>a-b);
  const opt=(id,list)=>`<select id="${id}">${list.map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select>`;
  v.innerHTML=`<h1>Раш</h1><button onclick="rush('m')">Математика</button> <button onclick="rush('f')">Физика</button>`+
  nums.map(n=>`<div class="c"><label><input type="checkbox" data-n="${n}"><b>№${n}. ${NUMS[s][n-1]}</b></label>${T.map((t,i)=>t.s==s&&t.num==n?`<label><input type="checkbox" data-t="${i}" data-of="${n}">${t.h}</label>`:'').join('')}</div>`).join('')+
  'Сколько задач'+opt('cnt',[[5,5],[10,10],[20,20]])+'Время'+opt('min',[[5,'5 минут'],[10,'10 минут'],[20,'20 минут'],[0,'без времени']])+'Соперник (бот)'+opt('bot',[[40,'средний'],[60,'слабый'],[25,'сильный'],[0,'без соперника']])+'<button class="p w" id="go">Начать</button><p id="warn"></p>';
  v.querySelectorAll('[data-n]').forEach(c=>c.onchange=()=>v.querySelectorAll(`[data-of="${c.dataset.n}"]`).forEach(x=>x.checked=c.checked));
  $('go').onclick=start;
};
function start(){
  const ids=[...v.querySelectorAll('[data-t]:checked')].map(c=>+c.dataset.t),n=+$('cnt').value,lim=$('min').value*60,speed=+$('bot').value;
  if(!ids.length){$('warn').textContent='Выбери хотя бы один подтип.';return}
  const seen=new Set(),pool=[],add=q=>{if(!seen.has(q[0])){seen.add(q[0]);pool.push(q)}};
  ids.forEach(i=>T[i].q.forEach(add));for(let x=0;x<300;x++){const t=T[ids[x%ids.length]];if(t.g)add(t.g())}
  const list=mix(pool).slice(0,n),acc={60:.6,40:.75,25:.9}[speed];
  const bot=speed?list.map((_,i)=>({at:(i+1)*speed*(.8+Math.random()*.4),ok:Math.random()<acc})):[];
  let i=0,score=0;const bad=[],t0=Date.now(),sec=()=>(Date.now()-t0)/1000;
  function show(){
    v.innerHTML=`<h1>Задача ${i+1} из ${list.length}</h1><div id="rt" class="m"></div>Ты<progress id="me" max="${list.length}" value="${i}"></progress>${speed?`Бот<progress id="bt" max="${list.length}" value="0"></progress>`:''}<div class="c">${list[i][0]}<input id="in" placeholder="Ответ"><button class="p" id="ok">Ответить</button></div><button id="end">Закончить</button>`;
    $('ok').onclick=()=>{if(!$('in').value.trim())return;if(norm($('in').value)===norm(list[i][1]))score++;else {bad.push(list[i]);window.addMistake?.(list[i])}++i<list.length?show():end()};
    $('end').onclick=end;tick();
  }
  function tick(){if(!$('rt'))return clearInterval(timer);const s=sec();if(lim&&s>=lim)return end();$('rt').textContent=lim?'Осталось '+Math.ceil(lim-s)+' с':'Прошло '+Math.floor(s)+' с';if(speed)$('bt').value=bot.filter(b=>b.at<=s).length}
  function end(){
    clearInterval(timer);const used=sec(),done=bot.filter(b=>!lim||b.at<=lim),bs=done.filter(b=>b.ok).length,bt=done.length?done[done.length-1].at:0;
    const res=!speed?'Готово':score>bs||score==bs&&used<bt?'Победа':score==bs?'Ничья':'Бот впереди';
    v.innerHTML=`<h1>${res}</h1><div class="c">Ты: ${score} из ${list.length}${speed?`<br>Бот: ${bs}`:''}</div>`+bad.map(q=>`<div class="c">${q[0]}<br>Ответ: ${q[1]}<div class="m">${q[2]}</div></div>`).join('')+'<button class="p w" onclick="rush()">Ещё раз</button>';
  }
  show();timer=setInterval(tick,500);
}
})();

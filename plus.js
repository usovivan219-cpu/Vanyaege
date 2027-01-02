// профиль (баннер, аватар, ник), серия дней, повтор ошибок, резервная копия
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>.head{position:relative;border-radius:24px;padding:56px 16px 14px;margin:0 0 12px;background:linear-gradient(135deg,rgba(var(--a),.7),#1a1020) center/cover;display:flex;gap:12px;align-items:center;color:#fff;text-shadow:0 2px 10px #000}.ava{width:72px;height:72px;flex:none;border-radius:22px;border:2px solid rgb(var(--a));background:#222 center/cover}.head b{flex:1;min-width:0;font-size:24px;overflow-wrap:anywhere}</style>`);
const read=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch(e){return d}};
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('sv')};
let err=read('err',[]),days=read('days',{});
const saveErr=()=>localStorage.err=JSON.stringify(err),mark=()=>{days[day()]=1;localStorage.days=JSON.stringify(days)};
function streak(){let n=0,free=-7;for(let i=0;i<400;i++){if(days[day(-i)])n++;else if(i){if(i-free<7)break;free=i}}return n}
window.addMistake=q=>{err=err.filter(e=>e.q[0]!==q[0]);err.push({q,step:0,due:day(1)});saveErr()};
const oldCheck=check;check=()=>{const q=g||T[cur].q[k];oldCheck();if($('r').textContent.startsWith('✓'))mark();else if($('in').value.trim())addMistake(q)};
function header(){const h=document.createElement('div');h.className='head';h.innerHTML=`<div class="ava"></div><b></b><span>🔥 ${streak()}</span>`;
h.querySelector('b').textContent=me_.name||'Твой ник';if(me_.banner)h.style.backgroundImage=`linear-gradient(#0003,#0009),url(${me_.banner})`;if(me_.ava)h.querySelector('.ava').style.backgroundImage=`url(${me_.ava})`;return h}
const oldHome=home;home=()=>{oldHome();$('hi').replaceWith(header());const due=err.filter(e=>e.due<=day()).length;
v.querySelector('.hero').insertAdjacentHTML('afterend',`<button class="w" onclick="review()">Мои ошибки: ${err.length}, на сегодня ${due}</button>`)};
window.review=()=>{const e=err.find(e=>e.due<=day());scrollTo(0,0);
if(!e){const next=err.map(e=>e.due).sort()[0];v.innerHTML=`<h1>Мои ошибки</h1><div class="c">На сегодня всё.${next?' Следующее повторение: '+next.split('-').reverse().join('.'):''}</div><button class="p w" onclick="home()">На главную</button>`;return}
v.innerHTML=`<h1>Повторение</h1><div class="c">${e.q[0]}<input id="in" placeholder="Ответ"><button class="p" id="ans">Ответить</button><p id="res"></p></div><button onclick="home()">Выйти</button>`;
$('ans').onclick=()=>{if(!$('in').value.trim())return;const ok=norm($('in').value)===norm(e.q[1]);
if(ok){mark();const wait=[3,7,21][e.step++];if(wait)e.due=day(wait);else err=err.filter(x=>x!==e)}else{e.step=0;e.due=day(1)}saveErr();
$('res').textContent=(ok?'✓ Верно. ':'✗ Неверно. ')+e.q[2]+'. Ответ: '+e.q[1];$('ans').textContent='Дальше';$('ans').onclick=review}};
function pick(accept,done){const i=document.createElement('input');i.type='file';i.accept=accept;i.onchange=()=>i.files[0]&&done(i.files[0]);i.click()}
const photo=(key,max)=>pick('image/*',f=>{const im=new Image();im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);me_[key]=c.toDataURL('image/jpeg',.82);try{keep()}catch(e){alert('Не хватило места для картинки')}me()};im.src=URL.createObjectURL(f)});
const KEYS=['done','me','err','days','mock','p2','ui','plan','course','best'];window.markDay=mark;window.streak=streak;
const oldMe=me;me=()=>{oldMe();v.querySelector('h1').replaceWith(header());$('nm').placeholder='Ник';$('nm').previousSibling.textContent='Ник';
v.querySelector('.head').insertAdjacentHTML('afterend','<button id="av">Сменить аватарку</button> <button id="bn">Сменить баннер</button>');
$('av').onclick=()=>photo('ava',256);$('bn').onclick=()=>photo('banner',900);
v.insertAdjacentHTML('beforeend','<div class="c">Резервная копия прогресса<br><button id="ex">Сохранить в файл</button> <button id="im">Восстановить</button></div>');
$('ex').onclick=()=>window.Native&&Native.saveFile('ege-backup.json',JSON.stringify(Object.fromEntries(KEYS.map(k=>[k,localStorage[k]||null]))));
$('im').onclick=()=>pick('*/*',async f=>{try{const d=JSON.parse(await f.text());if(!KEYS.some(k=>d[k]))throw 0;if(!confirm('Заменить текущий прогресс копией?'))return;KEYS.forEach(k=>d[k]&&(localStorage[k]=d[k]));location.reload()}catch(e){alert('Это не файл резервной копии')}})};
home();
})();

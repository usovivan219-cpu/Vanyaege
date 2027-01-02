// learn.js — глубокая теория по всем 12 заданиям 1-й части профильного ЕГЭ (ФИПИ)
// Страницы темы: 1. Теория (открыта полностью, с красной кнопкой к практике) -> 2. Практика -> 3. Проверка
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
body{font-size:19px;line-height:1.5}h1{font-size:30px;line-height:1.2}button{font-size:18px;min-height:56px}nav button{font-size:13px}#pl button{min-height:48px}
.c{font-size:20px}input{font-size:26px!important;height:60px}
.bc{background:#141414;border-radius:24px;padding:20px}.bc h3{margin:0 0 10px;font-size:23px;line-height:1.25;color:rgb(var(--a))}.bc p{margin:0 0 14px;font-size:20px}
.fm{background:rgba(var(--a),.16);border-radius:16px;padding:14px;margin:8px 0;font-size:25px;font-weight:800;text-align:center;overflow-wrap:anywhere}
.ex,.tr{border-radius:16px;padding:14px;margin-top:12px;background:#222}.tr{border-left:5px solid #ffb020}.ex b,.tr b{display:block;font-size:15px;color:#aaa;margin-bottom:4px}
.pic text{font-size:18px}
.light .bc{background:#eee}.light .ex,.light .tr{background:#fff}.light .ex b,.light .tr b{color:#555}
</style>`);
document.head.insertAdjacentHTML('beforeend',`<style>
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:12px 0}
.grid button{height:68px;border-radius:18px;font-size:22px;padding:0;text-align:center;font-weight:800}
.grid .no{opacity:.28}
.top-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0;position:sticky;top:0;z-index:12;background:rgba(0,0,0,.86);backdrop-filter:blur(10px);padding:8px 0}
.light .top-bar{background:rgba(255,255,255,.9)}
.btn-red{background:#e53935!important;color:#fff!important}
.page-nav{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}
.page-nav button.on{background:rgb(var(--a));color:#000}
.card-img{width:100%;display:block;border-radius:20px;margin:12px 0;background:#121215;border:1px solid rgba(var(--a),.32)}
.theory-stack{display:flex;flex-direction:column;gap:12px}
.pager{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
svg.pic{width:100%;background:#141414;border-radius:20px;margin:8px 0}
.pic path,.pic circle{fill:none;stroke:rgb(var(--a));stroke-width:3;stroke-linejoin:round}
.pic text{fill:#fff;font:700 15px system-ui;text-anchor:middle}
.cine-wrap{position:relative;border-radius:22px;overflow:hidden;background:#090b0a;border:1px solid rgba(var(--a),.4);box-shadow:0 12px 36px rgba(0,0,0,.55);margin:12px 0}
.cine-head{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:rgba(255,255,255,.04);border-bottom:1px solid rgba(255,255,255,.08)}
.cine-badge{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#000;background:rgb(var(--a));padding:3px 9px;border-radius:99px}
.cine-title{font-weight:800;font-size:15px;color:#fff;margin-left:8px;flex:1}
.cine-canvas{width:100%;height:auto;display:block;aspect-ratio:16/10;background:#090b0a}
.cine-ctrl{display:flex;align-items:center;gap:8px;padding:10px 12px;background:rgba(0,0,0,.75);border-top:1px solid rgba(255,255,255,.08)}
.cine-ctrl button{min-height:36px;padding:0 12px;font-size:14px;border-radius:12px}
.cine-bar{flex:1;height:6px;background:rgba(255,255,255,.16);border-radius:99px;overflow:hidden;cursor:pointer;position:relative}
.cine-fill{height:100%;width:0%;background:linear-gradient(90deg,rgb(var(--a)),#fff);border-radius:99px;transition:width .05s linear}
.cine-cap{padding:8px 14px 12px;font-size:14px;color:#d6ded2;line-height:1.35;min-height:44px;background:#090b0a}

</style>`);

const slug=s=>String(s).toLowerCase().replace(/[^a-zа-яё0-9]+/gi,'-').replace(/^-|-$/g,'');

const P={
'Прямоугольный треугольник':['M60 30V150H260ZM60 135H75V150',0,'45 95 a|160 172 b|175 80 c'],
'Углы треугольника':['M40 150L130 30L230 150H290',0,'70 143 α|130 62 β|205 143 γ|252 135 внешний'],
'Равнобедренный треугольник':['M60 150L160 30L260 150ZM160 30V150',0,'95 85 a|225 85 a|175 110 h'],
'Площадь и средняя линия':['M40 150L130 30L270 150ZM85 90H200',0,'142 82 m = c/2|155 172 c'],
'Параллелограмм':['M40 150L90 40H280L230 150Z',0,'75 140 α|100 62 180−α'],
'Ромб':['M160 20L270 95L160 170L50 95ZM50 95H270M160 20V170',0,'115 88 d₁/2|185 60 d₂/2'],
'Трапеция':['M40 150L100 40H220L280 150ZM70 95H250',0,'160 30 a|160 172 b|160 88 m'],
'Вписанный и центральный углы':['M95 140L160 25L225 140L160 95Z',[160,95,70],'160 60 α|160 125 2α'],
'Касательная':['M160 95V165H290L160 95',[160,95,70],'148 135 R|225 183 касательная'],
'Окружности и треугольник':['M99 60V130H221Z',[160,95,70],'160 85 c = 2R'],
'Четырёхугольник и окружность':['M110 46L220 52L215 140L100 135Z',[160,95,70],'115 70 A|205 130 C']
};
const E='M90 140A70 20 0 00230 140A70 20 0 0090 140';
Object.assign(P,{
'Куб':['M80 60H180V160H80ZM80 60L130 25H230L180 60M230 25V125L180 160',0,'130 180 a'],
'Параллелепипед':['M50 70H220V160H50ZM50 70L100 30H270L220 70M270 30V120L220 160',0,'135 180 a|262 160 b|34 120 c'],
'Призма':['M80 60H220L150 25ZM80 60V150H220V60M150 25V115L80 150M150 115L220 150',0,'235 110 h'],
'Пирамида':['M60 150L130 110H270L200 150ZM60 150L165 20L200 150M165 20L270 110M165 20L130 110',0,'180 100 h'],
'Цилиндр':['M90 45A70 20 0 00230 45A70 20 0 0090 45V140M230 45V140M160 45H230'+E,0,'195 38 r|245 100 h'],
'Конус':['M90 140L160 20L230 140M160 20V140H230'+E,0,'148 95 h|195 132 r|215 80 l'],
'Шар':['M90 95A70 20 0 00230 95A70 20 0 0090 95M160 95H230',[160,95,70],'195 88 R']
});
const pic=h=>{
  const p=P[h]; if(!p) return '';
  const c=p[1];
  return `<svg class="pic" viewBox="0 0 320 190">${c?`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`:''}<path d="${p[0]}"/>${p[2].split('|').map(s=>{const[x,y,...t]=s.split(' ');return `<text x="${x}" y="${y}">${t.join(' ')}</text>`}).join('')}</svg>`;
};

const NUM_THEORY={
m:{
1:[
  {title:'№1. Треугольники и площади',say:'В 1-й части почти любая задача на треугольник решается через прямоугольный треугольник, высоту или теорему синусов/косинусов.',formulas:['c² = a² + b² | S = 1/2·a·h','S = 1/2·a·b·sinγ | p = (a+b+c)/2','Средняя линия = 1/2 стороны, параллельна ей'],example:'Катеты 5 и 12 → гипотенуза 13, S = 30',trap:'Отрезок средней линии отсекает треугольник с площадью в 4 раза меньше, а не в 2.',kind:'bar'},
  {title:'№1. Окружности и четырёхугольники',say:'Главное правило: вписанный угол равен половине дуги, на которую опирается. Если угол опирается на диаметр — он 90°.',formulas:['Вписанный = дуга / 2 | Центральный = дуга','Вписанный 4-уг: ∠A + ∠C = 180°','Описанный 4-уг: AB + CD = BC + AD'],example:'Центральный 84° → вписанный 42°',trap:'Радиус, проведённый в точку касания, всегда перпендикулярен касательной.',kind:'steps'}
],
2:[
  {title:'№2. Векторы: координаты и длина',say:'Чтобы найти координаты вектора, вычитай из координат конца координаты начала. Длина — это Пифагор по осям.',formulas:['AB = (x₂ − x₁; y₂ − y₁)','|a| = √(x² + y²)','k·a = (k·x; k·y)'],example:'A(1;2), B(4;6) → AB(3;4), |AB| = 5',trap:'Не перепутай начало и конец: знак минус меняет направление.',kind:'steps'},
  {title:'№2. Скалярное произведение',say:'Скалярное произведение помогает проверить угол между векторами: если 0 — векторы перпендикулярны.',formulas:['a·b = x₁x₂ + y₁y₂','a·b = |a|·|b|·cosφ','a ⊥ b ⇔ a·b = 0'],example:'a(3;4), b(2;−1) → 3·2 + 4·(−1) = 2',trap:'В ответе получается число, а не вектор.',kind:'bar'}
],
3:[
  {title:'№3. Объёмы многогранников',say:'Призма и параллелепипед — основание на высоту. Пирамида — треть от призмы с тем же основанием и высотой.',formulas:['Куб: V = a³, Sполн = 6a²','Параллелепипед: V = abc, d² = a²+b²+c²','Призма: V = Sосн·h | Пирамида: V = 1/3·Sосн·h'],example:'Пирамида: Sосн = 27, h = 10 → V = 90',trap:'В пирамиде постоянно забывают умножить на 1/3.',kind:'steps'},
  {title:'№3. Тела вращения',say:'Цилиндр, конус и шар строятся вокруг оси. В ЕГЭ почти всегда просят V/π или S/π.',formulas:['Цилиндр: V = πr²h, Sбок = 2πrh','Конус: V = 1/3·πr²h, Sбок = πrl, l² = r²+h²','Шар: V = 4/3·πR³, S = 4πR²'],example:'Конус r=3, h=4 → l=5, V/π = 12',trap:'Образующая l — это гипотенуза в осевом сечении, не путай с h.',kind:'bar'}
],
4:[
  {title:'№4. Классическая вероятность',say:'Работает, когда все исходы равновозможны. Считаем «сколько нужно» и делим на «сколько всего».',formulas:['P = m / n','0 ≤ P ≤ 1','P(не A) = 1 − P(A)'],example:'9 билетов из 25 → P = 0,36',trap:'Если спрашивают «не попадётся», не забудь вычесть из 1.',kind:'bar'}
],
5:[
  {title:'№5. Независимые и совместные события',say:'Сначала определи союз по смыслу: «И» (оба события) — умножаем, «ИЛИ» (хотя бы одно из несовместных) — складываем.',formulas:['P(A и B) = P(A)·P(B)','Несовместные: P(A или B) = P(A) + P(B)','P(хотя бы одно) = 1 − P(ни одного)'],example:'Два выстрела по 0,6 → оба мимо: 0,4·0,4 = 0,16',trap:'Для «хотя бы одного» быстрее посчитать противоположное событие.',kind:'bar'}
],
6:[
  {title:'№6. Показательные и иррациональные',say:'В показательных уравниваем основания; в иррациональных возводим в квадрат и проверяем знак правой части.',formulas:['a^f = a^g ⇒ f = g (a > 0, a ≠ 1)','√A = B ⇒ A = B² и B ≥ 0'],example:'2^(x−3) = 16 → x − 3 = 4 → x = 7',trap:'Корень чётной степени не может быть отрицательным.',kind:'steps'},
  {title:'№6. Логарифмические уравнения',say:'Переводим логарифм в степень по определению и обязательно держим в голове ОДЗ.',formulas:['logₐb = c ⇔ b = aᶜ','ОДЗ: b > 0, a > 0, a ≠ 1'],example:'log₂(x+5) = 4 → x+5 = 16 → x = 11',trap:'После решения проверь, что аргумент строго больше нуля.',kind:'steps'}
],
7:[
  {title:'№7. Степени и корни',say:'При умножении одинаковых оснований показатели складываются, при делении — вычитаются.',formulas:['aᵐ·aⁿ = aᵐ⁺ⁿ | aᵐ/aⁿ = aᵐ⁻ⁿ','(aᵐ)ⁿ = aᵐⁿ | a^(m/n) = ⁿ√(aᵐ)'],example:'2⁷·2³ / 2⁸ = 2² = 4',trap:'Не складывай показатели при возведении степени в степень.',kind:'bar'},
  {title:'№7. Логарифмы и тригонометрия',say:'Сумма логарифмов превращается в логарифм произведения. В тригонометрии держи базовое тождество.',formulas:['logₐx + logₐy = logₐ(xy)','logₐ(x/y) = logₐx − logₐy','sin²α + cos²α = 1 | 1 + tg²α = 1/cos²α'],example:'log₆4 + log₆9 = log₆36 = 2',trap:'Следи за знаком при формулах приведения и чётностью cos.',kind:'bar'}
],
8:[
  {title:'№8. Геометрический смысл производной',say:'Производная в точке равна тангенсу угла наклона касательной (угловому коэффициенту k).',formulas:['f′(x₀) = k = tg α','Касательная параллельна Ox ⇔ f′(x₀) = 0'],example:'Касательная под 45° → f′(x₀) = 1',trap:'Сначала посмотри, график f(x) перед тобой или f′(x).',kind:'curve'},
  {title:'№8. Монотонность и экстремумы',say:'Где f′(x) > 0 — функция растёт; где f′(x) < 0 — убывает. Смена знака с + на − даёт максимум.',formulas:['f′ > 0 ⇒ f возрастает','f′ < 0 ⇒ f убывает','Точки экстремума: f′(x) = 0 и смена знака'],example:'На графике f′(x) считаем количество смен знака',trap:'Если дан график f′(x), нули графика — это НЕ значения самой функции.',kind:'curve'}
],
9:[
  {title:'№9. Работа с формулами',say:'Подставь известные величины, вырази нужную переменную и реши уравнение или неравенство.',formulas:['Выражаем неизвестное до подстановки','Квадратное неравенство → метод интервалов'],example:'S = v₀t + at²/2 → подставляем числа',trap:'Всегда проверяй размерности (км/ч, м/с, секунды).',kind:'steps'}
],
10:[
  {title:'№10. Движение и работа',say:'Собирай таблицу: путь/работа, скорость/производительность, время. За единицу работы часто берут 1.',formulas:['S = v·t | A = p·t','По течению: v + u | Против: v − u'],example:'Встречное движение: скорость сближения v₁ + v₂',trap:'Переводи минуты в доли часа (15 мин = 0,25 ч).',kind:'steps'},
  {title:'№10. Сплавы, смеси и проценты',say:'Главное уравнение: масса вещества до смешивания равна массе вещества после.',formulas:['m_в-ва = m_смеси · w','w_итог = (m₁w₁ + m₂w₂) / (m₁ + m₂)'],example:'Смешиваем растворы → следим за чистым веществом',trap:'Проценты перед подстановкой переводи в доли (20% = 0,2).',kind:'bar'}
],
11:[
  {title:'№11. Линейные, параболы и гиперболы',say:'Бери 2–3 точные точки на пересечении линий сетки и составляй систему для нахождения коэффициентов.',formulas:['y = kx + b','y = ax² + bx + c','y = k/x'],example:'Подставляем две точки → находим k и b',trap:'Не бери точки «на глаз», если они не лежат в узлах сетки.',kind:'curve'},
  {title:'№11. Показательные и логарифмические графики',say:'По двум точкам находим основание и сдвиг, затем подставляем нужное x или y.',formulas:['y = a^x + c','y = logₐ(x + b)'],example:'По графику определяем a → считаем f(x₀)',trap:'Проверяй знак сдвига внутри скобок.',kind:'curve'}
],
12:[
  {title:'№12. Смысл поиска экстремума',say:'Представь горку и яму. Производная показывает наклон: в вершине и на дне касательная горизонтальна.',formulas:['(xⁿ)′ = n·xⁿ⁻¹','(k·x)′ = k | (const)′ = 0'],example:'y = x³ − 3x + 5 ⇒ y′ = 3x² − 3',trap:'В бланк пишем значение функции y, а не точку x.',kind:'curve'},
  {title:'№12. Алгоритм на отрезке [a; b]',say:'Находим нули производной, оставляем только те, что попали в отрезок, и сравниваем значения в них и на концах.',formulas:['1) y′ = 0 → корни','2) Отбор корней ∈ [a; b]','3) Сравнить y(корни), y(a), y(b)'],example:'[0; 2]: x = 1 → y(1) = 3',trap:'Не забывай про концы отрезка — минимум может быть там.',kind:'steps'}
]
}
};

const RICH={
'Наименьшее значение функции':NUM_THEORY.m[12],
'Классическая вероятность':NUM_THEORY.m[4],
'Показательные уравнения':NUM_THEORY.m[6],
'Логарифмические уравнения':NUM_THEORY.m[6],
'Иррациональные уравнения':NUM_THEORY.m[6],
'Степени и логарифмы':NUM_THEORY.m[7],
'Равноускоренное движение':[{title:'Кинематика',say:'Ускорение показывает, насколько меняется скорость за 1 секунду.',formulas:['v = v₀ + at','S = v₀t + at²/2'],example:'v₀=2, a=3, t=4 → v=14, S=32',trap:'Сначала возводи t в квадрат.',kind:'curve'}],
'Второй закон Ньютона':[{title:'Динамика',say:'Складываем силы с учётом направления: вперёд +, назад −.',formulas:['F_рез = F_тяг − F_тр','a = F_рез / m'],example:'(30−10)/5 = 4 м/с²',trap:'Сначала найди общую силу, потом дели.',kind:'bar'}],
'Закон Ома':[{title:'Цепи постоянного тока',say:'Последовательно сопротивления складываются, ток ищем как U / R.',formulas:['I = U / R','R = R₁ + R₂'],example:'12 / (2+4) = 2 А',trap:'Следи за единицами измерения.',kind:'bar'}]
};

function drawVisual(x, kind, accent, w, h){
  x.save();
  if(kind==='curve'){
    const ox=w-310, oy=h-120;
    x.strokeStyle='rgba(255,255,255,.25)'; x.lineWidth=2;
    x.beginPath(); x.moveTo(ox,oy-170); x.lineTo(ox,oy+40); x.moveTo(ox-20,oy); x.lineTo(ox+250,oy); x.stroke();
    x.strokeStyle=`rgb(${accent})`; x.lineWidth=4;
    x.beginPath();
    for(let t=-1.6;t<=2.2;t+=0.08){
      const px=ox+85+t*65, py=oy-(t*t*t-3*t)*24;
      if(t===-1.6) x.moveTo(px,py); else x.lineTo(px,py);
    }
    x.stroke();
    x.fillStyle='#3ddc84'; x.beginPath(); x.arc(ox+150, oy+48, 8, 0, Math.PI*2); x.fill();
  }else if(kind==='bar'){
    const ox=w-280, oy=h-115, vals=[65,110,155];
    vals.forEach((v,i)=>{x.fillStyle=i===1?`rgb(${accent})`:`rgba(${accent},.35)`;x.fillRect(ox+i*70,oy-v,48,v)});
  }else{
    const ox=w-250, oy=160;
    for(let i=0;i<3;i++){
      const y=oy+i*82;
      x.fillStyle=`rgba(${accent},.22)`; x.fillRect(ox,y,190,48);
      x.strokeStyle=`rgb(${accent})`; x.lineWidth=2; x.strokeRect(ox,y,190,48);
      x.fillStyle='#fff'; x.font='700 20px system-ui,sans-serif'; x.fillText('Шаг '+(i+1),ox+18,y+31);
      if(i<2){x.beginPath();x.moveTo(ox+95,y+48);x.lineTo(ox+95,y+82);x.stroke();}
    }
  }
  x.restore();
}

function makeRichCardPng(card){
  const c=document.createElement('canvas'); c.width=1080; c.height=540;
  const x=c.getContext('2d');
  const accent=getComputedStyle(document.documentElement).getPropertyValue('--a').trim()||'244,140,180';
  x.fillStyle='#10120f'; x.fillRect(0,0,c.width,c.height);
  const grd=x.createRadialGradient(840,240,20,840,240,360);
  grd.addColorStop(0,`rgba(${accent},.24)`); grd.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=grd; x.fillRect(0,0,c.width,c.height);
  x.strokeStyle=`rgba(${accent},.45)`; x.lineWidth=3; x.strokeRect(16,16,c.width-32,c.height-32);
  x.fillStyle=`rgb(${accent})`; x.font='800 34px system-ui,sans-serif'; x.fillText(card.title,44,74);
  x.fillStyle='#eef1ea'; x.font='500 24px system-ui,sans-serif';
  const words=String(card.say||'').split(' '); let line='', y=126;
  for(const w of words){
    const test=line?line+' '+w:w;
    if(x.measureText(test).width>650){x.fillText(line,44,y);y+=34;line=w;}else line=test;
  }
  if(line){x.fillText(line,44,y);y+=42;}
  x.font='700 26px system-ui,sans-serif';
  for(const f of (card.formulas||[]).slice(0,3)){
    x.fillStyle=`rgba(${accent},.16)`; x.fillRect(44,y-26,640,42);
    x.fillStyle='#fff'; x.fillText(f,58,y+4); y+=54;
  }
  if(card.example){x.fillStyle='#b8c4a8';x.font='600 22px system-ui,sans-serif';x.fillText('Пример: '+card.example.slice(0,68),44,c.height-96);}
  if(card.trap){
    x.fillStyle='rgba(229,57,53,.24)'; x.fillRect(44,c.height-72,c.width-88,46);
    x.fillStyle='#ffd2d7'; x.font='600 21px system-ui,sans-serif'; x.fillText('⚠ Ловушка: '+card.trap.slice(0,78),58,c.height-42);
  }
  drawVisual(x,card.kind||'steps',accent,c.width,c.height);
  return c.toDataURL('image/png');
}

function bigCard(c){
  const f=(c.formulas||[]).filter(Boolean).flatMap(x=>x.split(' | '));
  return `<div class="bc"><h3>${c.title.replace(/^№\d+\.\s*/,'')}</h3>${c.say?`<p>${c.say}</p>`:''}${f.map(x=>`<div class="fm">${x}</div>`).join('')}${c.example?`<div class="ex"><b>Пример</b>${c.example}</div>`:''}${c.trap?`<div class="tr"><b>⚠ Не попадись</b>${c.trap}</div>`:''}</div>`;
}
function theoryImgs(t){
  const own=RICH[t.h],all=NUM_THEORY[t.s]?.[t.num]||[];
  const list=own?[...own,...all.filter(c=>!own.some(r=>r.title===c.title))]:all.length?all:[{title:t.h,say:t.t,formulas:t.f||[],example:t.q[0][0]+' Ответ: '+t.q[0][1]}];
  return list.map(bigCard).join('');
}
let cineRaf=null;
function stopCine(){if(cineRaf){cancelAnimationFrame(cineRaf);cineRaf=null;}}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const sub=(t,a,b)=>ease(clamp((t-a)/(b-a)));

function getAccent(){
  const raw=getComputedStyle(document.documentElement).getPropertyValue('--a').trim()||'155,215,90';
  return raw;
}


  function drawInscribed(u){
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);
    const bg=ctx.createRadialGradient(460,300,60,460,300,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    const cx=430, cy=315, R=185;
    const toRad=d=>(d-90)*Math.PI/180;
    const A=-35, B=85; // дуга AB = 120°
    const pArc = sub(u, 0, 2.0);
    const pCen = sub(u, 2.0, 5.2);
    const pIns = sub(u, 5.2, 8.8);
    const pEnd = sub(u, 8.8, 11.0);

    if(u<2.0) cap.textContent='Шаг 1. Берём окружность и дугу AB = 120°.';
    else if(u<5.2) cap.textContent='Шаг 2. Центральный угол опирается на центр O — он равен всей дуге: 120°.';
    else if(u<8.8) cap.textContent='Шаг 3. Вписанный угол опирается на окружность — он в 2 раза меньше: 60°.';
    else cap.textContent='Правило: вписанный угол всегда равен половине центрального на той же дуге (α = 2α / 2).';

    // Окружность
    ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.stroke();

    // Дуга AB
    const arcEnd = A + (B-A)*pArc;
    ctx.strokeStyle=`rgb(${ac})`; ctx.lineWidth=9;
    ctx.beginPath(); ctx.arc(cx,cy,R,toRad(A),toRad(arcEnd)); ctx.stroke();

    const ax=cx+R*Math.cos(toRad(A)), ay=cy+R*Math.sin(toRad(A));
    const bx=cx+R*Math.cos(toRad(B)), by=cy+R*Math.sin(toRad(B));

    // Центральный угол
    if(pCen>0){
      ctx.strokeStyle='#38bdf8'; ctx.lineWidth=4;
      ctx.beginPath();
      ctx.moveTo(cx,cy);
      ctx.lineTo(cx+(ax-cx)*clamp(pCen*2), cy+(ay-cy)*clamp(pCen*2));
      if(pCen>0.5){
        const k=(pCen-0.5)*2;
        ctx.moveTo(cx,cy);
        ctx.lineTo(cx+(bx-cx)*k, cy+(by-cy)*k);
      }
      ctx.stroke();
      ctx.fillStyle='#38bdf8'; ctx.beginPath(); ctx.arc(cx,cy,7,0,Math.PI*2); ctx.fill();
      ctx.font='800 24px system-ui'; ctx.fillText('O (2α = 120°)', cx-72, cy+42);
    }

    // Вписанный угол (точка C едет по верхней дуге)
    if(pIns>0){
      const degC = 180 + 35*Math.sin(pIns*Math.PI*0.5);
      const sx = cx+R*Math.cos(toRad(180)), sy = cy+R*Math.sin(toRad(180));
      const tx = cx+R*Math.cos(toRad(degC)), ty = cy+R*Math.sin(toRad(degC));
      ctx.strokeStyle='#f59e0b'; ctx.lineWidth=4;
      ctx.beginPath(); ctx.moveTo(tx,ty); ctx.lineTo(ax,ay); ctx.moveTo(tx,ty); ctx.lineTo(bx,by); ctx.stroke();
      ctx.fillStyle='#f59e0b'; ctx.beginPath(); ctx.arc(tx,ty,8,0,Math.PI*2); ctx.fill();
      ctx.font='800 24px system-ui'; ctx.fillText('C (α = 60°)', tx-65, ty-18);
    }

    // Плашка справа
    if(pEnd>0){
      ctx.save(); ctx.globalAlpha=pEnd;
      ctx.fillStyle='rgba(10,14,12,.9)'; ctx.strokeStyle=`rgb(${ac})`; ctx.lineWidth=3;
      ctx.beginPath(); ctx.roundRect(655,150,265,200,20); ctx.fill(); ctx.stroke();
      ctx.fillStyle='#38bdf8'; ctx.font='800 26px system-ui'; ctx.fillText('Центр: 120°', 682, 212);
      ctx.fillStyle='#f59e0b'; ctx.fillText('Вписан: 60°', 682, 264);
      ctx.fillStyle='#fff'; ctx.font='700 22px system-ui'; ctx.fillText('α = 120° / 2', 682, 318);
      ctx.restore();
    }
  }

  function drawCone(u){
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);
    const bg=ctx.createRadialGradient(480,300,60,480,300,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    const cx=420, topY=130, botY=450, rx=165, ry=38;
    const pBase = sub(u, 0, 2.0);
    const pTri  = sub(u, 2.0, 5.2);
    const pBody = sub(u, 5.2, 8.6);
    const pVol  = sub(u, 8.6, 11.2);

    if(u<2.0) cap.textContent='Шаг 1. Основание конуса — круг радиуса r = 3.';
    else if(u<5.2) cap.textContent='Шаг 2. Внутри конуса прямоугольный треугольник: h = 4, r = 3 → образующая l = 5.';
    else if(u<8.6) cap.textContent='Шаг 3. Вращаем образующую вокруг оси h — получаем боковую поверхность.';
    else cap.textContent='Объём конуса — это 1/3 цилиндра: V = (1/3)·π·r²·h.';

    // Эллипс основания
    ctx.strokeStyle=`rgba(${ac},.85)`; ctx.lineWidth=3.5;
    ctx.beginPath(); ctx.ellipse(cx,botY,rx*pBase,ry*pBase,0,0,Math.PI*2); ctx.stroke();

    // Заливка конуса
    if(pBody>0){
      ctx.save(); ctx.globalAlpha=pBody*0.24;
      ctx.fillStyle=`rgb(${ac})`;
      ctx.beginPath(); ctx.moveTo(cx,topY); ctx.lineTo(cx-rx,botY);
      ctx.ellipse(cx,botY,rx,ry,0,Math.PI,0,true); ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    // Образующие
    if(pBody>0){
      ctx.strokeStyle='#fff'; ctx.lineWidth=3.5;
      ctx.beginPath(); ctx.moveTo(cx,topY); ctx.lineTo(cx-rx,botY); ctx.moveTo(cx,topY); ctx.lineTo(cx+rx,botY); ctx.stroke();
    }

    // Внутренний треугольник r, h, l
    if(pTri>0){
      ctx.strokeStyle='#38bdf8'; ctx.lineWidth=4;
      ctx.beginPath(); ctx.moveTo(cx,topY); ctx.lineTo(cx,botY); ctx.lineTo(cx+rx,botY); ctx.stroke();
      ctx.strokeStyle='#f59e0b';
      ctx.beginPath(); ctx.moveTo(cx,topY); ctx.lineTo(cx+rx,botY); ctx.stroke();
      ctx.font='800 24px system-ui';
      ctx.fillStyle='#38bdf8'; ctx.fillText('h = 4', cx-86, (topY+botY)/2);
      ctx.fillStyle='#38bdf8'; ctx.fillText('r = 3', cx+rx/2-28, botY+34);
      ctx.fillStyle='#f59e0b'; ctx.fillText('l = 5', cx+rx/2+26, (topY+botY)/2-14);
    }

    // Формула объёма
    if(pVol>0){
      ctx.save(); ctx.globalAlpha=pVol;
      ctx.fillStyle='rgba(10,14,12,.9)'; ctx.strokeStyle=`rgb(${ac})`; ctx.lineWidth=3;
      ctx.beginPath(); ctx.roundRect(650,170,265,180,20); ctx.fill(); ctx.stroke();
      ctx.fillStyle='#fff'; ctx.font='800 28px system-ui'; ctx.fillText('V = 1/3 · πr²h', 676, 232);
      ctx.fillStyle=`rgb(${ac})`; ctx.font='800 24px system-ui'; ctx.fillText('V/π = 12', 676, 290);
      ctx.restore();
    }
  }

  function drawSecantToTangent(u){
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);
    const bg=ctx.createRadialGradient(480,300,60,480,300,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    const ox=170, oy=470, sx=130, sy=36;
    const f=x=>0.5*x*x + 1.5;
    const df=x=>x;
    const px=x=>ox+x*sx, py=y=>oy-y*sy;

    // Оси
    ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(80,oy); ctx.lineTo(900,oy); ctx.moveTo(ox,540); ctx.lineTo(ox,70); ctx.stroke();

    // Парабола
    ctx.strokeStyle=`rgb(${ac})`; ctx.lineWidth=4.5;
    ctx.beginPath();
    for(let x=-0.4;x<=5.0;x+=0.05){
      const X=px(x), Y=py(f(x));
      if(x===-0.4) ctx.moveTo(X,Y); else ctx.lineTo(X,Y);
    }
    ctx.stroke();

    const x0=2.0, y0=f(x0);
    const pApp = sub(u, 0.5, 8.5);
    const h = 2.6*(1-pApp) + 0.01;
    const x1=x0+h, y1=f(x1);
    const k = (y1-y0)/(x1-x0);

    if(u<1.2) cap.textContent='Шаг 1. Берём точку x₀ = 2 и вторую точку на кривой.';
    else if(u<8.5) cap.textContent='Шаг 2. Двигаем вторую точку к x₀ — секущая превращается в касательную.';
    else cap.textContent='Предел наклона секущей = производная f′(x₀) = tg α.';

    // Секущая / касательная
    ctx.strokeStyle = h<0.25 ? '#3ddc84' : '#f59e0b';
    ctx.lineWidth=3.5;
    const lx0=0.4, lx1=4.4;
    ctx.beginPath(); ctx.moveTo(px(lx0),py(y0+k*(lx0-x0))); ctx.lineTo(px(lx1),py(y0+k*(lx1-x0))); ctx.stroke();

    // Точки
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(px(x0),py(y0),9,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#f59e0b'; ctx.beginPath(); ctx.arc(px(x1),py(y1),8,0,Math.PI*2); ctx.fill();

    // HUD
    ctx.fillStyle='rgba(10,14,12,.9)'; ctx.strokeStyle='rgba(255,255,255,.2)'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.roundRect(620,76,280,112,16); ctx.fill(); ctx.stroke();
    ctx.fillStyle='#ccc'; ctx.font='700 20px system-ui'; ctx.fillText(`Δx = ${h.toFixed(2)}`, 645, 116);
    ctx.fillStyle='#3ddc84'; ctx.font='800 26px system-ui'; ctx.fillText(`k = ${k.toFixed(2)}`, 645, 162);
  }


  function drawVectors(u){
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);
    const bg=ctx.createRadialGradient(480,300,60,480,300,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    const ox=200, oy=470, S=85;
    const ax=1, ay=2, bx=4, by=6; // AB = (3; 4), длина = 5
    const pA = sub(u, 0, 2.0);
    const pB = sub(u, 2.0, 4.0);
    const pVec = sub(u, 4.0, 7.2);
    const pLen = sub(u, 7.2, 10.5);

    if(u<2.0) cap.textContent='Шаг 1. Отмечаем начало вектора A(1; 2).';
    else if(u<4.0) cap.textContent='Шаг 2. Отмечаем конец вектора B(4; 6).';
    else if(u<7.2) cap.textContent='Шаг 3. Координаты AB = (4−1; 6−2) = (3; 4).';
    else cap.textContent='Длина вектора по Пифагору: |AB| = √(3² + 4²) = 5.';

    ctx.strokeStyle='rgba(255,255,255,.07)'; ctx.lineWidth=1;
    for(let g=0;g<=8;g++){
      ctx.beginPath(); ctx.moveTo(ox+g*S,60); ctx.lineTo(ox+g*S,530); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(120,oy-g*S); ctx.lineTo(880,oy-g*S); ctx.stroke();
    }
    ctx.strokeStyle='rgba(255,255,255,.45)'; ctx.lineWidth=2.5;
    ctx.beginPath(); ctx.moveTo(120,oy); ctx.lineTo(880,oy); ctx.moveTo(ox,530); ctx.lineTo(ox,60); ctx.stroke();

    const pAx=ox+ax*S, pAy=oy-ay*S, pBx=ox+bx*S, pBy=oy-by*S;
    if(pA>0){ctx.fillStyle='#38bdf8';ctx.beginPath();ctx.arc(pAx,pAy,9*pA,0,Math.PI*2);ctx.fill();ctx.font='700 22px system-ui';ctx.fillText('A(1;2)',pAx-78,pAy+26);}
    if(pB>0){ctx.fillStyle='#f59e0b';ctx.beginPath();ctx.arc(pBx,pBy,9*pB,0,Math.PI*2);ctx.fill();ctx.fillText('B(4;6)',pBx+16,pBy-10);}
    if(pVec>0){
      const tx=pAx+(pBx-pAx)*pVec, ty=pAy+(pBy-pAy)*pVec;
      ctx.strokeStyle=`rgb(${ac})`; ctx.lineWidth=5;
      ctx.beginPath(); ctx.moveTo(pAx,pAy); ctx.lineTo(tx,ty); ctx.stroke();
      // Проекции Δx и Δy
      ctx.setLineDash([7,6]); ctx.strokeStyle='#38bdf8'; ctx.lineWidth=3;
      ctx.beginPath(); ctx.moveTo(pAx,pAy); ctx.lineTo(pAx+(pBx-pAx)*pVec,pAy); ctx.stroke();
      ctx.strokeStyle='#f59e0b';
      ctx.beginPath(); ctx.moveTo(pBx,pAy); ctx.lineTo(pBx,pAy+(pBy-pAy)*pVec); ctx.stroke();
      ctx.setLineDash([]);
    }
    if(pLen>0){
      ctx.save(); ctx.globalAlpha=pLen;
      ctx.fillStyle='rgba(10,14,12,.92)'; ctx.strokeStyle=`rgb(${ac})`; ctx.lineWidth=3;
      ctx.beginPath(); ctx.roundRect(610,270,300,175,20); ctx.fill(); ctx.stroke();
      ctx.fillStyle='#fff'; ctx.font='800 26px system-ui'; ctx.fillText('AB = (3; 4)', 640, 326);
      ctx.fillStyle=`rgb(${ac})`; ctx.fillText('|AB| = √(9+16) = 5', 640, 384);
      ctx.restore();
    }
  }

  function drawProb(u){
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);
    const bg=ctx.createRadialGradient(480,300,60,480,300,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    const total=25, fav=9;
    const pShow=sub(u,0,3.0), pPick=sub(u,3.0,6.8), pCalc=sub(u,6.8,10.0);
    if(u<3.0) cap.textContent='Шаг 1. Всего 25 исходов (билетов в сетке 5×5).';
    else if(u<6.8) cap.textContent='Шаг 2. Подсвечиваем 9 благоприятных исходов (m = 9).';
    else cap.textContent='Классическая вероятность: P = m / n = 9 / 25 = 0,36.';

    const cell=68, startX=130, startY=125;
    for(let i=0;i<total;i++){
      const r=Math.floor(i/5), c=i%5;
      const x=startX+c*(cell+10), y=startY+r*(cell+10);
      const isFav = i<fav && pPick>0;
      ctx.save(); ctx.globalAlpha=clamp(pShow*1.4);
      ctx.fillStyle = isFav ? `rgba(${ac},${0.25+0.65*pPick})` : 'rgba(255,255,255,.08)';
      ctx.strokeStyle = isFav ? `rgb(${ac})` : 'rgba(255,255,255,.22)';
      ctx.lineWidth=2.5;
      ctx.beginPath(); ctx.roundRect(x,y,cell,cell,12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = isFav ? '#000' : '#fff';
      ctx.font='800 22px system-ui'; ctx.fillText(String(i+1), x+22, y+42);
      ctx.restore();
    }
    if(pCalc>0){
      ctx.save(); ctx.globalAlpha=pCalc;
      ctx.fillStyle='rgba(10,14,12,.92)'; ctx.strokeStyle=`rgb(${ac})`; ctx.lineWidth=3;
      ctx.beginPath(); ctx.roundRect(590,180,320,240,20); ctx.fill(); ctx.stroke();
      ctx.fillStyle='#fff'; ctx.font='800 30px system-ui'; ctx.fillText('P = m / n', 625, 244);
      ctx.fillStyle=`rgb(${ac})`; ctx.fillText('P = 9 / 25', 625, 304);
      ctx.fillStyle='#3ddc84'; ctx.font='800 38px system-ui'; ctx.fillText('= 0,36', 625, 372);
      ctx.restore();
    }
  }

  function drawComplexProb(u){
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);
    const bg=ctx.createRadialGradient(480,300,60,480,300,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    const p1=sub(u,0,3.2), p2=sub(u,3.2,6.6), p3=sub(u,6.6,10.0);
    if(u<3.2) cap.textContent='Шаг 1. Попадание 1-го выстрела: 0,6 → промах: 1 − 0,6 = 0,4.';
    else if(u<6.6) cap.textContent='Шаг 2. Союз «И» (оба мимо) — вероятности умножаем: 0,4 · 0,4 = 0,16.';
    else cap.textContent='Хотя бы одно попадание: 1 − P(оба мимо) = 1 − 0,16 = 0,84.';

    const bar=(x,y,w,h,val,col,lbl)=>{
      ctx.fillStyle='rgba(255,255,255,.1)'; ctx.fillRect(x,y,w,h);
      ctx.fillStyle=col; ctx.fillRect(x,y,w*val,h);
      ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.strokeRect(x,y,w,h);
      ctx.fillStyle='#fff'; ctx.font='800 24px system-ui'; ctx.fillText(lbl,x,y-12);
    };
    bar(110,160,520,56,0.6*p1,'#38bdf8','Выстрел 1: попадание 0,6');
    bar(110,270,520,56,0.4*p2,'#f59e0b','Мимо 1 · Мимо 2: 0,4 · 0,4 = 0,16');
    bar(110,380,520,56,0.84*p3,`rgb(${ac})`,'Хотя бы 1 попадание: 1 − 0,16 = 0,84');
  }

  function drawEquation(u){
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);
    const bg=ctx.createRadialGradient(480,300,60,480,300,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    const steps=[
      ['2^(x − 3) = 16','Исходное показательное уравнение'],
      ['2^(x − 3) = 2⁴','Приводим 16 к основанию 2'],
      ['x − 3 = 4','Приравниваем показатели (2 > 0, 2 ≠ 1)'],
      ['x = 7','Ответ: 7 (проверка: 2⁴ = 16 ✓)']
    ];
    const active=Math.min(3,Math.floor(u/2.5));
    cap.textContent=steps[active][1];

    steps.forEach(([eq,hint],i)=>{
      const k=sub(u,i*2.1,i*2.1+1.2);
      if(k<=0) return;
      const y=120+i*112;
      ctx.save(); ctx.globalAlpha=k;
      ctx.fillStyle = i===active ? `rgba(${ac},.22)` : 'rgba(255,255,255,.06)';
      ctx.strokeStyle = i===3 ? '#3ddc84' : (i===active ? `rgb(${ac})` : 'rgba(255,255,255,.18)');
      ctx.lineWidth=3;
      ctx.beginPath(); ctx.roundRect(120,y,720,84,18); ctx.fill(); ctx.stroke();
      ctx.fillStyle='#fff'; ctx.font='800 34px system-ui'; ctx.fillText(eq,160,y+54);
      ctx.restore();
    });
  }

  function drawPowers(u){
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);
    const bg=ctx.createRadialGradient(480,300,60,480,300,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    const p1=sub(u,0,3.3), p2=sub(u,3.3,6.6), p3=sub(u,6.6,10.0);
    if(u<3.3) cap.textContent='Шаг 1. Умножение степеней: показатели складываем (7 + 3 = 10).';
    else if(u<6.6) cap.textContent='Шаг 2. Деление степеней: показатели вычитаем (10 − 8 = 2).';
    else cap.textContent='Итог: 2² = 4.';

    const drawBlocks=(y,n,col,label)=>{
      ctx.fillStyle='#fff'; ctx.font='800 24px system-ui'; ctx.fillText(label,110,y-14);
      for(let i=0;i<n;i++){
        const k=clamp((p1*10-i)*0.5);
        ctx.fillStyle=col; ctx.globalAlpha=0.25+0.75*k;
        ctx.beginPath(); ctx.roundRect(110+i*62,y,50,50,10); ctx.fill();
      }
      ctx.globalAlpha=1;
    };
    drawBlocks(150,7,'#38bdf8','2⁷ (7 множителей)');
    if(p1>0.5) drawBlocks(265,3,'#f59e0b','· 2³ (+3 множителя = 2¹⁰)');
    if(p2>0.5) drawBlocks(380,2,'#3ddc84','/ 2⁸ (−8 множителей = 2² = 4)');
  }

  function drawFormula(u){
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);
    const bg=ctx.createRadialGradient(480,300,60,480,300,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    const p=sub(u,0,8.5);
    const t=p*4;
    const v0=2, a=3;
    const v=v0+a*t, s=v0*t+0.5*a*t*t;
    cap.textContent=`S = v₀t + at²/2: при t = ${t.toFixed(1)} с путь S = ${s.toFixed(1)} м, скорость v = ${v.toFixed(1)} м/с.`;

    // Дорога
    ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=4;
    ctx.beginPath(); ctx.moveTo(90,340); ctx.lineTo(870,340); ctx.stroke();

    const carX = 110 + 700*(s/48);
    ctx.fillStyle=`rgb(${ac})`;
    ctx.beginPath(); ctx.roundRect(carX-35,292,70,44,12); ctx.fill();
    ctx.fillStyle='#000'; ctx.font='800 20px system-ui'; ctx.fillText('v='+v.toFixed(0),carX-24,321);

    // График S(t) внизу
    ctx.strokeStyle='#38bdf8'; ctx.lineWidth=4;
    ctx.beginPath();
    for(let i=0;i<=40;i++){
      const tt=(i/40)*4*p;
      const ss=v0*tt+0.5*a*tt*tt;
      const gx=140+tt*140, gy=540-ss*2.2;
      if(i===0) ctx.moveTo(gx,gy); else ctx.lineTo(gx,gy);
    }
    ctx.stroke();
  }

  function drawWordProblem(u){
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);
    const bg=ctx.createRadialGradient(480,300,60,480,300,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    const p=sub(u,0,8.5);
    const dist=120;
    const x1=120 + (dist*0.6)*p*4.5;
    const x2=840 - (dist*0.4)*p*4.5;
    cap.textContent='Встречное движение: скорости складываются (v₁ + v₂), время встречи t = S / (v₁ + v₂).';

    ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=4;
    ctx.beginPath(); ctx.moveTo(110,270); ctx.lineTo(850,270); ctx.stroke();

    ctx.fillStyle='#38bdf8'; ctx.beginPath(); ctx.arc(Math.min(x1,480),270,22,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#f59e0b'; ctx.beginPath(); ctx.arc(Math.max(x2,480),270,22,0,Math.PI*2); ctx.fill();

    const k=sub(u,4.0,9.5);
    if(k>0){
      ctx.save(); ctx.globalAlpha=k;
      ctx.fillStyle='rgba(10,14,12,.92)'; ctx.strokeStyle=`rgb(${ac})`; ctx.lineWidth=3;
      ctx.beginPath(); ctx.roundRect(180,360,600,150,20); ctx.fill(); ctx.stroke();
      ctx.fillStyle='#fff'; ctx.font='800 28px system-ui'; ctx.fillText('S = v · t   |   A = p · t', 220, 422);
      ctx.fillStyle=`rgb(${ac})`; ctx.fillText('По течению: v + u   |   Против: v − u', 220, 476);
      ctx.restore();
    }
  }

  function drawGraphs(u){
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);
    const bg=ctx.createRadialGradient(480,300,60,480,300,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    const ox=240, oy=440, S=75;
    const p=sub(u,0,8.0);
    cap.textContent='Парабола y = ax² + bx + c: по 3 узлам сетки находим коэффициенты и вершину.';

    ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=2.5;
    ctx.beginPath(); ctx.moveTo(90,oy); ctx.lineTo(870,oy); ctx.moveTo(ox+3*S,540); ctx.lineTo(ox+3*S,70); ctx.stroke();

    ctx.strokeStyle=`rgb(${ac})`; ctx.lineWidth=5;
    ctx.beginPath();
    for(let i=0;i<=100;i++){
      const t=(i/100)*p;
      const x=-2.2+4.4*t;
      const y=0.6*(x-0.5)*(x-0.5)-2.0;
      const px=ox+(x+3)*S, py=oy-y*S;
      if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
    }
    ctx.stroke();

    const pts=[[-1,0.35],[0.5,-2.0],[2,0.35]];
    pts.forEach(([x,y],idx)=>{
      if(p>(idx+1)*0.22){
        const px=ox+(x+3)*S, py=oy-y*S;
        ctx.fillStyle='#3ddc84'; ctx.beginPath(); ctx.arc(px,py,9,0,Math.PI*2); ctx.fill();
      }
    });
  }

function mountCinema(container, type){
  stopCine();
  const META={
    pythagoras:['Теорема Пифагора: разложение квадратов',11.0],
    vectors:['Векторы: координаты и длина',11.0],
    cone:['Конус: сечение r, h, l и объём',11.2],
    prob:['Классическая вероятность: m / n',10.5],
    complex_prob:['Сложная вероятность: «И», «ИЛИ», 1 − P',10.5],
    equation:['Уравнения: приводим к общему основанию',10.5],
    powers:['Степени и корни: свойства показателей',10.5],
    tangent:['Геометрический смысл: секущая → касательная',10.5],
    formula:['Работа с формулами: динамика движения',10.5],
    word:['Текстовые задачи: движение и работа',10.5],
    graphs:['Графики функций: узлы сетки и вершина',10.5],
    derivative:['Производная: поиск минимума на [0; 2]',12.0],
    inscribed:['Вписанный и центральный углы: 2α и α',11.0]
  };
  const [title, dur] = META[type] || META.pythagoras;

  container.insertAdjacentHTML('afterbegin',`
    <div class="cine-wrap" id="cineBox">
      <div class="cine-head">
        <span class="cine-badge">Видео-схема</span>
        <span class="cine-title">${title}</span>
      </div>
      <canvas class="cine-canvas" id="cineCv" width="960" height="600"></canvas>
      <div class="cine-ctrl">
        <button id="cinePlay" class="p">❚❚</button>
        <div class="cine-bar" id="cineBar"><div class="cine-fill" id="cineFill"></div></div>
        <button id="cineRe">↻</button>
      </div>
      <div class="cine-cap" id="cineCap"></div>
    </div>
  `);

  const cv=document.getElementById('cineCv');
  const ctx=cv.getContext('2d');
  const fill=document.getElementById('cineFill');
  const cap=document.getElementById('cineCap');
  const playBtn=document.getElementById('cinePlay');
  const bar=document.getElementById('cineBar');

  let playing=true, t=0, last=performance.now();

  playBtn.onclick=()=>{playing=!playing;playBtn.textContent=playing?'❚❚':'▶';last=performance.now();};
  document.getElementById('cineRe').onclick=()=>{t=0;playing=true;playBtn.textContent='❚❚';last=performance.now();};
  bar.onclick=e=>{
    const r=bar.getBoundingClientRect();
    t=clamp((e.clientX-r.left)/r.width)*dur;
  };

  function drawPythagoras(u){
    // u: 0..11 сек
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);

    // Мягкий киношный фон
    const bg=ctx.createRadialGradient(480,300,60,480,300,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    // Сетка на фоне
    ctx.strokeStyle='rgba(255,255,255,.04)'; ctx.lineWidth=1;
    for(let x=0;x<W;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(let y=0;y<H;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}

    // Координаты прямоугольного треугольника 3-4-5
    const S=44; // размер 1 клетки (единицы)
    const Ax=330, Ay=410; // прямой угол
    const Bx=Ax, By=Ay-3*S;       // верхний катет a = 3
    const Cx=Ax+4*S, Cy=Ay;       // нижний катет b = 4

    // Этапы
    const pTri = sub(u, 0.0, 1.8);      // рисуем треугольник
    const pSqA = sub(u, 1.8, 3.4);      // вырастает квадрат a² (9)
    const pSqB = sub(u, 3.2, 4.8);      // вырастает квадрат b² (16)
    const pSqC = sub(u, 4.6, 6.2);      // появляется контур c² (25)
    const pFly = sub(u, 6.2, 9.2);      // перелетают 9+16 плиток в c²
    const pEnd = sub(u, 9.2, 10.6);     // финал-свечение формулы

    // Подпись этапа
    if(u<1.8) cap.textContent='Шаг 1. Берём прямоугольный треугольник с катетами a = 3 и b = 4.';
    else if(u<4.8) cap.textContent='Шаг 2. На катетах строим квадраты: a² = 9 клеток и b² = 16 клеток.';
    else if(u<6.2) cap.textContent='Шаг 3. На гипотенузе c = 5 появляется квадрат c² = 25 клеток.';
    else if(u<9.2) cap.textContent='Шаг 4. Перекладываем все 9 + 16 плиток в квадрат на гипотенузе…';
    else cap.textContent='Готово! 9 + 16 = 25  ⇒  a² + b² = c². Ни одной лишней клетки.';

    // Треугольник (контур и мягкая заливка)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(Ax,Ay);
    if(pTri<0.33){
      const k=pTri/0.33; ctx.lineTo(Ax, Ay-(Ay-By)*k);
    }else if(pTri<0.66){
      const k=(pTri-0.33)/0.33; ctx.lineTo(Bx,By); ctx.lineTo(Bx+(Cx-Bx)*k, By+(Cy-By)*k);
    }else{
      const k=(pTri-0.66)/0.34; ctx.lineTo(Bx,By); ctx.lineTo(Cx,Cy); ctx.lineTo(Cx-(Cx-Ax)*k, Cy);
    }
    ctx.strokeStyle='#fff'; ctx.lineWidth=4; ctx.lineJoin='round'; ctx.stroke();
    if(pTri>0.9){
      ctx.fillStyle='rgba(255,255,255,.06)'; ctx.fill();
      // Прямой угол
      ctx.strokeStyle=`rgb(${ac})`; ctx.lineWidth=3;
      ctx.strokeRect(Ax, Ay-20, 20, 20);
      // Подписи сторон
      ctx.fillStyle='#5cc8ff'; ctx.font='800 26px system-ui'; ctx.fillText('a = 3', Ax-86, (Ay+By)/2+8);
      ctx.fillStyle='#ffb84d'; ctx.font='800 26px system-ui'; ctx.fillText('b = 4', (Ax+Cx)/2-30, Ay+34);
      ctx.fillStyle=`rgb(${ac})`; ctx.fillText('c = 5', (Bx+Cx)/2+16, (By+Cy)/2-14);
    }
    ctx.restore();

    // Помощник для рисования плитки
    const tile=(x,y,size,rot,color,alpha=1)=>{
      ctx.save();
      ctx.globalAlpha=alpha;
      ctx.translate(x+size/2, y+size/2);
      ctx.rotate(rot);
      ctx.fillStyle=color;
      ctx.strokeStyle='rgba(0,0,0,.45)';
      ctx.lineWidth=2;
      ctx.beginPath();
      ctx.roundRect(-size/2+2, -size/2+2, size-4, size-4, 6);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    };

    // Целевая сетка 5×5 на гипотенузе c (повернута вдоль BC)
    const dx=Cx-Bx, dy=Cy-By, len=Math.hypot(dx,dy);
    const angle=Math.atan2(dy,dx);
    // Нормаль наружу (вверх-вправо от BC)
    const nx = dy/len, ny = -dx/len;

    const targetPos=(idx)=>{
      const col=idx%5, row=Math.floor(idx/5);
      // Локальные координаты внутри квадрата 5×5
      const lx=col*S, ly=row*S;
      // Поворот в мировые координаты
      const wx = Bx + (dx/len)*lx + nx*(ly+S);
      const wy = By + (dy/len)*lx + ny*(ly+S);
      return {x:wx, y:wy, rot:angle};
    };

    // Рисуем контур квадрата c²
    if(pSqC>0){
      ctx.save();
      ctx.globalAlpha=pSqC;
      ctx.translate(Bx, By);
      ctx.rotate(angle);
      ctx.strokeStyle=`rgba(${ac},.9)`;
      ctx.lineWidth=3.5;
      ctx.fillStyle=`rgba(${ac},.08)`;
      ctx.fillRect(0, -5*S, 5*S, 5*S);
      ctx.strokeRect(0, -5*S, 5*S, 5*S);
      ctx.restore();
    }

    // 9 плиток из a² (слева от вертикального катета)
    if(pSqA>0){
      for(let i=0;i<9;i++){
        const col=i%3, row=Math.floor(i/3);
        const sx = Ax - (3-col)*S, sy = By + row*S;
        const tp = targetPos(i);
        const delay=i*0.04;
        const fk=ease(clamp((pFly-delay)/(1-delay*0.7)));
        const x = sx + (tp.x - sx)*fk;
        const y = sy + (tp.y - sy)*fk;
        const rot = tp.rot*fk;
        tile(x, y, S*pSqA, rot, '#38bdf8', 0.92);
      }
      if(pFly<0.15){
        ctx.fillStyle='#5cc8ff'; ctx.font='800 28px system-ui';
        ctx.fillText('a² = 9', Ax-3*S+16, By-14);
      }
    }

    // 16 плиток из b² (снизу от горизонтального катета)
    if(pSqB>0){
      for(let i=0;i<16;i++){
        const col=i%4, row=Math.floor(i/4);
        const sx = Ax + col*S, sy = Ay + row*S;
        const tp = targetPos(9+i);
        const delay=0.12+i*0.03;
        const fk=ease(clamp((pFly-delay)/(1-delay*0.6)));
        const x = sx + (tp.x - sx)*fk;
        const y = sy + (tp.y - sy)*fk;
        const rot = tp.rot*fk;
        tile(x, y, S*pSqB, rot, '#f59e0b', 0.92);
      }
      if(pFly<0.15){
        ctx.fillStyle='#ffb84d'; ctx.font='800 28px system-ui';
        ctx.fillText('b² = 16', Ax+18, Ay+4*S+32);
      }
    }

    // Финальная формула-плашка с эффектом свечения
    if(pEnd>0){
      ctx.save();
      ctx.globalAlpha=pEnd;
      ctx.fillStyle='rgba(10,14,12,.88)';
      ctx.strokeStyle=`rgb(${ac})`;
      ctx.lineWidth=3;
      ctx.beginPath(); ctx.roundRect(560, 440, 355, 110, 20); ctx.fill(); ctx.stroke();
      ctx.fillStyle='#fff'; ctx.font='800 34px system-ui';
      ctx.fillText('3² + 4² = 5²', 640, 492);
      ctx.fillStyle=`rgb(${ac})`; ctx.font='800 24px system-ui';
      ctx.fillText('9 + 16 = 25  ✓', 655, 528);
      ctx.restore();
    }
  }

  function drawDerivative(u){
    // u: 0..12 сек — график y = x³ − 3x + 5 на [-0.5; 2.4]
    const W=960, H=600, ac=getAccent();
    ctx.clearRect(0,0,W,H);

    const bg=ctx.createRadialGradient(540,260,50,540,260,560);
    bg.addColorStop(0,`rgba(${ac},.14)`); bg.addColorStop(1,'#090b0a');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    const ox=220, oy=470, sx=250, sy=52;
    const f=x=>x*x*x - 3*x + 5;
    const df=x=>3*x*x - 3;
    const px=x=>ox + x*sx;
    const py=y=>oy - y*sy;

    // Сетка
    ctx.strokeStyle='rgba(255,255,255,.06)'; ctx.lineWidth=1;
    for(let gx=-0.5;gx<=2.5;gx+=0.5){ctx.beginPath();ctx.moveTo(px(gx),60);ctx.lineTo(px(gx),530);ctx.stroke();}
    for(let gy=0;gy<=8;gy+=1){ctx.beginPath();ctx.moveTo(90,py(gy));ctx.lineTo(890,py(gy));ctx.stroke();}

    // Оси
    ctx.strokeStyle='rgba(255,255,255,.45)'; ctx.lineWidth=2.5;
    ctx.beginPath(); ctx.moveTo(90,oy); ctx.lineTo(890,oy); ctx.moveTo(ox,530); ctx.lineTo(ox,60); ctx.stroke();
    ctx.fillStyle='#aaa'; ctx.font='700 20px system-ui';
    ctx.fillText('x', 896, oy+6); ctx.fillText('y', ox-24, 68);
    [0,1,2].forEach(n=>{ctx.fillText(n, px(n)-6, oy+28);});
    [3,5,7].forEach(n=>{ctx.fillText(n, ox-26, py(n)+6);});

    // Подсветка отрезка [0; 2]
    const pSeg = sub(u, 0, 1.5);
    ctx.fillStyle=`rgba(${ac},.10)`;
    ctx.fillRect(px(0), 60, (px(2)-px(0))*pSeg, 410);

    // Кривая
    const pCur = sub(u, 0.4, 2.8);
    ctx.strokeStyle=`rgb(${ac})`; ctx.lineWidth=5;
    ctx.beginPath();
    const xEnd = -0.3 + 2.55*pCur;
    for(let x=-0.3;x<=xEnd;x+=0.02){
      const X=px(x), Y=py(f(x));
      if(x===-0.3) ctx.moveTo(X,Y); else ctx.lineTo(X,Y);
    }
    ctx.stroke();

    // Движение точки с касательной (2.8..9.2)
    const pMove = sub(u, 2.8, 9.2);
    const curX = 0 + 2*pMove;
    const curY = f(curX);
    const slope = df(curX);

    if(u<2.8) cap.textContent='Шаг 1. График y = x³ − 3x + 5 на отрезке [0; 2]. Ищем самую низкую точку.';
    else if(u<5.8) cap.textContent='Шаг 2. Слева от x = 1 касательная смотрит вниз (y′ < 0) — функция падает.';
    else if(u<7.6) cap.textContent='Шаг 3. В x = 1 касательная горизонтальна (y′ = 0). Это минимум: y(1) = 3!';
    else if(u<10.0) cap.textContent='Шаг 4. Справа от x = 1 касательная идёт вверх (y′ > 0) — функция растёт.';
    else cap.textContent='Сравниваем y(0) = 5, y(1) = 3, y(2) = 7 → Наименьшее значение: 3.';

    if(u>=2.8){
      // Касательная
      const tx0=curX-0.38, tx1=curX+0.38;
      const ty0=curY+slope*(tx0-curX), ty1=curY+slope*(tx1-curX);
      ctx.strokeStyle = Math.abs(slope)<0.25 ? '#3ddc84' : (slope<0 ? '#ff5c6c' : '#38bdf8');
      ctx.lineWidth=4;
      ctx.beginPath(); ctx.moveTo(px(tx0),py(ty0)); ctx.lineTo(px(tx1),py(ty1)); ctx.stroke();

      // Точка
      ctx.fillStyle='#fff';
      ctx.beginPath(); ctx.arc(px(curX), py(curY), 10, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle='#000'; ctx.lineWidth=3; ctx.stroke();

      // HUD справа сверху
      ctx.fillStyle='rgba(10,14,12,.88)';
      ctx.strokeStyle='rgba(255,255,255,.2)'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.roundRect(610, 62, 290, 118, 16); ctx.fill(); ctx.stroke();
      ctx.fillStyle='#ccc'; ctx.font='700 20px system-ui';
      ctx.fillText(`x = ${curX.toFixed(2)}   y = ${curY.toFixed(2)}`, 634, 102);
      ctx.fillStyle = Math.abs(slope)<0.25 ? '#3ddc84' : (slope<0 ? '#ff5c6c' : '#38bdf8');
      ctx.font='800 26px system-ui';
      ctx.fillText(`y′ = ${slope.toFixed(2)}`, 634, 146);
    }

    // Финальные метки ключевых точек
    if(u>=9.2){
      const pts=[[0,5,'#fff','y(0)=5'],[1,3,'#3ddc84','min = 3'],[2,7,'#fff','y(2)=7']];
      pts.forEach(([x,y,col,lbl])=>{
        ctx.fillStyle=col;
        ctx.beginPath(); ctx.arc(px(x), py(y), x===1?12:8, 0, Math.PI*2); ctx.fill();
        ctx.font='800 22px system-ui';
        ctx.fillText(lbl, px(x)+(x===1?-38:-26), py(y)+(x===1?34:-16));
      });
    }
  }

  function loop(now){
    if(!document.getElementById('cineCv')){stopCine();return;}
    const dt=(now-last)/1000; last=now;
    if(playing){t=(t+dt); if(t>dur) t=0;}
    fill.style.width=(t/dur*100).toFixed(2)+'%';
    if(type==='pythagoras') drawPythagoras(t);
    else if(type==='vectors') drawVectors(t);
    else if(type==='cone') drawCone(t);
    else if(type==='prob') drawProb(t);
    else if(type==='complex_prob') drawComplexProb(t);
    else if(type==='equation') drawEquation(t);
    else if(type==='powers') drawPowers(t);
    else if(type==='tangent') drawSecantToTangent(t);
    else if(type==='formula') drawFormula(t);
    else if(type==='word') drawWordProblem(t);
    else if(type==='graphs') drawGraphs(t);
    else if(type==='inscribed') drawInscribed(t);
    else drawDerivative(t);
    cineRaf=requestAnimationFrame(loop);
  }
  cineRaf=requestAnimationFrame(loop);
}

window.list=s=>{
  tab(s=='m'?1:2);
  const count=s=='m'?12:NUMS[s].length;
  v.innerHTML=`<h1>${s=='m'?'Математика':'Физика'}</h1><div class="grid">`+
    Array.from({length:count},(_,i)=>{
      const n=i+1, has=T.some(t=>t.s==s&&t.num==n)||!!NUM_THEORY[s]?.[n];
      return `<button class="${has?'':'no'}" onclick="num('${s}',${n})">${n}</button>`;
    }).join('')+`</div>`;
};

window.num=(s,n)=>{
  scrollTo(0,0);
  const topics=T.map((t,i)=>({t,i})).filter(x=>x.t.s==s&&x.t.num==n);
  if(!topics.length){
    const cards=NUM_THEORY[s]?.[n];
    if(!cards){
      v.innerHTML=`<button onclick="list('${s}')">‹ Номера</button><h1>№${n}</h1><div class="c">Темы пока не добавлены.</div>`;
      return;
    }
    v.innerHTML=`<button onclick="list('${s}')">‹ Номера</button><h1>№${n}</h1><div class="theory-stack">${cards.map(bigCard).join('')}</div>`;
    return;
  }
  if(topics.length===1) return open_(topics[0].i);
  v.innerHTML=`<button onclick="list('${s}')">‹ Номера</button><h1>№${n}</h1>`+
    topics.map(({t,i})=>`<button class="w" onclick="open_(${i})">${t.h}</button>`).join('');
};

window.open_=(i,step='theory')=>{stopCine();
  cur=i; g=null; scrollTo(0,0);
  const t=T[i];
  const practice=[...t.q,...(t.g?[t.g(),t.g()]:[])];
  t.all=practice;

  const navHtml=`
    <div class="top-bar">
      <button onclick="list('${t.s}')">‹ Номера</button>
      <button class="btn-red" onclick="open_(${i},'practice')">К практике →</button>
    </div>
    <div class="page-nav">
      <button class="${step==='theory'?'on':''}" onclick="open_(${i},'theory')">1. Теория</button>
      <button class="${step==='practice'?'on':''}" onclick="open_(${i},'practice')">2. Практика</button>
      <button class="${step==='check'?'on':''}" onclick="open_(${i},'check')">3. Проверка</button>
    </div>
  `;

  if(step==='theory'){
    v.innerHTML=`${navHtml}<h1>${t.h}</h1><div class="theory-stack">${pic(t.h)}${theoryImgs(t)}</div><button class="btn-red w" onclick="open_(${i},'practice')">Перейти к практике →</button>`;
    return;
  }

  if(step==='practice'){
    v.innerHTML=`${navHtml}<h1>Практика · №${t.num}</h1>`+
      practice.map((q,j)=>`<div class="c"><div>${q[0]}</div><input data-j="${j}" placeholder="Ответ"><button data-c="${j}">Проверить</button><p class="m"></p></div>`).join('')+
      `<div class="pager"><button onclick="open_(${i},'theory')">‹ Теория</button><button class="p" onclick="open_(${i},'check')">Перейти к проверке →</button></div>`;
    v.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{
      const j=+b.dataset.c, q=t.all[j], x=v.querySelector(`[data-j="${j}"]`).value;
      if(!x.trim()) return;
      const ok=norm(x)===norm(q[1]);
      if(!ok) window.addMistake?.(q);
      const out=b.nextElementSibling;
      out.textContent=(ok?'✓ Верно. ':'✗ Неверно. ')+'Разбор: '+q[2];
      out.style.color=ok?'#3ddc84':'#ff5c6c';
    });
    return;
  }

  v.innerHTML=`${navHtml}<h1>Проверка · №${t.num}</h1><div class="c">Мини-проверочная по теме «${t.h}».</div><button class="p w" onclick="k=0;g=null;task()">Начать проверку</button><div class="pager"><button onclick="open_(${i},'practice')">‹ Практика</button></div>`;
};
})();

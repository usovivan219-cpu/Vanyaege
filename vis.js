// анимированные схемы в карточках теории
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
#pl{background:#17151a!important;z-index:5}body{padding-bottom:200px!important}#art:not([src]),#art[src=""]{visibility:hidden}
.fm{font-size:21px!important;padding:12px!important}.bc p{font-size:18px!important}
.vis{width:100%;background:#0b0b0b;border-radius:18px;margin:4px 0 12px}
.vis *{fill:none;stroke:rgb(var(--a));stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.vis text{fill:#fff;stroke:none;font:800 18px system-ui;text-anchor:middle}
.vis .f{fill:rgba(var(--a),.25)}.vis .d{fill:rgb(var(--a));stroke:none}.vis .w{stroke:#ffb020}
.seen .vis path,.seen .vis circle:not(.d),.seen .pic path,.seen .pic circle{stroke-dasharray:1;animation:draw 1.4s ease both}
.seen .vis text,.seen .vis .d{animation:pop .5s .9s ease both}.seen .fm{animation:pop .5s ease both}
.seen .fm:nth-of-type(2n){animation-delay:.25s}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes pop{from{opacity:0;translate:0 10px}}
@media(prefers-reduced-motion:reduce){.seen *{animation:none!important}}</style>`);
const P=(d,c='')=>`<path pathLength="1" class="${c}" d="${d}"/>`,C=(x,y,r,c='')=>`<circle pathLength="1" class="${c}" cx="${x}" cy="${y}" r="${r}"/>`,X=(x,y,t)=>`<text x="${x}" y="${y}">${t}</text>`;
const box=(x,y,t)=>P(`M${x} ${y}h34v34h-34z`,'f')+X(x+17,y+23,t);
const E='a70 18 0 00140 0a70 18 0 00-140 0';
/* [по каким словам в заголовке, рисунок] */
const V=[
[/логариф/i,X(160,35,'log₂ 8 = ?')+box(55,60,'2')+X(108,84,'·')+box(126,60,'2')+X(179,84,'·')+box(197,60,'2')+X(255,84,'= 8')+P('M55 108h176','w')+X(143,140,'три двойки → ответ 3')],
[/степен|корн/i,box(20,40,'a')+box(58,40,'a')+box(96,40,'a')+X(146,64,'·')+box(164,40,'a')+box(202,40,'a')+P('M20 88h110M164 88h72','w')+X(75,112,'a³')+X(200,112,'a²')+X(160,150,'всего 5 букв a → a⁵')],
[/тригоном|синус|косинус/i,P('M40 95h240M160 10v170')+C(160,95,70)+P('M160 95L221 60','w')+P('M221 60V95H160')+X(190,112,'cos')+X(240,82,'sin')+X(182,88,'α')],
[/окружн|вписан|централь/i,C(160,95,70)+P('M105 138L160 25L215 138')+P('M105 138L160 95L215 138','w')+X(160,62,'α')+X(160,125,'2α')],
[/касательн/i,C(130,85,60)+P('M130 85V145H290','w')+P('M130 85L270 145')+X(115,122,'R')+X(210,170,'угол 90°')],
[/прямоуг|пифагор/i,P('M80 30V150H260Z','f')+P('M80 133h17v17','w')+X(62,95,'a')+X(170,175,'b')+X(188,80,'c')],
[/треугольн/i,P('M40 155L130 25L280 155Z','f')+P('M130 25V155','w')+X(145,100,'h')+X(205,180,'a')],
[/параллелограмм|ромб|трапец|четыр/i,P('M40 150L100 40H230L280 150Z','f')+P('M70 95H255','w')+P('M100 40V150')+X(165,30,'a')+X(165,178,'b')+X(165,88,'m')],
[/вектор/i,P('M60 160H230','w')+P('M230 160V50','w')+P('M60 160L230 50m-22 2l22-2-9 20')+X(145,180,'x')+X(250,112,'y')+X(125,95,'длина')],
[/вероятн|событ/i,[0,1,2,3,4,5,6,7,8,9].map(i=>C(50+i%5*55,45+(i/5|0)*55,18,i<3?'d':'')).join('')+X(160,160,'3 из 10 → 0,3')],
[/шар|сфер/i,C(160,95,75)+P('M85 95'+E.replace(/70/g,'75').replace(/140/g,'150'))+P('M160 95h75','w')+X(197,88,'R')],
[/цилинд/i,P('M90 40'+E)+P('M90 40v110M230 40v110M90 150'+E)+P('M160 40h70','w')+X(195,34,'r')+X(248,100,'h')],
[/конус/i,P('M90 150L160 20L230 150')+P('M90 150'+E)+P('M160 20V150h70','w')+X(146,100,'h')+X(195,144,'r')],
[/стерео|куб|параллелепипед|призм|пирамид|объ[её]м/i,P('M80 60h120v110H80zM80 60l50-35h120l-50 35M250 25v110l-50 35','f')+X(140,188,'a')+X(240,168,'b')+X(62,118,'c')],
[/производн|экстрем|касат/i,P('M30 30Q160 260 290 30')+P('M90 145h140','w')+C(160,145,6,'d')+X(160,175,'минимум: f′ = 0')],
[/движен|скорост|текстов/i,P('M30 100h260')+P('M60 75h70m-12-10l12 10-12 10','w')+P('M260 125h-70m12-10l-12 10 12 10','w')+X(95,62,'v₁')+X(225,155,'v₂')+X(160,40,'t = S / (v₁ + v₂)')],
[/график|функц|линейн/i,P('M30 150h260M80 180V10')+P('M40 170L270 30','w')+C(80,146,6,'d')+X(60,140,'b')+X(215,50,'y = kx + b')],
[/уравнен|неравен/i,P('M30 100h260')+P('M100 100Q160 30 220 100','w')+C(100,100,7,'d')+C(220,100,7,'d')+X(100,130,'x₁')+X(220,130,'x₂')]];
const io=window.IntersectionObserver&&new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.15});
function deco(){v.querySelectorAll('.bc:not([data-v]),svg.pic:not([data-v])').forEach(el=>{el.dataset.v=1;
if(el.matches('svg')){el.querySelectorAll('path,circle').forEach(p=>p.setAttribute('pathLength','1'));const w=document.createElement('div');el.before(w);w.append(el);io?io.observe(w):w.classList.add('seen');return}
const h=el.querySelector('h3'),hit=h&&V.find(([r])=>r.test(h.textContent));
if(hit)h.insertAdjacentHTML('afterend',`<svg class="vis" viewBox="0 0 320 195">${hit[1]}</svg>`);io?io.observe(el):el.classList.add('seen')})}
new MutationObserver(deco).observe(v,{childList:true,subtree:true});deco();
window.VIS=V;
})();

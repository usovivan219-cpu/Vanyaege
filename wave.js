// волна и плеер, перенесены из VanyaFit
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
.hero{height:560px;display:block;margin:-10px -16px 0;overflow:hidden}
#gl{position:absolute;inset:0;width:100%;height:100%;-webkit-mask:linear-gradient(transparent,#000 14%,#000 76%,transparent)}
.ui{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:0 24px;color:#fff;text-shadow:0 2px 18px #000}
.cv{width:132px;height:132px;border-radius:22px;background:#ffffff14 center/cover;box-shadow:0 18px 50px #0008}
.tt{font-size:25px;font-weight:800;line-height:1.15}.row{display:flex;gap:14px;align-items:center}
.hero .ui button{min-height:50px;min-width:50px;font-size:16px}.ui .p,.light .ui .p{color:#000}.light .hero,.light #full{background:#000}.light .ui button{color:#fff}.light .ui .p{color:#000}
#full{position:fixed;inset:0;z-index:9;background:#000;transform:translateY(101%);visibility:hidden;transition:.45s cubic-bezier(.22,1,.36,1)}
#full.open{transform:none;visibility:visible}#full .cv{width:min(72vw,36vh);height:min(72vw,36vh)}#full input{height:30px;accent-color:rgb(var(--a));margin:0;padding:0;background:none}
body.home #pl{display:none}</style>`);
const ui=big=>`<div class="ui"><div>Моя волна</div><div class="cv" data-a="full"></div><div class="tt"></div><div class="ar"></div>${big?'<input type="range" id="sk" max="1000" value="0">':''}<div class="row"><button data-a="prev">⏮</button><button class="p" data-a="playPause"></button><button data-a="next">⏭</button></div>${big?'<button data-a="close">Свернуть</button>':'<button class="p" data-a="go">Заниматься</button>'}</div>`;
const full=document.createElement('div');full.id='full';full.innerHTML=ui(true);document.body.append(full);
const cv=document.createElement('canvas');cv.id='gl';
let S=['','','',false],dur=0,drag=false;
const each=(q,f)=>document.querySelectorAll(q).forEach(f);
function fill(){const[t,a,art,p]=S;each('.tt',e=>e.textContent=t||'Включи музыку');each('.ar',e=>e.textContent=a||'Яндекс Музыка');each('.cv',e=>e.style.backgroundImage=art?`url(${art})`:'');each('[data-a=playPause]',e=>e.textContent=p?'❚❚':'▶')}
const oldTrack=onTrack;window.onTrack=(...x)=>{S=x;oldTrack(...x);fill()};
const oldTab=tab;tab=n=>{oldTab(n);document.body.classList.toggle('home',n==0)};
function place(){const h=full.classList.contains('open')?full:document.querySelector('.hero');if(h&&cv.parentNode!==h)h.prepend(cv)}
const oldHome=home;home=()=>{oldHome();document.querySelector('.hero').innerHTML=ui(false);fill();place()};
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a||(e.target.closest('#art,#tr')&&'full');if(!a)return;
if(a=='go')next();else if(a=='full'||a=='close'){full.classList.toggle('open',a=='full');place()}else N(a)});
let sx=0,sy=0;full.ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY};
full.ontouchend=e=>{if(e.target.id=='sk')return;const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;
if(Math.abs(x)>80&&Math.abs(x)>Math.abs(y)*1.5)N(x<0?'next':'prev');else if(y>110){full.classList.remove('open');place()}};
const sk=full.querySelector('#sk');sk.oninput=()=>drag=true;sk.onchange=()=>{if(window.Native&&dur)Native.seek(sk.value/1000*dur);drag=false};
setInterval(()=>{if(!window.Native||drag)return;const[p,d]=Native.getProgress().split(',').map(Number);dur=d;sk.value=d>0?p/d*1000:0},500);
/* звук */
let raw=[0,0,0],spec=Array(12).fill(0),last=0,slow=0,beat=0,soft=0,phase=0,level=0,prevT=0;
const env=[0,0,0],peak=[.25,.2,.12],floor=[.5,.5,.5],prev=Array(12).fill(0),goal=Array(12).fill(0),pos=Array(12).fill(0),sp=Array(12).fill(0),arr=new Float32Array(12);
window.vfAudio=(b,m,h,s)=>{raw=[b,m,h];spec=s;last=performance.now();let flux=0;for(let q=0;q<12;q++){flux+=Math.max(0,s[q]-prev[q])*(q<4?1.6:.7);prev[q]=s[q]}const lim=slow*1.5+.11;slow+=(flux-slow)*.1;if(flux>lim)beat=Math.min(1,.55+(flux-lim)*.6)};
const gl=cv.getContext('webgl',{antialias:false,alpha:false}),U={};
if(gl){const fs='precision mediump float;uniform vec2 R;uniform float T,B,M,H,K,L;uniform vec3 C0,C1,C2;uniform float S[12];'
+'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'
+'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}'
+'float fb(vec2 p){float v=0.,a=.55;for(int i=0;i<4;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.48;}return v;}'
+'void main(){vec2 p=(gl_FragCoord.xy-.5*R)/min(R.x,R.y);p/=1.+K*.025;float r=length(p);vec2 d=p/(r+.001);'
+'float a=atan(p.y,p.x),sum=0.,ws=0.,avg=0.;for(int i=0;i<12;i++){float g=pow(.5+.5*cos(a-float(i)*2.39996-T*.06),7.);sum+=S[i]*g;ws+=g;avg+=S[i];}float wav=sum/ws;avg/=12.;float bend=(wav-avg)*.4+(wav-.35)*.09;'
+'vec2 q=vec2(fb(p*1.7+vec2(T*.21,-T*.13)),fb(p*1.7+vec2(-T*.17,T*.19)+4.));float s=fb(p*2.1+q*(1.6+M*1.4)+T*.07);vec3 c=vec3(0);'
+'for(int i=0;i<3;i++){float k=float(i);vec3 col=i==0?C0:(i==1?C1:C2);float w=fb(d*1.4+vec2(k*3.1,T*(.22+k*.05)))-.5;'
+'float rad=.25+k*.085+bend*(1.-k*.18)+B*.07+K*(.05-k*.011)+w*(.18+M*.2)+(q.x-.5)*.13;float e=r-rad;float fill=smoothstep(.2,-.22,e);float rim=exp(-abs(e)*(26.-H*9.));c+=col*(fill*(.09+.17*s)+rim*(.3+H*.55+K*.2));}'
+'float caus=pow(1.-abs(2.*fb(p*3.+q*2.5-T*.12)-1.),7.);c+=mix(C0,vec3(1),.45)*caus*(.08+H*.55)*smoothstep(.85,.1,r);'
+'float ray=pow(n(d*5.+T*.3),4.);c+=C1*ray*(K*.55+B*.18)*smoothstep(1.,.25,r)*smoothstep(.2,.5,r);'
+'c*=(.55+L*.8+K*.32)*smoothstep(1.2,.46,r);c=c/(1.+c*.45);c+=(h(gl_FragCoord.xy)-.5)/140.;gl_FragColor=vec4(c,1);}';
const pr=gl.createProgram();[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'],[gl.FRAGMENT_SHADER,fs]].forEach(([t,src])=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(pr,s)});
gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
['R','T','B','M','H','K','L','C0','C1','C2','S[0]'].forEach(k=>U[k]=gl.getUniformLocation(pr,k))}
const rgb=h=>[0,8,4].map(n=>{const k=(n+h/30)%12;return .55-.41*Math.max(-1,Math.min(k-3,9-k,1))});
function draw(now){requestAnimationFrame(draw);if(!gl||!cv.isConnected||document.hidden)return;
const dt=Math.min(.05,(now-prevT)/1000||.016),live=now-last<350,k=x=>1-Math.exp(-dt*x);prevT=now;
for(let i=0;i<3;i++){let v=live?raw[i]:0;peak[i]=Math.max(v,peak[i]-dt*.012,.1);v/=peak[i];floor[i]+=(v-floor[i])*k(1.2);v=live?Math.max(0,Math.min(1.1,v*.55+(v-floor[i])*1.8)):0;env[i]+=(v-env[i])*k(v>env[i]?10:3)}
beat*=Math.exp(-dt*5.5);soft+=(beat-soft)*k(beat>soft?12:7);
for(let i=0;i<12;i++){const x=live?spec[i]:0;sp[i]=Math.max(x,sp[i]-dt*.02,.12);goal[i]=Math.max(x/sp[i],goal[i]*Math.exp(-dt*5));pos[i]+=(goal[i]-pos[i])*k(goal[i]>pos[i]?11:4);arr[i]=pos[i]}
level+=((env[0]+env[1]+env[2])/3-level)*k(2.5);phase+=dt*(S[3]?.25+level+soft*.25:.12);
const w=Math.round(cv.clientWidth*.8),h=Math.round(cv.clientHeight*.8);if(!w||!h)return;
if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
gl.uniform2f(U.R,w,h);[['T',phase],['B',env[0]],['M',env[1]],['H',env[2]],['K',soft],['L',level]].forEach(([n,v])=>gl.uniform1f(U[n],v));
[0,45,300].forEach((d,i)=>gl.uniform3fv(U['C'+i],rgb((hue+d)%360)));gl.uniform1fv(U['S[0]'],arr);gl.drawArrays(gl.TRIANGLES,0,3);
each('.cv',e=>e.style.transform=`scale(${1+soft*.065+env[0]*.025})`)}
requestAnimationFrame(draw);home();
})();

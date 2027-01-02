import {ui,Esc,pinta,rotulo,R,T,W,H,D,wait,RTb} from './eng.js';
const c01=x=>Math.min(1,Math.max(0,x)),q=(t,a,b)=>c01((t-a)/(b-a)),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,sio=x=>.5-.5*Math.cos(Math.PI*x),eo=x=>1-Math.pow(1-x,3),ei=x=>x*x*x,mix=(a,b,x)=>a+(b-a)*x;
// asentamiento de papel: llega, se pasa un 3 % y reposa
const pop=(t,t0,d=.9)=>{const x=(t-t0)/d;return x<=0?0:1-Math.exp(-6.2*x)*Math.cos(6.4*x)};
const sube=(t,t0,d)=>({rx:-92*(1-pop(t,t0,d))});
const wob=(t,a,b,k)=>k*(Math.sin(t*a+b)+.5*Math.sin(t*a*1.73+b*2.1));
const WARM=[1,.80,.46],COLD=[.62,.80,1],LUNA=[.45,.58,.82];
await Promise.all(['700 100px "Cormorant Garamond"','italic 600 50px "Cormorant Garamond"','400 30px "Libre Franklin"','600 30px "Libre Franklin"','700 60px "Libre Franklin"'].map(f=>document.fonts.load(f,'áA1')));
const E={};
const CR='"Cormorant Garamond"',FR='"Libre Franklin"',TIN='#2b1c12',ROJ='#8c2a22';
// texto escrito sobre una hoja: cada línea se revela de izquierda a derecha y viaja con el papel
function escribe(e,o,draw,ord=.2){const c=document.createElement('canvas');const r={o,u:null};r.build=()=>{const w=1000,h=Math.round(1000*o.h/o.w);c.width=w;c.height=h;const x=c.getContext('2d');x.fontVariantNumeric='lining-nums';draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.premultiplyAlpha=true;t.anisotropy=4;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;const m=e.mat({map:t});const px=o.piv=='l'?o.w/2:o.piv=='r'?-o.w/2:0,py=o.piv=='b'?o.h/2:o.piv=='t'?-o.h/2:0;const me=new T.Mesh(new T.PlaneGeometry(o.w,o.h).translate(px,py,0),m);me.frustumCulled=false;me.position.z=1;me.renderOrder=o.m.renderOrder+ord;o.g.add(me);r.u=m.uniforms;r.me=me};
 r.pon=(v,op=1)=>{r.u.rev.value=Math.min(.9999,v);r.u.op.value=v>0?op:0;r.me.visible=v>0;r.me.renderOrder=o.m.renderOrder+ord};(e.esc??=[]).push(r);return r}
const lin=(s,x0,y0,font,col,al='left')=>(x,w,h)=>{x.font=font;x.fillStyle=col;x.textAlign=al;x.fillText(s,x0,y0*h)};
// ───────── 1 Gancho
{const e=E[1]=new Esc([.30,.34,.42]);
 const bg=e.capa('navy',{w:3400,hh:5200,z:-1500,ext:'jpg',sh:0,tint:[.6,.7,.9]}),f=e.capa('m41c',{x:590,y:1085,w:1520,z:-200,dep:230,sh:0}),
 h=e.capa('haz',{x:1010,y:1050,w:760,z:120,piv:'b',modo:3,sh:0,lit:0,tint:[.16,.20,.26]}),gl=e.capa('glow',{x:860,y:1230,w:1200,z:160,modo:3,sh:0,lit:0,tint:[1,.74,.38]}),
 n3=e.capa('nub3',{x:520,y:2150,w:2300,z:600,piv:'t',tint:[5,3.1,1.5]}),n2=e.capa('nub2',{x:600,y:2150,w:2100,z:700,piv:'t',tint:[6.8,4.3,2.1]}),po=e.capa('nub1',{x:540,y:2060,w:2400,z:760,modo:2,sh:0,piv:'t'}),po2=e.capa(null,{x:540,y:2900,w:2600,hh:3400,z:761,modo:2,sh:0,piv:'t'}),
 du=e.polvo(300,[.95,.88,.7],{seed:3,s:6,vy:10});
 e.t=t=>{const a=sio(q(t,0,9.6));e.camara(mix(-70,70,a)+wob(t,.4,1,3),mix(-70,60,a),mix(-60,300,a),mix(-30,50,a),mix(-20,30,a),-300,mix(-.012,.006,a));f.pon({});
  const on=eo(q(t,.25,1.9)),w=sio(q(t,2.4,8));e.luz(0,870,1250,mix(360,820,w),mix(.0,1.05,on)*(1+wob(t,2.3,0,.02)),WARM);e.luz(1,330,1350,720,.52*q(t,.1,1.4),COLD);e.luz(2,620,780,520,.38*w,[1,.88,.66]);
  h.pon({r:-14+wob(t,.5,0,3),o:.9*on});gl.pon({o:.20*on+.10*w});
  const U=(d,k)=>-2900*k*io(q(t,8.35+d,9.75+d));n3.pon({dy:U(0,.93)});n2.pon({dy:U(.1,.93)});po.pon({dy:U(.16,1.03)});po2.pon({dy:U(.16,1.03)});du.t.value=t;du.op.value=.3+.7*on}}
// ───────── 2 El nombre
{const e=E[2]=new Esc([.80,.78,.74]);
 const bg=e.capa('kraft',{w:2600,hh:4200,z:-1500,ext:'jpg',sh:0}),b1=e.capa('fo1',{x:60,y:900,w:520,z:-560,piv:'b'}),b2=e.capa('fo2',{x:1030,y:890,w:500,z:-520,piv:'b'}),b3=e.capa('fo2',{x:300,y:1100,w:390,z:-400,piv:'b',tint:[.9,.84,.8]}),b4=e.capa('fo1',{x:800,y:1110,w:400,z:-380,piv:'b',tint:[.92,.86,.8]}),
 ny=e.capa('ny',{x:540,y:1010,w:600,z:-140,piv:'b'}),nl=e.capa('nyl',{x:540,y:1010,w:600,z:-139,piv:'b',sh:0,lit:0}),gl=e.capa('glow',{x:540,y:911,w:520,z:-130,modo:3,sh:0,lit:0,tint:[1,.68,.28]}),
 ve=e.capa('kraft',{w:2600,hh:4200,z:20,ext:'jpg',sh:0}),ho=e.capa('hoj',{x:500,y:810,w:880,z:130,rot:-2}),fo=e.capa('m37',{x:830,y:1400,w:480,z:260,rot:4.5}),
 ci=e.capa('red',{x:540,y:826,w:640,hh:9,z:135,rot:-2,piv:'c',sh:0}),cg=e.capa('red',{x:540,y:960,w:2300,hh:2600,z:780,rot:-4,piv:'l',comp:false}),
 tl=e.capa('telon',{x:200,y:960,w:760,z:800,comp:false,lit:0,tint:[.92,.78,.78]}),tr=e.capa('telon',{x:900,y:960,w:760,z:800,comp:false,lit:0,tint:[.92,.78,.78]}),du=e.polvo(150,[1,.9,.6],{seed:5,s:5});
 const n=escribe(e,ho,(x,w,h)=>{x.textAlign='center';x.fillStyle=TIN;x.font=`700 250px ${CR}`;x.fillText('Yehudi',w/2,.47*h)}),j=escribe(e,ho,(x,w,h)=>{x.textAlign='center';x.fillStyle=ROJ;x.font=`italic 600 122px ${CR}`;x.fillText('«judío»',w*.44,.77*h)});
 e.t=t=>{const a=sio(q(t,9,15)),b=sio(q(t,14.6,20));e.camara(mix(mix(-60,50,a),10,b),mix(mix(70,-30,a),mix(-20,10,b),b),mix(-40,130,a)+b*40,mix(mix(-20,20,a),0,b),mix(20,-10,a)*(1-b),-300);
  b1.pon(sube(t,9.2,.9));b2.pon(sube(t,9.35,.9));b3.pon(sube(t,9.5,.9));b4.pon(sube(t,9.65,.9));const s=sube(t,9.85,1);ny.pon(s);nl.pon({...s,o:(1-q(t,13.75,13.83))*q(t,10.6,10.9)});gl.pon({o:.55*q(t,10.6,11)*(1-q(t,13.75,13.85))*(1+wob(t,6,0,.04))});
  const f=pop(t,14.75,1.15);ve.pon({o:.80*sio(q(t,14.6,15.5))});ho.pon({dy:1700*(1-f),r:14*(1-f)});n.pon(sio(q(t,16.7,17.9)));j.pon(sio(q(t,18.25,18.95)));
  const r=io(q(t,17.95,18.4));ci.pon({});ci.g.scale.x=Math.max(.001,r);ci.g.visible=r>0;const g=pop(t,15.6,1.1);fo.pon({dx:900*(1-g),dy:240*(1-g),r:26*(1-g)});
  const A=pop(t,19.15,1.0),B=pop(t,19.25,1.0);cg.pon({});cg.g.visible=false;tl.pon({dx:-1500*(1-Math.min(1,A)),r:5*(1-Math.min(1,A))});tr.pon({dx:1500*(1-Math.min(1,B)),r:-5*(1-Math.min(1,B))});
  e.luz(0,300,420,1100,.34*(1-.5*q(t,13.75,13.9)*(1-b)),[1,.88,.64]);e.luz(1,520,820,700,.26*b,WARM);du.t.value=t}}
// ───────── 3 El prodigio
{const e=E[3]=new Esc([.50,.44,.40]);
 const bg=e.capa('wine',{w:2600,hh:4200,z:-1200,ext:'jpg',sh:0}),h1=e.capa('haz',{x:250,y:640,w:800,z:-420,modo:3,sh:0,lit:0,tint:[.55,.40,.19],rot:200}),h2=e.capa('haz',{x:860,y:640,w:800,z:-400,modo:3,sh:0,lit:0,tint:[.55,.40,.19],rot:161}),
 fo=e.capa('m29',{x:540,y:1000,w:770,z:-60,piv:'b',dep:150,rot:-1.2}),tl=e.capa('telon',{x:200,y:960,w:760,z:800,comp:false,lit:0,tint:[.92,.78,.78]}),tr=e.capa('telon',{x:900,y:960,w:760,z:800,comp:false,lit:0,tint:[.92,.78,.78]}),ba=e.capa('bamb',{x:540,y:90,w:1500,z:620}),au=e.capa('pub1',{x:540,y:1890,w:1500,z:520,tint:[1.1,.6,.5]}),
 ho=e.capa(null,{x:540,y:-60,w:2200,hh:2900,z:900,modo:2,sh:0,piv:'t',comp:false}),du=e.polvo(380,[1,.82,.46],{seed:15,s:7,vy:16});
 e.t=t=>{const a=sio(q(t,19.8,23.6));e.camara(mix(10,18,a),mix(10,-16,a),mix(170,150,a),0,0,-300);const o=io(q(t,19.95,21.2)),o2=io(q(t,20.03,21.3)),on=eo(q(t,20.0,20.9));
  tl.pon({dx:-mix(0,500,o)});tl.g.scale.x=mix(1,.62,o);tr.pon({dx:mix(0,500,o2)});tr.g.scale.x=mix(1,.62,o2);ba.pon({dy:-500*(1-pop(t,20.2,1))});fo.pon(sube(t,20.25,.95));au.pon({dy:320*(1-pop(t,20.5,.9))});
  const pk=1-.5*q(t,22.5,22.55)+.4*q(t,22.62,22.67)-.75*q(t,22.8,22.86);e.amb.value.set(.5*mix(.45,1,pk),.44*mix(.45,1,pk),.42*mix(.5,1,pk));e.luz(0,540,860,800,.68*on*pk,WARM);e.luz(1,540,420,800,.25*on*pk,WARM);
  for(const h of[h1,h2])h.pon({o:on*pk*(.8+wob(t,.5,h===h1?0:2,.07)),r:wob(t,.35,h===h1?0:3,2)});const c=io(q(t,22.95,23.75));ho.pon({rx:96*(1-c),o:t>22.95?1:0});du.t.value=t;du.op.value=on*pk}}
// ───────── 4 La oscuridad
{const e=E[4]=new Esc([.60,.60,.62]);
 const bg=e.capa('slate',{w:2600,hh:4200,z:-1100,ext:'jpg',sh:0,tint:[.8,.82,.88]}),H=[['1933',330,760,-6],['1939',740,1010,5],['1945',500,1220,-2.5]].map(([y,px,py,r],i)=>{const o=e.capa('cald',{x:px,y:py,w:560,z:-120+i*110,rot:r});const s=escribe(e,o,(x,w,h)=>{x.fillStyle=ROJ;x.globalAlpha=.94;x.fillRect(62,.075*h,w-124,.125*h);x.globalAlpha=1;x.fillStyle='#e9dcc0';for(const k of[.3,.7]){x.beginPath();x.arc(w*k,.137*h,20,0,7);x.fill()}x.fillStyle=TIN;x.textAlign='center';x.font=`700 330px ${CR}`;x.fillText(y,w/2,.64*h)});return{o,s}}),
 por=e.capa(null,{x:540,y:960,w:1400,hh:2400,z:900,modo:2,sh:0}),du=e.polvo(220,[.75,.78,.85],{seed:12,s:6,vy:40});const T0=[23.7,24.75,25.65];
 e.t=t=>{const a=sio(q(t,22.9,27.6));e.camara(mix(26,-16,a),mix(-50,50,a),mix(-30,110,a),mix(10,-6,a),mix(-20,20,a),-300,mix(.010,-.006,a));
  const u=io(q(t,26.45,27.6));H.forEach(({o,s},i)=>{const v=pop(t,T0[i],.75),l=i==2;const g=l?u:0;o.pon({dy:-1700*(1-v)+g*-250,dx:g*40,r:(i%2?-22:20)*(1-v)*1,dz:g*1100,ry:l?-90*Math.min(1,u*1.7):0});if(l){o.m.renderOrder=u>0?7000:1000;o.sm.renderOrder=u>0?6999:999}s.pon(1)});
  const v=c01((u-.588)/.412);por.pon({ry:88*(1-v),dx:mix(-40,0,v),s:mix(.62,1.18,v),o:u>.588?1:0});por.m.renderOrder=7001;
  const d=t>T0[0]?Math.exp(-(t-T0[0])*5):0,d2=t>T0[1]?Math.exp(-(t-T0[1])*5):0,d3=t>T0[2]?Math.exp(-(t-T0[2])*5):0;e.cam.position.y+=Math.sin(t*70)*7*(d+d2+d3);e.luz(0,500,900,760,.34,COLD);e.luz(1,500,1220,520,.30*q(t,25.7,26.5),WARM);du.t.value=t}}
// sala compartida por Belsen y Berlín: filas de sillas de atrás (lejos) a delante
const filas=(e,tx,tint)=>[0,1,2,3,4].map(i=>e.capa(tx,{x:540+(i%2?26:-26),y:[1216,1306,1420,1560,1740][i],w:[1180,1320,1500,1720,1990][i],z:-330+i*150,piv:'b',tint,sh:.35}));
// ───────── 5 Belsen
{const e=E[5]=new Esc([.46,.40,.36]);
 const bg=e.capa('ink',{w:3000,hh:5000,z:-1600,ext:'jpg',sh:0,tint:[1.5,1.3,1.1]}),hz=e.capa('haz',{x:540,y:1180,w:1000,z:-760,piv:'b',modo:3,sh:0,lit:0,tint:[.52,.37,.17],rot:180}),
 hz2=e.capa('haz',{x:600,y:1500,w:900,z:-500,modo:3,sh:0,lit:0,tint:[.30,.21,.10],rot:180}),fo=e.capa('m41w',{x:540,y:830,w:700,z:-560,piv:'b',dep:150,sh:.5}),F=filas(e,'fil',[1,1,1]),
 P=[0,1,2,3,4].map(i=>e.capa(['pub3','pub2','pub1','pub2','pub1'][i],{x:540+(i%2?-30:30),y:[1290,1390,1510,1680,1890][i],w:[1240,1380,1560,1780,2060][i],z:-329+i*150,tint:[[1.25,1.1,.95],[1.1,1,.9],[1,.9,.8],[.8,.72,.66],[.55,.5,.48]][i]})),
 sg=e.capa('glow',{x:540,y:900,w:1800,z:-300,modo:3,sh:0,lit:0,tint:[1,.70,.32]}),ca=e.capa('cream',{x:540,y:1330,w:1500,z:890,modo:2,sh:0,comp:false}),ce=e.capa('cream',{x:540,y:1330,w:1500,z:889,sh:0,comp:false}),du=e.polvo(460,[1,.84,.5],{seed:33,s:6,vy:12});
 e.t=t=>{const a=io(q(t,27.2,31.2)),b=sio(q(t,31,34.6));e.camara(wob(t,.4,0,4),mix(-110,10,a)-b*26,mix(560,-30,a)+b*120,0,mix(-60,6,a)-b*12,-300);fo.pon({});
  F.forEach((o,i)=>o.pon(sube(t,27.9+i*.17,.9)));P.forEach((o,i)=>o.pon({dy:620*(1-pop(t,28.9+i*.2,1.2))+wob(t,.7,i*1.7,2.2)}));
  const w=sio(q(t,27.3,31.8));e.amb.value.set(mix(.34,.56,w),mix(.30,.48,w),mix(.28,.41,w));e.luz(0,560,860,mix(420,1150,w),mix(.55,.50,w),WARM);e.luz(1,540,1350,800,.36*w,WARM);hz.pon({o:.55+.4*w+wob(t,.5,1,.05),r:wob(t,.3,0,1)});hz2.pon({o:.5*w});sg.pon({o:.10+.12*w});
  const g=ei(q(t,33.3,34.5)),g0=q(t,33.15,33.3);for(const o of[ca,ce])o.pon({dy:mix(-60,-370,g),s:mix(.035,1.75,g),r:mix(-9,0,g)+wob(t,2,0,2)*(1-g),o:g0>0?1:0});ce.u.op.value=(1-q(g,.05,.5))*g0;du.t.value=t;du.op.value=.3+.9*w}}
// ───────── 6 La carta
{const e=E[6]=new Esc([.60,.55,.49]);
 const bg=e.capa('wood',{w:3000,hh:6400,z:-900,ext:'jpg',sh:0}),ca=e.capa('cream',{x:540,y:930,w:860,z:-60,rot:-1.6}),so=e.capa('cream',{x:690,y:1120,w:760,z:-240,rot:7,tint:[.80,.75,.66]}),
 h=e.capa('haz',{x:-150,y:900,w:1700,z:300,modo:3,sh:0,lit:0,tint:[.30,.21,.10],rot:128}),ta=e.capa('dark',{x:540,y:2740,w:2500,hh:1500,z:-160,tint:[.7,.55,.5],sh:.2}),
 K=e.capa('cream',{x:540,y:2480,w:1900,hh:700,z:-100}),tp=e.capa('wood',{x:540,y:-700,w:2900,hh:4200,z:900,ext:'jpg',modo:2,sh:0,piv:'t',comp:false}),du=e.polvo(220,[1,.86,.5],{seed:9,s:6,vy:9});
 const Q=[['«¿Quién habría creído',.315,39.25,1.15],['que el campo de Belsen',.405,40.35,1.15],['oiría tocar a',.495,41.45,.65],['Yehudi Menuhin?»',.585,42.05,1.0]].map(([s,y,t0,d])=>({t0,d,r:escribe(e,ca,lin(s,118,y,`italic 600 ${s.length>18?83:88}px ${CR}`,TIN))})),
 fi=escribe(e,ca,(x,w,h)=>{x.fillStyle=ROJ;x.font=`600 36px ${FR}`;x.fillText('Belsen, 30 de julio de 1945',118,.155*h);x.fillText('Carta a su prima',118,.195*h)});
 // teclado dibujado: 2 octavas y media desde La2; teclas pulsadas según el acorde que suena
 const cv=document.createElement('canvas');cv.width=1900;cv.height=700;const kt=new T.CanvasTexture(cv);kt.colorSpace=T.NoColorSpace;kt.premultiplyAlpha=true;kt.anisotropy=4;
 const bl=[1,3,6,8,10],AC=[[47.72,49.5,[57,64,69,73,76,81]],[49.72,51,[57,62,65,69,74,77]]];let ult=null;
 const tecl=t=>{const on=new Map();for(const[a,b,ns]of AC)ns.forEach((n,i)=>{const v=eo(q(t,a-.05+i*.012,a+.03+i*.012))*(1-sio(q(t,b,b+.18)));if(v>0)on.set(n,Math.max(on.get(n)||0,v))});const k=[...on].map(([n,v])=>n+':'+v.toFixed(2)).join();if(k===ult)return;ult=k;const x=cv.getContext('2d');x.fillStyle='#0b0806';x.fillRect(0,0,1900,700);const W0=82;let X=15;const pos={};for(let n=55;n<96&&X<1880;n++){if(bl.includes(n%12)){pos[n]=X;continue}const v=on.get(n)||0;const g=x.createLinearGradient(0,0,0,640+v*14);g.addColorStop(0,v?'#a98f62':'#a89a80');g.addColorStop(.12,v?'#e8cf9a':'#e4d8bd');g.addColorStop(1,v?'#f6dca4':'#f0e6ce');x.fillStyle=g;x.beginPath();x.roundRect(X+1.5,0,W0-3,640+v*14,[0,0,9,9]);x.fill();x.fillStyle=`rgba(60,40,20,${.34-.2*v})`;x.fillRect(X+3,630+v*14,W0-6,6);X+=W0}
  for(const n in pos){const v=on.get(+n)||0,px=pos[n]-25;x.fillStyle='rgba(0,0,0,.42)';x.fillRect(px+7,0,50,412-v*14);const g=x.createLinearGradient(px,0,px+50,0);g.addColorStop(0,'#2c241f');g.addColorStop(.5,v?'#3a2c20':'#1a1512');g.addColorStop(1,'#0e0b09');x.fillStyle=g;x.beginPath();x.roundRect(px,0,50,404,[0,0,7,7]);x.fill();x.fillStyle=`rgba(255,235,200,${.16-.1*v})`;x.fillRect(px+7,0,5,372);x.fillStyle=`rgba(255,235,200,${.13})`;x.fillRect(px+6,376+v*8,38,5)}kt.needsUpdate=true};
 e.t=t=>{const a=sio(q(t,33.6,43.4)),b=io(q(t,43.5,46.4));e.camara(mix(mix(-24,16,a),0,b),mix(mix(-30,18,a),1290,b),mix(mix(-20,80,a),150,b)+40*sio(q(t,46.4,49.5)),mix(mix(-10,8,a),0,b),mix(mix(-14,8,a),1330,b),-200,mix(-.006,.004,a)*(1-b));
  tecl(t);K.u.map.value=kt;if(K.s)K.sm.visible=false;so.pon({});ca.pon({});for(const l of Q)l.r.pon(sio(q(t,l.t0,l.t0+l.d)));fi.pon(sio(q(t,35.9,37.3)),.9);ta.pon({});K.pon({});
  e.luz(0,360,760,900,.42*(1-.5*b),WARM);e.luz(1,540,2420,760,(.10+.34*q(t,45,47.4)+.25*q(t,47.7,47.8)*(1-.5*q(t,47.8,49)))*b,WARM);h.pon({o:.8*(1-b)+wob(t,.6,1,.06)});
  const c=io(q(t,48.3,49.15));tp.pon({dy:b*1290*((D-900)/D)*1.0,rx:96*(1-c),o:t>48.35?1:0});du.t.value=t}}
// ───────── 7 Berlín
{const e=E[7]=new Esc([.50,.55,.66]);
 const bg=e.capa('navy',{w:3400,hh:5200,z:-1600,ext:'jpg',sh:0,tint:[.8,.9,1.1]}),hz=e.capa('haz',{x:540,y:1180,w:1000,z:-760,piv:'b',modo:3,sh:0,lit:0,tint:[.26,.36,.50],rot:180}),hz2=e.capa('haz',{x:540,y:700,w:620,z:-580,modo:3,sh:0,lit:0,tint:[.26,.34,.45],rot:180}),
 vi=e.capa('vio',{x:540,y:800,w:300,z:-540,sh:.55}),F=filas(e,'filc',[1.05,1.05,1.05]),P=[[330,1262,140,0,1],[820,1352,158,1,0],[196,1470,182,2,1],[668,1470,182,2,0],[930,1620,214,3,1],[420,1620,214,3,0]].map(([x,y,w,i,k])=>({i,o:e.capa(k?'pers':'pers2',{x,y:y-62,w,z:-331+i*150,tint:[4.4,2.9,1.75]})})),
 ga=e.capa(null,{x:0,y:960,w:1090,hh:2500,z:900,modo:2,sh:0,piv:'c'}),gb=e.capa(null,{x:1080,y:960,w:1090,hh:2500,z:901,modo:2,sh:0,piv:'c'}),du=e.polvo(260,[.65,.78,.95],{seed:21,s:6,vy:8});
 e.t=t=>{const a=sio(q(t,48.3,56.6));e.camara(wob(t,.35,0,4),mix(-16,6,a),mix(-50,120,a),0,mix(-6,0,a),-300);F.forEach(o=>o.pon({}));P.forEach(({o},i)=>o.pon({dy:wob(t,.6,i*1.9,1.6)}));
  const ap=1-sio(q(t,54.9,56.3)),on=ap*(1+wob(t,7,0,.015));vi.pon({r:wob(t,.5,0,.5),dy:wob(t,.6,1,3)});vi.u.tint.value.set(.18+.72*ap,.19+.75*ap,.22+.84*ap);e.amb.value.set(mix(.20,.50,ap),mix(.23,.55,ap),mix(.30,.66,ap));
  e.luz(0,540,820,620,.52*on,[.85,.93,1]);e.luz(1,540,1380,800,.22*on,COLD);hz.pon({o:.9*on,r:wob(t,.3,0,.8)});hz2.pon({o:.6*on});const g=io(q(t,55.75,56.75));ga.pon({dx:-1500*(1-g)*1});gb.pon({dx:1500*(1-g)});ga.g.visible=gb.g.visible=g>0;du.t.value=t;du.op.value=.3+.7*ap}}
// ───────── 8 Dos verdades
{const e=E[8]=new Esc([.62,.61,.62]);
 const bg=e.capa('slate',{w:2600,hh:4600,z:-1100,ext:'jpg',sh:0,tint:[.85,.84,.86]}),hu=e.capa('hue',{x:540,y:900,w:640,z:-260,rot:1.5}),A=e.capa('hoj',{x:455,y:700,w:790,z:40,rot:-3}),B=e.capa('hoj2',{x:625,y:1235,w:790,z:190,rot:2.6}),
 ir=e.capa('glow',{x:540,y:900,w:6000,z:900,modo:2,sh:0,comp:false}),ne=e.capa('ink',{w:3000,hh:5000,z:880,ext:'jpg',sh:0,lit:0,tint:[.10,.09,.09]}),du=e.polvo(200,[.9,.85,.75],{seed:25,s:6,vy:8});
 const f=`italic 600 98px ${CR}`,L=[[A,'«El amor, y no el odio,',.34,59.55,1.1],[A,'curará el mundo».',.49,60.7,.8],[B,'«Usted y nosotros',.30,64.2,.8],[B,'no tenemos un idioma',.45,64.95,.75],[B,'en común».',.60,65.65,.6]].map(([o,s,y,t0,d])=>({t0,d,r:escribe(e,o,lin(s,104,y,f,TIN))}));
 const fa=escribe(e,A,lin('Yehudi Menuhin',106,.73,`600 37px ${FR}`,ROJ)),fb=escribe(e,B,lin('Eliyahu Yones, superviviente',106,.80,`600 37px ${FR}`,ROJ));
 e.t=t=>{const a=sio(q(t,55.8,68));e.camara(mix(-16,14,a),mix(-20,14,a),mix(-30,110,a),mix(-8,8,a),0,-200,mix(-.005,.004,a));hu.pon({});const g=pop(t,58.95,1.1),k=pop(t,62.75,1.1);A.pon({dx:-1300*(1-g),r:-16*(1-g)});B.pon({dx:1300*(1-k),r:16*(1-k)});
  for(const l of L)l.r.pon(sio(q(t,l.t0,l.t0+l.d)));fa.pon(eo(q(t,61.3,62)),.95);fb.pon(eo(q(t,62.95,63.7)),.95);
  const s=1-.35*q(t,58.8,59.8);e.luz(0,500,780,760,.34*s,[1,.94,.84]);e.luz(1,600,1200,760,.22*q(t,62.9,64),[1,.94,.84]);const d=sio(q(t,66.9,67.9));ne.pon({o:d});ir.pon({s:.02+ei(q(t,67.6,69.0))*3.2,o:t>67.6?1:0});du.t.value=t;du.op.value=1-d}}
// ───────── 9 La pregunta
{const e=E[9]=new Esc([.60,.55,.49]);
 const bg=e.capa('ink',{w:3200,hh:5000,z:-1300,ext:'jpg',sh:0,tint:[1.35,1.2,1.05]}),hz=e.capa('haz',{x:540,y:640,w:1100,z:-700,modo:3,sh:0,lit:0,tint:[.34,.25,.12],rot:180}),re=e.capa('m76',{x:540,y:905,w:740,z:40,rot:-.8,dep:110}),h=e.capa('haz',{x:120,y:500,w:1500,z:420,modo:3,sh:0,lit:0,tint:[.16,.115,.055],rot:150}),du=e.polvo(240,[1,.84,.5],{seed:41,s:6,vy:8});
 e.t=t=>{const a=eo(q(t,67.4,72.5)),f=sio(q(t,70,76));e.camara(mix(-10,6,f),0,mix(-120,0,a)+f*46,0,0,-300);const w=sio(q(t,67.6,70));re.pon({});e.amb.value.set(.60*w+.1,.55*w+.1,.49*w+.1);hz.pon({o:w*(.9+wob(t,.5,0,.05))});h.pon({o:w*.8});e.luz(0,500,760,760,.38*w,WARM);du.t.value=t;du.op.value=.8*w}}
// ───────── rótulos
const tx=(x,s,px,py,font,col,{al='left',ls=0,sh=.6}={})=>{x.font=font;x.textAlign=al;x.letterSpacing=ls+'px';x.fontVariantNumeric='lining-nums';x.shadowColor=`rgba(8,7,10,${sh})`;x.shadowBlur=26;x.shadowOffsetY=3;x.fillStyle=col;x.fillText(s,px,py);if(sh>.3)x.fillText(s,px,py)};
const IV='#f6ecd6',OR='#e0b866',TI=[];const Rt=(a,b,f)=>{const r=rotulo(f);TI.push({a,b,...r})};
const titulo=(a,b,l1,l2,c1=IV,c2=OR,y=262)=>{Rt(a,b,x=>tx(x,l1,84,y,`700 ${l1.length>15?104:124}px ${CR}`,c1,{ls:-1,sh:c1==IV?.65:0}));if(l2)Rt(a+.35,b,x=>tx(x,l2,90,y+66,`600 37px ${FR}`,c2,{sh:c1==IV?.65:0}))};
const pie=(a,b,s,c=IV,y=1672)=>Rt(a,b,x=>{x.globalAlpha=.86;tx(x,s,90,y,`400 25px ${FR}`,c,{sh:c==IV?.8:0})});
titulo(.5,7.0,'Bergen-Belsen,','');Rt(.8,7.0,x=>tx(x,'1945',84,376,`700 124px ${CR}`,OR,{ls:-1}));Rt(7.55,8.9,x=>tx(x,'Yehudi',84,290,`700 170px ${CR}`,OR,{ls:-2}));
titulo(10.1,14.3,'Nueva York, 1916','Antes de que él naciera','#2a1a0e','#6b2b1c');titulo(20.6,22.7,'Berlín, 1929','Con doce años, junto a Bruno Walter');titulo(23.9,26.3,'1933','Los nazis toman el poder en Alemania');
titulo(28.6,33.1,'27 de julio de 1945','Concierto para supervivientes, Bergen-Belsen');titulo(34.6,43.3,'Anita Lasker','Violonchelista, superviviente de Auschwitz');titulo(46.45,48.35,'Benjamin Britten','El pianista',IV,OR,500);
titulo(49.4,55.3,'Berlín, 1947');titulo(56.95,66.7,'Al día siguiente','Sin su violín');
pie(1.4,8.1,'Retrato de estudio, 1941. Foto: Annemarie Heinrich');pie(11,14.3,'Recreación','#2a1a0e',1800);pie(16.4,19,'Retrato publicitario, 1937','#2a1a0e',1800);pie(20.9,22.7,'Foto de archivo: Bundesarchiv, 102-12786 / CC BY-SA 3.0');pie(29,33,'Recreación. Menuhin: retrato de 1941');pie(35.4,43.3,'Recreación de la carta. Traducción propia');pie(50,55.2,'Recreación');pie(59.6,66.6,'Citas: «Time», 1947, y A. S. Hyman, 1993. Traducción propia',IV,1740);
Rt(68.25,99,x=>{tx(x,'¿Es la música',540,214,`700 112px ${CR}`,IV,{al:'center',ls:-1});tx(x,'un idioma universal?',540,322,`700 112px ${CR}`,OR,{al:'center',ls:-1})});
Rt(70.65,99,x=>tx(x,'YEHUDI MENUHIN',540,1502,`700 98px ${CR}`,IV,{al:'center',ls:1}));Rt(71.1,99,x=>tx(x,'1916–1999',540,1572,`600 42px ${FR}`,OR,{al:'center',ls:2}));
Rt(72.1,99,x=>{x.strokeStyle=OR;x.lineWidth=2;x.beginPath();x.moveTo(500,1630);x.lineTo(580,1630);x.stroke();tx(x,'ViolínParT',540,1692,`700 50px ${CR}`,IV,{al:'center',ls:1})});Rt(70.9,99,x=>{x.globalAlpha=.75;tx(x,'Fotografía auténtica, 1976: Allan Warren / CC BY-SA 3.0',540,1835,`400 21px ${FR}`,IV,{al:'center'})});
await Promise.all(wait);for(const k in E){for(const o of E[k].o)o.build();for(const r of E[k].esc||[])r.build()}
const ini=[0,0,9.95,19.93,23.78,27.62,34.5,49.17,56.77,69.02],pre=[0,8.3,19.1,22.9,27.0,33.1,48.3,55.7,67.5,99];
window.pintar=t=>{let i=9;while(i>1&&t<ini[i])i--;const B=i<9&&t>=pre[i]?E[i+1]:null;E[i].t(t);if(B)B.t(t);
 for(const r of TI){const a=eo(q(t,r.a,r.a+.9)),b=1-sio(q(t,r.b,r.b+.45));r.u.rev.value=Math.min(.9999,a);r.u.op.value=t>r.a&&t<r.b+.45?b:0;r.me.position.y=-14*(1-a)+(1-b)*10;r.me.visible=r.u.op.value>0}
 pinta(E[i],B,t,{fade:sio(q(t,-.25,.35))*(1-sio(q(t,74.6,75.05))),v:i==2?.45:.60})};
window.UI=ui;window.listo=true;

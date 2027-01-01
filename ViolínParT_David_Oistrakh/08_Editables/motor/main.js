import {ui,Esc,pinta,rotulo,R,T,W,H,D,wait,RTb} from './eng.js';
const c01=x=>Math.min(1,Math.max(0,x)),q=(t,a,b)=>c01((t-a)/(b-a)),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,sio=x=>.5-.5*Math.cos(Math.PI*x),eo=x=>1-Math.pow(1-x,3),ei=x=>x*x*x,mix=(a,b,x)=>a+(b-a)*x;
// asentamiento de papel: llega, se pasa un 3 % y reposa
const pop=(t,t0,d=.9)=>{const x=(t-t0)/d;return x<=0?0:1-Math.exp(-6.2*x)*Math.cos(6.4*x)};
const sube=(t,t0,d)=>({rx:-92*(1-pop(t,t0,d))});
const wob=(t,a,b,k)=>k*(Math.sin(t*a+b)+.5*Math.sin(t*a*1.73+b*2.1));
const WARM=[1,.80,.46],COLD=[.62,.80,1],LUNA=[.45,.58,.82];
await Promise.all(['700 100px "Cormorant Garamond"','italic 600 50px "Cormorant Garamond"','400 30px "Libre Franklin"','600 30px "Libre Franklin"','700 60px "Libre Franklin"'].map(f=>document.fonts.load(f,'áA1')));
const E={};const pr=JSON.parse(await(await fetch('p.json')).text());
// ───────── 1 Leningrado 1943
{const e=E[1]=new Esc([.34,.38,.46]);
 const por=e.capa(null,{w:9000,hh:9000,z:-2600,modo:2,sh:0,comp:false}),
 ba=e.capa('ba',{x:540,y:690,w:1620,z:-900,piv:'b',dep:260,sh:0}),
 h1=e.capa('haz',{x:170,y:700,w:620,z:-700,piv:'b',modo:3,sh:0,lit:0,tint:[.33,.40,.46]}),h2=e.capa('haz',{x:930,y:700,w:620,z:-650,piv:'b',modo:3,sh:0,lit:0,tint:[.30,.37,.44]}),
 f1=e.capa('fn1',{x:0,y:1560,w:330,z:60,piv:'b',tint:[.8,.8,.85]}),f2=e.capa('fn2',{x:1090,y:1540,w:350,z:100,piv:'b',tint:[.8,.8,.85]}),
 gl=e.capa('glow',{x:545,y:1230,w:1500,z:150,modo:3,sh:0,lit:0,tint:[1,.72,.34]}),
 su=e.capa('dark',{x:540,y:1950,w:1750,z:210,piv:'b'}),
 vi=e.capa('oiw',{x:545,y:1285,w:525,z:300,piv:'b',sh:.3}),n1=e.capa('humo',{x:200,y:1700,w:1300,z:420,modo:3,sh:0,lit:0,tint:[.10,.13,.17]}),
 du=e.polvo(260,[.9,.85,.7],{seed:3,s:6});
 e.t=t=>{const a=sio(q(t,0,10)),x=q(t,8.9,10.3);e.camara(wob(t,.5,1,5)+mix(-26,18,a),mix(34,-16,a),mix(0,190,a)+ei(x)*160,0,10,-300);
  const f=(i,d=1)=>io(q(t,8.95+i*.13,9.75+i*.13));
  h1.pon({r:mix(24,7,sio(q(t,-.6,3)))+wob(t,.55,0,5),o:(.9+wob(t,7,0,.03))*(1-f(0))});h2.pon({r:mix(-34,-12,sio(q(t,-.3,3.6)))+wob(t,.47,2,6),o:.85*(1-f(0))});
  const on=q(t,.55,.62)*.55+q(t,.72,.78)*-.35+q(t,.86,1.3)*.8;const k=on*(1+wob(t,9,0,.02));
  e.luz(0,545,1200,820,.95*k,WARM);e.luz(1,420+300*Math.sin(t*.55),700,620,.95,[.78,.9,1]);e.luz(2,800,1900,900,.35*k,WARM);gl.pon({o:.62*k*(1-f(1))});
  ba.pon({rx:-96*f(3.2)});f1.pon({dx:-720*f(1),r:-10*f(1)});f2.pon({dx:720*f(1.2),r:10*f(1.2)});
  vi.pon({dy:1500*ei(q(t,9.0,9.9))});{const b=.05+.30*sio(q(t,2.2,8));vi.u.tint.value.set(b*1.05,b,b*.98)}su.pon({dy:900*ei(q(t,9.1,9.95))});n1.pon({dx:t*22,o:.8*(1-f(0))});du.t.value=t;du.op.value=1-f(1)}}
// ───────── 2 Odesa 1908
{const e=E[2]=new Esc([.82,.80,.76]);
 const bg=e.capa('kraft',{w:2600,hh:4000,z:-1500,ext:'jpg',sh:0}),
 o2=e.capa('od2',{x:610,y:668,w:1180,z:-760,piv:'b',dep:150,rot:1.5}),ad=e.capa('adoq',{x:540,y:1590,w:2300,hh:1500,z:330,ord:190,piv:'b',sh:0}),o1=e.capa('od1',{x:500,y:1090,w:1620,z:-380,piv:'b',dep:230,rot:-1.2}),
 fa=e.capa('fo1',{x:-70,y:1420,w:400,z:-20,piv:'b'}),fb=e.capa('fo2',{x:1130,y:1400,w:400,z:-10,piv:'b'}),
 // muro: 1400 px de ancho => hueco 400x620 en su centro
 por=e.capa(null,{x:600,y:1500,w:330,hh:560,z:226,modo:2,sh:0}),mu=e.capa('muro',{x:600,y:1520,w:1060,z:250,piv:'b'}),
 hl=e.capa('hoja',{x:524,y:1484,w:151.5,z:262,piv:'l'}),hr=e.capa('hoja',{x:676,y:1484,w:151.5,z:262,piv:'r'}),du=e.polvo(150,[1,.9,.6],{seed:5,s:5});
 // alinear hueco (centro x=700,y=910..; hueco y 590-1240 en 1900)
 e.t=t=>{const s=1060/1400,hy=1520-950*s+ (590+1240)/2*s; if(!e.ok){const k=por.k;const y0=(960-hy)*k;por.y0=y0;por.h=660*s*k;e.hy=hy;for(const h of[hl,hr]){h.y0=(960-hy)*h.k;}hl.x0=(600-200*s-540)*hl.k;hl.x0+=hl.w/2;hr.x0=(600+200*s-540)*hr.k-hr.w/2;e.ok=1}
  const a=sio(q(t,9.6,15.2)),p=io(q(t,14.75,17.15));const wx=(600-540)*por.k,wy=(hy-960)*por.k;
  const mX=mix(-70,46,a);const z=mix(-60,70,a);const zf=D-250-330; // termina a 330 uds. del muro
  e.camara(mix(mX,wx,p),mix(mix(-130,40,a),wy,p),mix(z,zf,Math.pow(p,1.25)),mix(mX*.4,wx,p),mix(0,wy,p),-400);
  o2.pon(sube(t,9.75,.9));o1.pon(sube(t,10.0,1));ad.pon({dy:900*(1-pop(t,10.1,1)),rx:-64});fa.pon({rx:-92*(1-pop(t,10.35,.9))});fb.pon({rx:-92*(1-pop(t,10.5,.9))});
  const m=pop(t,12.9,1.1);mu.pon({dy:1750*(1-m)});por.pon({dy:1750*(1-m),s:1});const ab=eo(q(t,14.5,15.9));
  hl.pon({dy:1750*(1-m),ry:-112*ab});hr.pon({dy:1750*(1-m),ry:112*ab});hr.g.scale.x=1;if(hr.m&&!hr.fl){hr.u.rep.value.set(-1,1);hr.u.map.value=hr.u.map.value.clone();hr.u.map.value.wrapS=T.RepeatWrapping;hr.u.map.value.needsUpdate=true;if(hr.s)hr.s.map.value=hr.u.map.value,hr.s.rep.value.set(-1,1);hr.fl=1}
  e.luz(0,250,300,1100,.34,[1,.86,.6]);e.luz(1,600,hy,420,.35*q(t,13.4,14.5),WARM);du.t.value=t}}
// ───────── 3 El maestro
{const e=E[3]=new Esc([.62,.57,.50]);
 const bg=e.capa('wood',{w:2500,hh:4200,z:-900,ext:'jpg',sh:0}),st=e.capa('st',{x:350,y:790,w:640,z:-260,rot:-3}),pa2=e.capa('cream',{x:830,y:1150,w:620,z:-330,rot:11,tint:[.82,.78,.7]}),
 pa=e.capa('parti',{x:755,y:1190,w:640,z:-120,rot:4}),por=e.capa(null,{x:540,y:960,w:1400,hh:2400,z:900,modo:2,sh:0}),
 vi=e.capa('vio',{x:330,y:1290,w:500,z:90,rot:-21}),ar=e.capa('arco',{x:520,y:1370,w:1290,z:190,rot:-43}),
 h=e.capa('haz',{x:-150,y:900,w:1700,z:300,modo:3,sh:0,lit:0,tint:[.34,.24,.11],rot:128}),du=e.polvo(240,[1,.86,.5],{seed:9,s:6,vy:9});
 e.t=t=>{const a=sio(q(t,15.3,22.3));e.camara(mix(-46,38,a),mix(-70,60,a),mix(-40,130,a),mix(-20,20,a),mix(-10,30,a),-250,wob(t,.3,0,.004));
  st.pon({dx:-760*(1-pop(t,15.5,1)),r:-16*(1-pop(t,15.5,1))});pa2.pon({dx:900*(1-pop(t,15.65,1)),r:20*(1-pop(t,15.65,1))});
  const u=io(q(t,21.2,22.45));pa.pon({dx:900*(1-pop(t,15.8,1))+u*-235,dy:u*-230,dz:u*1150,r:14*(1-pop(t,15.8,1))-u*4,ry:-90*Math.min(1,u*1.7)});pa.m.renderOrder=u>0?7000:-1199;pa.sm.renderOrder=u>0?6999:-1200;
  const v=c01((u-.588)/.412);por.pon({ry:88*(1-v)*1,dx:mix(-90,0,v),s:mix(.62,1.18,v),o:u>.588?1:0});por.m.renderOrder=7001;
  vi.pon({dy:1100*(1-pop(t,16.1,1.1)),r:-26*(1-pop(t,16.1,1.1))});const b=pop(t,16.7,1);ar.pon({dx:900*(1-b),dy:-500*(1-b),r:30*(1-b)});
  h.pon({o:.8+wob(t,.6,1,.08)});e.luz(0,250,620,720,.40,WARM);e.luz(1,560,1300,620,.34,WARM);du.t.value=t}}
// ───────── 4 Petrogrado 1917
{const e=E[4]=new Esc([.74,.72,.70]);
 const bg=e.capa('slate',{w:2600,hh:4200,z:-1100,ext:'jpg',sh:0}),p1=e.capa('pe1',{x:560,y:870,w:1400,z:-520,piv:'b',dep:330,rot:1}),
 p2=e.capa('pe2',{x:450,y:1290,w:930,z:-120,piv:'b',dep:150,rot:-3}),pe=e.capa('peri',{x:835,y:1290,w:480,z:130,rot:7}),
 ci=e.capa('red',{x:540,y:1500,w:1900,hh:215,z:420,rot:-5.5,piv:'l'}),tp=e.capa('telon',{x:200,y:960,w:760,z:800,comp:false,lit:0,tint:[.92,.78,.78]}),tp2=e.capa('telon',{x:900,y:960,w:760,z:800,comp:false,lit:0,tint:[.92,.78,.78]}),du=e.polvo(160,[.8,.76,.7],{seed:12,s:6,vy:26});
 e.t=t=>{const a=sio(q(t,21.9,28.4));e.camara(mix(60,-30,a),mix(-60,30,a),mix(300,-20,eo(q(t,21.9,28.4))),mix(40,-10,a),0,-400,mix(.012,-.004,a));
  p1.pon({});p2.pon(sube(t,22.55,.95));pe.pon({dx:800*(1-pop(t,22.95,1)),r:40*(1-pop(t,22.95,1))});
  const b=io(q(t,24.7,25.9));ci.pon({});ci.g.scale.x=Math.max(.001,b);ci.g.visible=b>0;
  const k=q(t,26.95,28.2);const A=pop(t,26.95,1.15),B=pop(t,27.1,1.15);tp.pon({dx:-1500*(1-Math.min(1.02,A)),r:5*(1-A)});tp2.pon({dx:1500*(1-Math.min(1.02,B)),r:-5*(1-B)});
  e.luz(0,560,600,900,.40,[1,.9,.72]);e.luz(1,540,900,900,.25*k,WARM);du.t.value=t}}
// ───────── 5 Bruselas 1937
{const e=E[5]=new Esc([.50,.44,.40]);
 const bg=e.capa('wine',{w:2600,hh:4200,z:-1200,ext:'jpg',sh:0}),oq=e.capa('orq',{x:540,y:910,w:1460,z:-700,dep:260}),
 h1=e.capa('haz',{x:250,y:640,w:800,z:-420,modo:3,sh:0,lit:0,tint:[.55,.40,.19],rot:200}),h2=e.capa('haz',{x:860,y:640,w:800,z:-400,modo:3,sh:0,lit:0,tint:[.55,.40,.19],rot:161}),
 sa=e.capa('sal',{x:520,y:1090,w:600,z:-80,piv:'b',rot:-1.5}),fi=e.capa('ficha',{x:740,y:1130,w:560,z:170,rot:4}),
 tl=e.capa('telon',{x:200,y:960,w:760,z:800,comp:false,lit:0,tint:[.92,.78,.78]}),tr=e.capa('telon',{x:900,y:960,w:760,z:800,comp:false,lit:0,tint:[.92,.78,.78]}),ba=e.capa('bamb',{x:540,y:90,w:1500,z:620}),au=e.capa('aud1',{x:540,y:1850,w:1500,z:520,tint:[1.5,.75,.6]}),
 gs=[...Array(4)].map((_,i)=>e.capa(null,{x:135+i*270,y:960,w:275,hh:1940,z:1000,modo:2,sh:0,piv:i<2?'r':'l'})),du=e.polvo(420,[1,.82,.46],{seed:15,s:7,vy:16});
 e.t=t=>{const a=sio(q(t,28,39.4));e.camara(mix(-30,22,a),mix(30,-24,a),mix(-20,140,a),mix(-10,0,a),0,mix(-400,-500,a),mix(-.004,0,a));
  const o=io(q(t,28.35,30.9)),o2=io(q(t,28.5,31.1));const on=eo(q(t,28.5,30.4)),fr=q(t,37.0,38.9);
  tl.pon({dx:-mix(0,500,o)});tl.g.scale.x=mix(1,.62,o);tr.pon({dx:mix(0,500,o2)});tr.g.scale.x=mix(1,.62,o2);ba.pon({dy:-500*(1-pop(t,29.1,1.2))});
  sa.pon({...sube(t,30.6,1.05),dx:-130*io(q(t,34.1,35.1))});const f=pop(t,34.4,1.1);fi.pon({dx:900*(1-f),dy:200*(1-f),r:24*(1-f)});au.pon({dy:260*(1-pop(t,29.8,1))});
  e.amb.value.set(mix(.5,.30,fr),mix(.44,.36,fr),mix(.40,.50,fr));const w=[mix(1,.45,fr),mix(.8,.62,fr),mix(.46,1,fr)];const pk=fr>0?(1-.5*q(t,38.0,38.06)+.4*q(t,38.14,38.2)-.5*q(t,38.4,38.45)):1;
  e.luz(0,520,960,760,.62*on*pk,w);e.luz(1,540,420,800,.30*on*pk,w);e.luz(2,760,1150,420,.35*q(t,34.6,35.4)*pk,w);
  for(const h of[h1,h2]){h.u.tint.value.set(.55*mix(1,.5,fr),.42*mix(1,1,fr),.2*mix(1,2.4,fr));h.pon({o:on*pk*(.8+wob(t,.5,h===h1?0:2,.07)),r:wob(t,.35,h===h1?0:3,2)})}
  const g=(i,d)=>io(q(t,38.3+d,39.25+d));gs[1].pon({ry:-90*(1-g(1,0)),o:t>38.3?1:0});gs[2].pon({ry:90*(1-g(2,0)),o:t>38.3?1:0});
  const g1=g(0,.32),g2=g(3,.32);gs[0].pon({ry:-90*(1-g1),o:t>38.62?1:0});gs[3].pon({ry:90*(1-g2),o:t>38.62?1:0});du.t.value=t;du.op.value=on}}
// ───────── 6 La guerra 1941
{const e=E[6]=new Esc([.80,.82,.86]);const M=new T.Group();e.s.add(M);
 const bg=e.capa('navy',{w:5200,hh:7000,z:-2400,ext:'jpg',sh:0}),cl=e.capa('humo',{x:540,y:300,w:3400,z:-1900,modo:3,sh:0,lit:0,tint:[.10,.14,.19]}),
 ma=e.capa('mapa',{x:540,y:1390,w:1260,z:0,comp:false,ord:-60,sh:.3});M.add(ma.g);
 const s=1260/1500,X=(p)=>[(p[0]-750)*s,(1100-p[1])*s];const ruta=e.tubo([pr.til,[420,1180],[600,1110],[800,1010],pr.ost,pr.pskov,[1010,690],[1090,560],[1160,440],[1188,385]].map(X),11,[.66,.16,.12],4);ma.g.add(ruta.me);ruta.me.renderOrder=-590;
 const L=X(pr.len);const cer=e.tubo([[1120,395],[1150,432],[1195,444],[1240,430],[1268,400],[1272,372]].map(X),9,[.66,.16,.12],5);cer.u.d.value=0;ma.g.add(cer.me);cer.me.renderOrder=-589;
 const pt=new T.Mesh(new T.CircleGeometry(17,40),new T.MeshBasicMaterial({color:new T.Color(.70,.17,.12),depthTest:false,transparent:true}));pt.position.set(L[0],L[1],6);pt.renderOrder=-588;ma.g.add(pt);const an=new T.Mesh(new T.RingGeometry(20,25,48),new T.MeshBasicMaterial({color:new T.Color(.95,.92,.84),depthTest:false,transparent:true}));an.position.copy(pt.position);an.renderOrder=-587;ma.g.add(an);
 const lab=document.createElement('canvas');lab.width=520;lab.height=110;{const x=lab.getContext('2d');x.font='700 62px "Libre Franklin"';x.lineJoin='round';x.lineWidth=14;x.strokeStyle='#c9ccc2';x.textAlign='right';x.strokeText('Leningrado',505,76);x.fillStyle='#8c2219';x.fillText('Leningrado',505,76)}const lt=new T.CanvasTexture(lab);lt.colorSpace=T.NoColorSpace;const lm=new T.Mesh(new T.PlaneGeometry(330,70),new T.MeshBasicMaterial({map:lt,transparent:true,depthTest:false}));lm.position.set(L[0]-190,L[1]+52,7);lm.renderOrder=-586;ma.g.add(lm);
 const gl=e.capa('globo',{x:850,y:480,w:330,z:-700}),gl2=e.capa('globo',{x:600,y:560,w:190,z:-1100,tint:[.7,.76,.86]}),
 f3=e.capa('fn3',{x:180,y:900,w:560,z:-620,piv:'b',tint:[1.5,1.6,1.7]}),f2=e.capa('fn2',{x:930,y:940,w:400,z:-560,piv:'b',tint:[1.6,1.7,1.8]}),
 ru=e.capa('ru',{x:340,y:920,w:900,z:-170,piv:'b',dep:170,rot:-1.5}),aa=e.capa('aa',{x:690,y:1340,w:850,z:150,piv:'b',dep:150,rot:2}),
 hu=e.capa('humo',{x:300,y:900,w:1100,z:60,modo:3,sh:0,lit:0,tint:[.13,.15,.18]}),hu2=e.capa('humo',{x:900,y:1300,w:1200,z:420,modo:3,sh:0,lit:0,tint:[.09,.11,.14]}),
 n3=e.capa('nub3',{x:520,y:2150,w:2300,z:600,piv:'t'}),n2=e.capa('nub2',{x:600,y:2150,w:2100,z:700,piv:'t'}),po=e.capa('nub1',{x:540,y:2060,w:2400,z:760,modo:2,sh:0,piv:'t'}),po2=e.capa(null,{x:540,y:2900,w:2600,hh:3400,z:761,modo:2,sh:0,piv:'t'}),du=e.polvo(300,[.7,.8,.9],{seed:21,s:7,vy:34});
 e.t=t=>{const a=io(q(t,42.0,43.9)),s0=sio(q(t,38.2,42.4));e.camara(mix(mix(-70,110,s0),0,a),mix(mix(150,-20,s0),mix(-10,-70,sio(q(t,43,46.4))),a),mix(mix(40,250,s0),mix(-20,90,sio(q(t,43.5,46.5))),a),mix(mix(-70,110,s0),0,a),mix(mix(150,-20,s0),mix(20,-30,sio(q(t,43,46.4))),a),mix(0,-300,a),mix(mix(-.012,.006,s0),0,a));
  ma.g.rotation.x=-1.24*a;ma.g.position.set(0,mix(-430,-560,a),mix(0,-250,a));ruta.u.p.value=sio(q(t,39.9,42.3));cer.u.p.value=sio(q(t,42.1,42.9));
  const pl=(t*1.1)%1;an.scale.setScalar(1+pl*2.3);an.material.opacity=(1-pl)*q(t,41.2,41.6);pt.material.opacity=q(t,39.3,39.7);lm.material.opacity=q(t,39.3,39.7);
  const P=(o,t0,d=1)=>{const v=pop(t,t0,d);o.pon({rx:-95*(1-v),o:t>t0?1:0})};P(f3,42.55);P(f2,42.7);P(ru,42.95,1.05);P(aa,43.45,1.05);
  gl.pon({dy:900*(1-pop(t,43.0,1.5))+wob(t,.8,0,9),dx:wob(t,.5,1,8),r:wob(t,.6,0,1.4),o:t>43?1:0});gl2.pon({dy:800*(1-pop(t,43.3,1.6))+wob(t,.7,2,6),r:wob(t,.5,1,1.2),o:t>43.3?1:0});
  hu.pon({dx:t*14-600,dy:-(t-43)*26,s:1+.03*(t-43),o:.8*q(t,43.4,44.6)});hu2.pon({dx:700-t*16,o:.8*q(t,43.2,44.4)});cl.pon({dx:(t-43)*20});
  const U=(d,k)=>-2900*k*io(q(t,45.05+d,46.5+d));n3.pon({dy:U(0,.93)});n2.pon({dy:U(.1,.93)});po.pon({dy:U(.16,1.03)});po2.pon({dy:U(.16,1.03)});
  e.amb.value.set(mix(.86,.62,a),mix(.88,.68,a),mix(.92,.80,a));e.luz(0,540,900,1100,.16,COLD);e.luz(1,700,500,600,.25*a,COLD);du.t.value=t;du.op.value=a*.9+.1}}
// ───────── 7 La sirena
{const e=E[7]=new Esc([.4,.44,.52]);
 const bg=e.capa('navy',{w:3400,hh:5200,z:-2000,ext:'jpg',sh:0,tint:[.72,.8,.95]}),sa=e.capa('sala',{x:600,y:920,w:1500,z:-900,dep:260}),sw=e.capa('salaw',{x:600,y:920,w:1500,z:-899,sh:0}),
 sg=e.capa('glow',{x:520,y:1120,w:1700,z:-300,modo:3,sh:0,lit:0,tint:[1,.70,.32]}),oc=e.capa('oic',{x:520,y:1150,w:560,z:-60}),ow=e.capa('oiw',{x:520,y:1150,w:560,z:-59,sh:0}),
 a2=e.capa('aud2',{x:560,y:1660,w:1500,z:180}),a1=e.capa('aud1',{x:500,y:1830,w:1650,z:420}),
 ci=e.capa('navy',{w:2600,hh:4000,z:500,ext:'jpg',sh:0,tint:[.62,.72,.9]}),
 h1=e.capa('haz',{x:200,y:900,w:420,z:520,piv:'b',modo:3,sh:0,lit:0,tint:[.32,.40,.48]}),h2=e.capa('haz',{x:880,y:900,w:420,z:521,piv:'b',modo:3,sh:0,lit:0,tint:[.28,.36,.44]}),
 m3=e.capa('nub3',{x:640,y:1230,w:2300,z:540}),av=e.capa('avion',{x:560,y:770,w:760,z:640,tint:[1.5,1.5,1.5]}),he=e.capa('disco',{x:368,y:800,w:80,z:645,sh:0}),
 m2=e.capa('nub2',{x:440,y:1560,w:2300,z:700}),c1=e.capa('fn3',{x:250,y:1640,w:420,z:760,tint:[.8,.85,.95]}),c2=e.capa('fn2',{x:820,y:1660,w:330,z:761,tint:[.9,.95,1.05]}),c3=e.capa('fn1',{x:560,y:1690,w:290,z:762}),m1=e.capa('nub1',{x:560,y:2010,w:2300,z:860}),
 ir=e.capa('glow',{x:600,y:905,w:6000,z:900,modo:2,sh:0,comp:false}),ig=e.capa('glow',{x:600,y:905,w:2200,z:905,modo:3,sh:0,lit:0,comp:false,tint:[1,.80,.45]}),du=e.polvo(420,[1,.84,.5],{seed:33,s:6,vy:12});
 e.t=t=>{const d=io(q(t,49.0,50.7)),a=sio(q(t,50,60.8)),ve=q(t,45.4,50);
  const p=io(q(t,58.6,60.7));e.camara(mix(mix(-40,20,ve),mix(0,8,a),d)+wob(t,.4,0,3)+p*24,mix(mix(-30,20,ve),mix(20,-10,a),d)-p*120,mix(mix(-30,40,ve),mix(-10,330,a),d)+p*720,p*24,-p*120,-200);
  const sal=(o,s,r=0)=>o.pon({dx:s*1900*d+o.dr*(t-48),r:r*d});m3.dr=14;m2.dr=-20;m1.dr=-34;c1.dr=c2.dr=c3.dr=-26;
  const caer=(o,l)=>{const g=io(q(t,48.85+l,50.5+l));o.pon({dx:o.dr*(t-48),dy:1900*g})};caer(m3,.0);caer(m2,.14);caer(m1,.3);caer(c1,.3);caer(c2,.3);caer(c3,.3);ci.pon({o:1-io(q(t,49.2,50.2))});h1.pon({r:12+wob(t,.6,0,9),o:.9*(1-q(t,49,49.7))});h2.pon({r:-16+wob(t,.5,2,10),o:.9*(1-q(t,49,49.7))});
  const fx=mix(900,-900,q(t,45.3,49.3)),fy=wob(t,1.1,0,9)+mix(10,-50,q(t,45,50));const fr=wob(t,.9,1,.9)+1.5;av.pon({dx:fx,dy:fy,r:fr});he.pon({dx:fx-6,dy:fy,o:.7+.3*Math.sin(t*61)});
  // luz de la sala: fría al sonar la sirena; el calor crece desde el violinista
  const s=q(t,51.55,52.1),bj=1-.55*s,w=sio(q(t,54.6,59.2)),pk=s>0&&t<54?1+wob(t,11,0,.05):1;e.amb.value.set(mix(mix(.50,.26,s),.60,w),mix(mix(.54,.31,s),.52,w),mix(mix(.62,.44,s),.44,w));
  const ca=mix(mix(.5,.34,s),1,w);ow.pon({o:.55+.45*w});oc.pon({});e.luz(0,520,1010,mix(430,1150,w),mix(.52,.46,w)*pk,WARM);e.luz(1,560,560,700,(1-w)*.5*bj*pk,COLD);e.luz(2,540,1750,800,.4*w,WARM);
  sw.pon({o:w*.85});sg.pon({o:mix(.14,.26,w)*pk*q(t,49.4,50.4)});a2.u.tint.value.set(mix(1.5,1.9,w),mix(1.5,1.35,w),mix(1.5,.95,w));a1.pon({dy:0});
  ir.pon({s:.02+ei(q(t,59.1,60.75))*3.2,o:t>59.1?1:0});ir.u.rt.value=RTb.texture;ig.pon({s:.1+1.6*q(t,58.8,60.3),o:.5*sio(q(t,58.7,59.9))*(1-q(t,60.2,60.75))});du.t.value=t;du.op.value=.35+.9*w}}
// ───────── 8 El legado
{const e=E[8]=new Esc([.62,.56,.50]);
 const bg=e.capa('ink',{w:3200,hh:5000,z:-1300,ext:'jpg',sh:0,tint:[1.25,1.15,1.05]}),vi=e.capa('viog',{x:540,y:960,w:1500,z:-300}),
 cu=[-8.2,-2.8,2.8,8.2].map((a,i)=>{const br=[-16.5,-5.5,5.5,16.5][i],k=5.6,X=(u)=>u*k,Y=v=>950-(v*k-110);const l=e.tubo([[X(a*.9-.35),2600],[X(br*.98*.72),Y(60)],[X(br*.98),Y(189)]],3.2,[1,.84,.48],3);l.u.d.value=0;vi.g.add(l.me);l.me.renderOrder=-2995;return l}),
 re=e.capa('retp',{x:540,y:745,w:880,z:120,rot:-.6}),h=e.capa('haz',{x:120,y:500,w:1500,z:420,modo:3,sh:0,lit:0,tint:[.20,.145,.07],rot:150}),du=e.polvo(200,[1,.84,.5],{seed:41,s:6,vy:8});
 const rt=e.capa('ret',{x:540,y:745,w:10,z:-4000,sh:0,op:0});
 e.t=t=>{re.u.map2.value=rt.u.map.value;const a=eo(q(t,59.1,64)),f=sio(q(t,63.4,69));e.camara(0,mix(-10,0,a),mix(1150,0,a)+f*40,0,0,-300);
  cu.forEach((l,i)=>{l.u.p.value=1;l.u.op.value=(.75+.25*Math.sin(t*3+i*1.3))*(1-q(t,61.6,62.8));l.me.position.x=Math.sin(t*88+i*2)*1.6*(1-q(t,59.5,62))});
  const b=pop(t,61.7,1.25);re.pon({dy:-1900*(1-b),r:-9*(1-b)});re.u.mixv.value=sio(q(t,63.3,65.9))+1e-4;
  vi.u.tint.value.setScalar(mix(1,.34,sio(q(t,61.4,63))));vi.u.bias.value=2.4*q(t,61.6,63);h.pon({o:.8+wob(t,.5,0,.07)*(1-q(t,67,68))});e.luz(0,500,640,760,.36,WARM);e.luz(1,540,1000,900,.2*(1-q(t,61,63)),WARM);du.t.value=t;du.op.value=.8}}
// ───────── rótulos
await Promise.all(['700 100px "Cormorant Garamond"','italic 500 50px "Cormorant Garamond"','italic 600 50px "Cormorant Garamond"','400 30px "Libre Franklin"','600 30px "Libre Franklin"','700 60px "Libre Franklin"'].map(f=>document.fonts.load(f,'áA1')));
const CR='"Cormorant Garamond"',FR='"Libre Franklin"';const tx=(x,s,px,py,font,col,{al='left',ls=0,sh=.6}={})=>{x.font=font;x.textAlign=al;x.letterSpacing=ls+'px';x.fontVariantNumeric='lining-nums';x.shadowColor=`rgba(8,7,10,${sh})`;x.shadowBlur=26;x.shadowOffsetY=3;x.fillStyle=col;x.fillText(s,px,py);if(sh>.3)x.fillText(s,px,py)};
document.querySelector('canvas').style.fontFeatureSettings='"lnum"';
const IV='#f6ecd6',OR='#e0b866',TI=[];const Rt=(a,b,f)=>{const r=rotulo(f);TI.push({a,b,...r})};
const titulo=(a,b,l1,l2,c1=IV,c2=OR,y=262)=>{Rt(a,b,x=>tx(x,l1,84,y,`700 ${l1.length>15?104:124}px ${CR}`,c1,{ls:-1,sh:c1==IV?.65:0}));if(l2)Rt(a+.35,b,x=>tx(x,l2,90,y+66,`600 37px ${FR}`,c2,{sh:c1==IV?.65:0}))};
const pie=(a,b,s,c=IV)=>Rt(a,b,x=>{x.globalAlpha=.86;tx(x,s,90,1672,`400 25px ${FR}`,c,{sh:c==IV?.8:0})});
titulo(.25,8.9,'Leningrado,','');Rt(.55,8.9,x=>tx(x,'1943',84,376,`700 124px ${CR}`,OR,{ls:-1}));
titulo(11,15,'Odesa, 1908','Imperio ruso','#2a1a0e','#6b2b1c');titulo(17.7,21.2,'Piotr Stoliarski','Su maestro en Odesa');titulo(22.9,26.9,'1917','Revolución rusa');
titulo(29.9,38,'Bruselas, 1937','Primer premio, Concurso Eugène Ysaÿe');titulo(39.5,45,'1941','Segunda Guerra Mundial');
Rt(53.95,58.4,x=>{tx(x,'«Nadie se levantó',84,232,`700 104px ${CR}`,IV,{ls:-1});tx(x,'siquiera»',84,326,`700 104px ${CR}`,IV,{ls:-1})});
window.PIE=[];pie(1.6,8.8,CRED.e1);pie(11.2,14.6,'Postales de época de Odesa');pie(18,21.2,'Stoliarski: foto de archivo. Violín ilustrado');pie(23,26.8,'Fotos de archivo, Petrogrado, 1917');pie(31,38,'Fotos de referencia: Oistrakh en Berlín, 1960');pie(43.9,45.1,CRED.e6);pie(51.2,58.4,'Recreación. Oistrakh: foto de 1960. Sala: foto actual');
Rt(65.4,99,x=>tx(x,'DAVID OISTRAKH',540,1392,`700 104px ${CR}`,IV,{al:'center',ls:1}));Rt(65.9,99,x=>tx(x,'1908–1974',540,1462,`600 42px ${FR}`,OR,{al:'center',ls:2}));
Rt(66.7,99,x=>{tx(x,'«Cuando hacer música también',540,1560,`italic 600 50px ${CR}`,IV,{al:'center'});tx(x,'es una forma de resistencia»',540,1618,`italic 600 50px ${CR}`,IV,{al:'center'})});
Rt(67.6,99,x=>{x.strokeStyle=OR;x.lineWidth=2;x.beginPath();x.moveTo(500,1672);x.lineTo(580,1672);x.stroke();tx(x,'ViolínParT',540,1728,`700 50px ${CR}`,IV,{al:'center',ls:1})});
Rt(64.2,99,x=>{x.globalAlpha=.75;tx(x,'Fotografía auténtica: Dresde, 1954. Bundesarchiv, 183-23447-0001 / Braun',540,1835,`400 21px ${FR}`,IV,{al:'center'})});
await Promise.all(wait);for(const k in E)for(const o of E[k].o)o.build();
const C=[[1,0,8.95],[2,10.35,14.5],[3,17.15,21.9],[4,22.45,99],[5,28.3,38.3],[6,39.57,45.2],[7,46.72,59.1],[8,60.75,99]];
// activa y siguiente (para los planos puente)
const ini=[0,0,10.3,17.15,22.45,28.3,39.57,46.72,60.75];
window.pintar=t=>{let i=8;while(i>1&&t<ini[i])i--;const sg=i<8&&i!=4?i+1:0;const pre={1:8.9,2:12.9,3:21.1,5:38.2,6:45,7:59}[i];const B=sg&&t>=pre?E[sg]:null;E[i].t(t);if(B)B.t(t);
 for(const r of TI){const a=eo(q(t,r.a,r.a+.9)),b=1-sio(q(t,r.b,r.b+.45));r.u.rev.value=Math.min(.9999,a);r.u.op.value=t>r.a&&t<r.b+.45?b:0;r.me.position.y=-14*(1-a)+(1-b)*10;r.me.visible=r.u.op.value>0}
 pinta(E[i],B,t,{fade:sio(q(t,-.25,.35))*(1-.0*t),v:i==2?.45:.62})};
window.UI=ui;window.listo=true;

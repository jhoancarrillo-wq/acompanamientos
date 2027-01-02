import {ui,Esc,pinta,rotulo,R,T,W,H,D,wait,RTb} from './eng.js';
const c01=x=>Math.min(1,Math.max(0,x)),q=(t,a,b)=>c01((t-a)/(b-a)),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,sio=x=>.5-.5*Math.cos(Math.PI*x),eo=x=>1-Math.pow(1-x,3),ei=x=>x*x*x,mix=(a,b,x)=>a+(b-a)*x;
// asentamiento de papel: llega, se pasa un 3 % y reposa
const pop=(t,t0,d=.9)=>{const x=(t-t0)/d;return x<=0?0:1-Math.exp(-6.2*x)*Math.cos(6.4*x)};
const sube=(t,t0,d)=>({rx:-92*(1-pop(t,t0,d))});
const wob=(t,a,b,k)=>k*(Math.sin(t*a+b)+.5*Math.sin(t*a*1.73+b*2.1));
const WARM=[1,.80,.46],COLD=[.62,.80,1],LUNA=[.45,.58,.82];
await Promise.all(['700 100px "Cormorant Garamond"','italic 600 50px "Cormorant Garamond"','400 30px "Libre Franklin"','600 30px "Libre Franklin"','700 60px "Libre Franklin"'].map(f=>document.fonts.load(f,'áA1')));
const E={},CR='"Cormorant Garamond"',FR='"Libre Franklin"',TIN='#2b1c12',ROJ='#8c2a22';
function escribe(e,o,draw,ord=.2){const c=document.createElement('canvas');const r={o,u:null};r.build=()=>{const w=1000,h=Math.round(1000*o.h/o.w);c.width=w;c.height=h;const x=c.getContext('2d');x.fontVariantNumeric='lining-nums';draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.premultiplyAlpha=true;t.anisotropy=4;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;const m=e.mat({map:t});const me=new T.Mesh(new T.PlaneGeometry(o.w,o.h),m);me.frustumCulled=false;me.position.z=1;o.g.add(me);r.u=m.uniforms;r.me=me};
 r.pon=(v,op=1)=>{r.u.rev.value=Math.min(.9999,v);r.u.op.value=v>0?op:0;r.me.visible=v>0;r.me.renderOrder=o.m.renderOrder+ord};(e.esc??=[]).push(r);return r}
const lin=(s,x0,y0,font,col,al='left')=>(x,w,h)=>{x.font=font;x.fillStyle=col;x.textAlign=al;x.fillText(s,x0,y0*h)};
// el violín se despega de la hoja: se levanta hacia la cámara y se va; lado = -1 izq, 0 arriba, 1 der
const vuela=(o,t,t0,lado,base={})=>{const a=sio(q(t,t0-.35,t0+.15)),b=ei(q(t,t0+.05,t0+1.15));o.pon({...base,dz:130*a+260*b,dy:-26*a-1900*b,dx:lado*900*b,r:lado*26*b-4*a*(1-b)+(lado?0:9*b),ry:lado*-18*b,o:b<1?1:0})};
// la silueta vacía crece y se convierte en puerta; c = altura del centro del cuerpo respecto al centro de la pieza
const puerta=(o,t,a,b,smax,c,dx=0,dy=0)=>{const l=q(t,a-.45,a),g=ei(q(t,a,b));const s=mix(.985,smax,g);o.pon({s,dy:-c*(s-1)+dy*g,dx:dx*g,o:l>0?l:0})};
// ───────── 1 Gancho
{const e=E[1]=new Esc([.34,.37,.44]);
 const bg=e.capa('navy',{w:3400,hh:5200,z:-1500,ext:'jpg',sh:0,tint:[.7,.8,1]}),hz=e.capa('haz',{x:540,y:620,w:1150,z:-700,modo:3,sh:0,lit:0,tint:[.30,.27,.20],rot:180}),ho=e.capa('hue',{x:540,y:880,w:640,z:-60,rot:0,tint:[.80,.80,.82]}),
 po=e.capa('vsil',{x:540,y:880,w:392,z:-20,modo:2,sh:0}),vi=e.capa('vio',{x:540,y:880,w:392,z:0,sh:.7}),h2=e.capa('haz',{x:640,y:560,w:900,z:300,modo:3,sh:0,lit:0,tint:[.17,.13,.07],rot:188}),du=e.polvo(320,[1,.9,.62],{seed:3,s:6,vy:10});
 e.t=t=>{const a=sio(q(t,0,7.2));e.camara(mix(-46,0,a)+wob(t,.4,1,3),mix(50,0,a),mix(160,-20,a),mix(-16,0,a),mix(20,0,a),-200,mix(-.010,0,a));const on=eo(q(t,.15,1.5));ho.pon({});vuela(vi,t,5.75,0);
  e.luz(0,540,800,mix(520,760,on),.62*on,WARM);e.luz(1,520,1120,520,.34*on,[1,.9,.7]);hz.pon({o:on,r:wob(t,.4,0,1)});h2.pon({o:.8*on});puerta(po,t,6.85,7.8,9,205);du.t.value=t;du.op.value=.3+.7*on}}
// ───────── 2 Los comienzos
{const e=E[2]=new Esc([.80,.78,.74]);
 const bg=e.capa('kraft',{w:2600,hh:4200,z:-1500,ext:'jpg',sh:0}),B=[['fo1',80,860,520,-560,1],['fo2',1010,850,500,-520,1],['fo2',300,1030,430,-400,.92],['fo1',790,1040,440,-380,.94],['fo2',545,1130,480,-220,.86]].map(([n,x,y,w,z,c])=>e.capa(n,{x,y,w,z,piv:'b',tint:[c,c*.96,c*.92]})),
 ve=e.capa('kraft',{w:2600,hh:4200,z:20,ext:'jpg',sh:0}),pr=e.capa('cald',{x:500,y:870,w:760,z:130,rot:-2}),vi=e.capa('vio',{x:870,y:1150,w:205,z:270,rot:7,sh:.6}),S=[0,1,2,3,4].map(i=>e.capa(null,{x:540,y:190+i*385,w:1500,hh:392,z:800+i,modo:2,sh:0,rot:0})),du=e.polvo(160,[1,.9,.6],{seed:5,s:5});
 const a1=escribe(e,pr,(x,w,h)=>{x.textAlign='center';x.fillStyle=TIN;x.font=`700 150px ${CR}`;x.fillText('Varsovia',w/2,.25*h);x.fillStyle=ROJ;x.fillRect(200,.305*h,600,4)}),a2=escribe(e,pr,(x,w,h)=>{x.textAlign='center';x.fillStyle=ROJ;x.font=`700 300px ${CR}`;x.fillText('1933',w/2,.56*h)}),a3=escribe(e,pr,(x,w,h)=>{x.textAlign='center';x.fillStyle=TIN;x.font=`italic 600 84px ${CR}`;x.fillText('Brahms,',w*.44,.73*h);x.fillText('concierto para violín',w*.44,.82*h)});
 e.t=t=>{const a=sio(q(t,7,17));e.camara(mix(-40,24,a),mix(44,-16,a),mix(-40,120,a),mix(-14,8,a),mix(16,-6,a),-300);B.forEach((o,i)=>o.pon({...sube(t,7.3+i*.14,.9),o:t>7.3+i*.14?1:0}));const f=pop(t,10.55,1.05),g=pop(t,12.3,1);ve.pon({o:.82*sio(q(t,10.4,11.2))});pr.pon({dy:1700*(1-f),r:13*(1-f)});vi.pon({dx:800*(1-g),dy:200*(1-g),r:24*(1-g)+wob(t,.6,0,.5)});
  a1.pon(sio(q(t,11.2,12)));a2.pon(sio(q(t,11.7,12.6)));a3.pon(sio(q(t,12.5,13.7)));const w=sio(q(t,14.3,15.7));e.amb.value.set(mix(.80,.45,w),mix(.78,.48,w),mix(.74,.54,w));e.luz(0,360,560,1000,.32*(1-w),[1,.88,.64]);e.luz(1,500,880,700,.16*w,[.86,.92,1]);
  S.forEach((o,i)=>{const g=io(q(t,15.95+i*.08,16.7+i*.08)),s=i%2?1:-1;o.pon({dx:s*1650*(1-g),r:s*3*(1-g),o:g>0?1:0})});du.t.value=t;du.op.value=1-w*.6}}
// ───────── 3 El intérprete
{const e=E[3]=new Esc([.58,.60,.66]);
 const bg=e.capa('slate',{w:2600,hh:4200,z:-1100,ext:'jpg',sh:0,tint:[.85,.9,1]}),hz=e.capa('haz',{x:540,y:1100,w:1400,z:-700,modo:3,sh:0,lit:0,tint:[.36,.27,.13],rot:180}),
 W_=[['skrzypce',290,520,-5],['Geige',775,640,4],['violon',310,790,3],['violin',790,905,-4],['violín',420,1060,-2]].map(([w,x,y,r],i)=>{const o=e.capa('hoj',{x,y,w:450,hh:172,z:-60+i*40,rot:r});return{o,s:escribe(e,o,(c,ww,h)=>{c.textAlign='center';c.textBaseline='middle';c.fillStyle=i==4?ROJ:TIN;c.font=`700 205px ${CR}`;c.fillText(w,ww/2,h*.5)})}}),
 F=[0,1,2,3,4].map(i=>e.capa('filc',{x:540+(i%2?26:-26),y:[1286,1366,1470,1600,1770][i],w:[1180,1320,1500,1720,1990][i],z:40+i*100,piv:'b',sh:.35,tint:[1,.95,.9]})),P=[0,1,2,3,4].map(i=>e.capa(['aud2','pub2','aud2','pub3','aud1'][i],{x:540+(i%2?-30:30),y:[1350,1440,1550,1700,1910][i],w:[1240,1380,1560,1780,2060][i],z:41+i*100,tint:[[1.5,1.45,1.4],[1.2,1.3,1.5],[1.2,1.2,1.2],[.8,.9,1.1],[.9,.9,.9]][i]})),
 po=e.capa('hoj',{x:420,y:1060,w:450,hh:172,z:860,rot:-2,modo:2,sh:0}),du=e.polvo(240,[.85,.85,.85],{seed:12,s:6,vy:14});
 e.t=t=>{const a=sio(q(t,15.9,24.8));e.camara(mix(26,-14,a),mix(-40,24,a),mix(-20,110,a),mix(10,-4,a),mix(-16,10,a),-300,mix(.008,-.004,a));W_.forEach(({o,s},i)=>{const v=pop(t,16.5+i*.62,.8);o.pon({dy:-1500*(1-v)+wob(t,.5,i,3),r:(i%2?-20:18)*(1-v)+wob(t,.4,i*2,.5)});s.pon(1)});
  const w=sio(q(t,20.8,22));F.forEach((o,i)=>o.pon({...sube(t,20.75+i*.12,.8),o:t>20.75+i*.12?1:0}));P.forEach((o,i)=>o.pon({dy:700*(1-pop(t,21.1+i*.13,1))+wob(t,.7,i*1.7,2)}));e.luz(0,420,800,860,.34+.16*w,mix(0,1,w)>.5?WARM:[.9,.92,1]);e.luz(1,540,1350,760,.34*w,WARM);hz.pon({o:w*(1+wob(t,.5,0,.04))});
  const g=q(t,23.95,24.75),s=mix(1,15,ei(g));po.pon({s,dy:-100*g,dx:120*g,r:2*g,o:g>0?q(g,0,.12):0});du.t.value=t}}
// ───────── 4 La misión
{const e=E[4]=new Esc([.60,.55,.49]);
 const bg=e.capa('wood',{w:3000,hh:5000,z:-900,ext:'jpg',sh:0}),ma=e.capa('mapz',{x:540,y:860,w:960,z:-60,rot:-1.5}),no=e.capa('hoj2',{x:650,y:1195,w:640,z:120,rot:3}),h=e.capa('haz',{x:-150,y:900,w:1700,z:300,modo:3,sh:0,lit:0,tint:[.28,.20,.10],rot:128}),ci=e.capa('circ',{x:184,y:1014,w:60,z:860,modo:2,sh:0}),du=e.polvo(220,[1,.86,.5],{seed:9,s:6,vy:9});
 const M=JSON.parse('{"L":[805.2,287.6],"M":[114,570.1]}'),kk=ma.w/1100,X=p=>[(p[0]*1100/900-550)*kk,(525-p[1]*1051/860)*kk],mid=(a,b,u,k)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-k];const ru=e.tubo([M.L,mid(M.L,M.M,.3,62),mid(M.L,M.M,.6,66),mid(M.L,M.M,.85,30),M.M].map(X),9,[.60,.14,.11],3);ma.g.add(ru.me);ru.me.renderOrder=-560;
 const pt=(p,r,s,dx,dy,al)=>escribe(e,ma,(x,w,h)=>{const a=p[0]/900*w,b=p[1]/860*h;x.fillStyle=ROJ;x.beginPath();x.arc(a,b,r,0,7);x.fill();x.fillStyle=TIN;x.font=`600 40px ${FR}`;x.textAlign=al;x.fillText(s,a+dx,b+dy)},.6),l1=pt(M.L,14,'Londres',-26,-26,'right'),l2=pt(M.M,18,'México',-34,70,'left');
 const Q=[['«La interpretación',.30,30.95,.9],['más difícil',.46,31.85,.5],['de mi vida».',.62,32.35,.6]].map(([s,y,t0,d])=>({t0,d,r:escribe(e,no,lin(s,110,y,`italic 600 110px ${CR}`,TIN))})),fi=escribe(e,no,lin('Henryk Szeryng',112,.80,`600 44px ${FR}`,ROJ));
 e.t=t=>{const a=sio(q(t,23.8,30.5)),b=sio(q(t,30,34.5));e.camara(mix(40,-20,a)*(1-b),mix(-24,6,a)+b*8,mix(0,120,a)+b*60,mix(20,-10,a)*(1-b),mix(-12,4,a),-200,mix(.006,-.004,a));ma.pon({});l1.pon(sio(q(t,25.2,25.9)));ru.u.p.value=sio(q(t,25.9,28.4));l2.pon(sio(q(t,26.9,28.6)));
  const n=pop(t,30.6,1);no.pon({dx:1100*(1-n),r:16*(1-n)});for(const l of Q)l.r.pon(sio(q(t,l.t0,l.t0+l.d)));fi.pon(eo(q(t,32.9,33.6)),.95);e.luz(0,620,640,800,.36,WARM);e.luz(1,190,1010,320,.40*q(t,27.8,28.8)*(1+wob(t,3,0,.06)),[1,.72,.4]);h.pon({o:.9+wob(t,.6,1,.06)});
  const g=ei(q(t,33.45,34.45)),s=mix(.1,52,g);ci.pon({s,dx:80*g,dy:-20*g,o:t>33.45?1:0});du.t.value=t}}
// ───────── 5 Santa Rosa
{const e=E[5]=new Esc([.84,.80,.72]);
 const bg=e.capa('kraft',{w:2600,hh:4200,z:-1300,ext:'jpg',sh:0,tint:[1.04,1,.92]}),pi=e.capa('pica',{x:540,y:425,w:1130,z:60,piv:'t',sh:.45}),p2=e.capa('pica',{x:470,y:385,w:1200,z:-320,piv:'t',sh:.4,tint:[.72,.68,.62]}),fi=e.capa('zfi',{x:375,y:925,w:620,z:0,rot:-3}),pa=e.capa('zpa',{x:675,y:1180,w:650,z:170,rot:2.4}),
 no=e.capa(null,{x:540,y:960,w:1100,hh:2500,z:900,modo:2,sh:0,piv:'r'}),du=e.polvo(260,[1,.9,.6],{seed:25,s:6,vy:9});
 e.t=t=>{const a=sio(q(t,33.3,42.5));e.camara(mix(-34,22,a),mix(40,-20,a),mix(-50,110,a),mix(-10,6,a),mix(14,-8,a),-300,mix(-.006,.004,a));const d=pop(t,34.6,1.1),d2=pop(t,34.85,1.1);pi.pon({rx:-100*(1-d)+wob(t,1.3,0,3),r:wob(t,.7,1,.35)});p2.pon({rx:-100*(1-d2)+wob(t,1.1,2,3)});
  const f=pop(t,36.6,1),g=pop(t,37.9,1);fi.pon({dx:-1100*(1-f),r:-18*(1-f)});pa.pon({dx:1200*(1-g),r:18*(1-g)});const w=sio(q(t,34.2,36));e.luz(0,360,560,900,.34*w,[1,.86,.6]);e.luz(1,660,1160,700,.18*q(t,38,39.5),[1,.9,.7]);const c=io(q(t,41.65,42.5));no.pon({ry:-102*(1-c),o:t>41.65?1:0});du.t.value=t}}
// ───────── 6 Rubinstein
{const e=E[6]=new Esc([.50,.50,.56]);
 const bg=e.capa('navy',{w:3000,hh:5000,z:-1500,ext:'jpg',sh:0}),ca=e.capa('wood',{x:540,y:930,w:900,hh:1100,z:-420,ext:'jpg',sh:0,tint:[1.5,1.25,.95]}),gi=e.capa('glow',{x:560,y:800,w:900,z:-400,modo:3,sh:0,lit:0,tint:[.9,.58,.25]}),vi=e.capa('vio',{x:428,y:955,w:215,z:-190,rot:-3,sh:.6}),mu=e.capa('muro',{x:540,y:950,w:1400,z:0,tint:[.50,.60,.86],sh:.3}),gl=e.capa('glow',{x:540,y:940,w:1500,z:60,modo:3,sh:0,lit:0,tint:[.30,.18,.07]}),
 no=e.capa('hoj',{x:775,y:1200,w:440,z:170,rot:3}),tl=e.capa('telon',{x:200,y:960,w:760,z:800,comp:false,lit:0,tint:[.92,.78,.78]}),tr=e.capa('telon',{x:900,y:960,w:760,z:800,comp:false,lit:0,tint:[.92,.78,.78]}),du=e.polvo(200,[1,.8,.5],{seed:33,s:5,vy:8});
 const a1=escribe(e,no,lin('«Me hizo',120,.34,`italic 600 150px ${CR}`,TIN)),a2=escribe(e,no,lin('llorar».',120,.54,`italic 600 150px ${CR}`,TIN)),a3=escribe(e,no,lin('Arthur Rubinstein',124,.76,`600 50px ${FR}`,ROJ));
 e.t=t=>{const a=sio(q(t,41.5,51.4));e.camara(mix(-50,0,a),mix(44,0,a),mix(-160,300,a),mix(-12,0,a),mix(12,0,a),-300);const fl=1+wob(t,2.1,0,.018);ca.pon({});gi.pon({o:.55*fl});gl.pon({o:.75*fl});vi.pon({});mu.pon({});e.luz(0,540,900,420,.75*fl,WARM);e.luz(1,775,1200,380,.55*q(t,46.9,47.8),[1,.86,.6]);
  const n=pop(t,46.75,1);no.pon({dy:1100*(1-n),r:-14*(1-n)});a1.pon(sio(q(t,47.25,47.9)));a2.pon(sio(q(t,47.75,48.3)));a3.pon(eo(q(t,48.3,49)),.95);const A=pop(t,50.35,.95),B=pop(t,50.45,.95);tl.pon({dx:-1600*(1-Math.min(1,A)),r:5*(1-Math.min(1,A))});tr.pon({dx:1600*(1-Math.min(1,B)),r:-5*(1-Math.min(1,B))});du.t.value=t}}
// ───────── 7 Los regalos
{const e=E[7]=new Esc([.54,.48,.44]);
 const bg=e.capa('wine',{w:2600,hh:4200,z:-1200,ext:'jpg',sh:0}),HZ=[200,540,880].map((x,i)=>e.capa('haz',{x,y:600,w:620,z:-420,modo:3,sh:0,lit:0,tint:[.42,.31,.15],rot:180})),X=[200,540,880],HO=X.map((x,i)=>e.capa('hue',{x,y:820,w:318,z:-20,rot:0})),PO=X.map((x,i)=>e.capa('vsil',{x,y:820,w:194.5,z:0,modo:2,sh:0,ord:400+(i==1?5:i)})),
 VI=X.map((x,i)=>e.capa('vio',{x,y:820,w:194.5,z:10,sh:.65,tint:[[1.05,.90,.82],[1.02,1,.92],[.86,.84,.86]][i],ord:20+i})),tl=e.capa('telon',{x:200,y:960,w:760,z:800,comp:false,lit:0,tint:[.92,.78,.78]}),tr=e.capa('telon',{x:900,y:960,w:760,z:800,comp:false,lit:0,tint:[.92,.78,.78]}),ba=e.capa('bamb',{x:540,y:60,w:1500,z:620}),du=e.polvo(360,[1,.82,.46],{seed:15,s:7,vy:16});const TV=[56.45,58.6,60.2];
 e.t=t=>{const a=sio(q(t,51.4,55.5)),b=sio(q(t,55.5,61));e.camara(0,0,mix(300,50,a)-b*20,0,0,-300);const o=io(q(t,51.6,52.9)),o2=io(q(t,51.68,53));tl.pon({dx:-mix(0,760,o)});tl.g.scale.x=mix(1,.5,o);tr.pon({dx:mix(0,760,o2)});tr.g.scale.x=mix(1,.5,o2);ba.pon({dy:-560*(1-pop(t,51.9,1))});
  X.forEach((x,i)=>{const r=pop(t,52.2+i*.16,.95),B={dy:1500*(1-r)};HO[i].pon(B);if(t<TV[i]-.4)VI[i].pon(B);else vuela(VI[i],t,TV[i],i-1);HZ[i].pon({o:(.35+.65*q(t,53+i*.2,54))*(1+wob(t,.6,i,.05))*(1-.55*q(t,TV[i]+.3,TV[i]+1.2)),r:wob(t,.35,i*2,1)});puerta(PO[i],t,61.15+(i==1?0:.06),62.1,i==1?19:5,101)});
  e.luz(0,540,800,900,.42*q(t,51.8,53.2),WARM);for(const i of[0,1,2])e.luz(i+1,X[i],820,210,.30*sio(q(t,TV[i]-1.0,TV[i]-.3))*(1-q(t,TV[i]+.5,TV[i]+1.4)),[1,.86,.6]);du.t.value=t;du.op.value=q(t,51.6,52.6)}}
// ───────── 8 La respuesta y la pregunta
let cuerdas;
{const e=E[8]=new Esc([.66,.64,.62]);
 const bg=e.capa('slate',{w:2800,hh:4600,z:-1100,ext:'jpg',sh:0,tint:[1,.96,.92]}),b2=e.capa('ink',{w:3200,hh:5000,z:-1090,ext:'jpg',sh:0,tint:[1.35,1.2,1.05]}),hz=e.capa('haz',{x:540,y:640,w:1100,z:-700,modo:3,sh:0,lit:0,tint:[.34,.26,.13],rot:180}),cu=e.capa('cream',{x:540,y:1265,w:1300,hh:330,z:-120,sh:0,lit:0}),ho=e.capa('hoj',{x:540,y:790,w:880,z:20,rot:-1.6}),re=e.capa('z64',{x:540,y:880,w:740,z:40,rot:-.8}),h=e.capa('haz',{x:120,y:500,w:1500,z:420,modo:3,sh:0,lit:0,tint:[.16,.115,.055],rot:150}),du=e.polvo(240,[1,.86,.55],{seed:41,s:6,vy:8});
 const Q=[['«La posesión',.32,63.55,.85],['no es solo física».',.50,64.4,.95]].map(([s,y,t0,d])=>({t0,d,r:escribe(e,ho,lin(s,110,y,`italic 600 112px ${CR}`,TIN))})),fi=escribe(e,ho,lin('Henryk Szeryng',113,.72,`600 38px ${FR}`,ROJ));
 // cuatro cuerdas: modos de vibración distintos, dibujados como estela
 const cv=document.createElement('canvas');cv.width=1300;cv.height=330;const kt=new T.CanvasTexture(cv);kt.colorSpace=T.NoColorSpace;kt.premultiplyAlpha=true;
 cuerdas=(t,am,ap)=>{const x=cv.getContext('2d');x.clearRect(0,0,1300,330);if(ap<=0){kt.needsUpdate=true;return}for(let c=0;c<4;c++){const y=60+c*70,n=[1,2,3,2][c],A=am*[26,20,15,17][c]*(.75+.25*Math.sin(t*1.9+c*1.7)),gr=[4.4,3.6,2.9,2.2][c];x.lineWidth=gr;for(let k=-6;k<=6;k++){const f=Math.sin(k/6*Math.PI/2);x.globalAlpha=ap*(am>.02?(k==6||k==-6?.34:.13):(k==0?.8:0));x.strokeStyle='#f0c978';x.beginPath();for(let p=0;p<=1300;p+=10)x.lineTo(p,y+A*f*Math.sin(n*Math.PI*p/1300));x.stroke()}}x.globalAlpha=1;kt.needsUpdate=true};
 e.t=t=>{const a=sio(q(t,61,69)),f=sio(q(t,70.5,75.5));e.camara(mix(-14,0,a),mix(20,0,a),mix(-50,60,a)+f*40,mix(-6,0,a),0,-200,mix(-.004,0,a));const n=pop(t,62.55,1.05),v1=q(t,68.75,69.2),v2=eo(q(t,69.2,69.9));ho.pon({dy:1500*(1-n),r:12*(1-n),ry:90*ei(v1),o:v1<1?1:0});for(const l of Q)l.r.pon(v1<1?sio(q(t,l.t0,l.t0+l.d)):0);fi.pon(v1<1?eo(q(t,65.4,66.1)):0,.95);re.pon({ry:-90*(1-v2),o:v1>=1?1:0});
  cu.u.map.value=kt;const ap=q(t,65.9,66.4)*(1-sio(q(t,68.9,69.7)));cuerdas(t,eo(q(t,66.45,66.8))*(1-.45*q(t,67,69)),ap);const w=sio(q(t,68.7,69.9));b2.pon({o:w});hz.pon({o:.55+.45*w});h.pon({o:.8*w});e.amb.value.set(mix(.66,.60,w),mix(.64,.55,w),mix(.62,.49,w));e.luz(0,500,760,800,.34,[1,.90,.72]);e.luz(1,540,1265,620,.22*ap,WARM);du.t.value=t}}
// ───────── rótulos
const tx=(x,s,px,py,font,col,{al='left',ls=0,sh=.6}={})=>{x.font=font;x.textAlign=al;x.letterSpacing=ls+'px';x.fontVariantNumeric='lining-nums';x.shadowColor=`rgba(8,7,10,${sh})`;x.shadowBlur=26;x.shadowOffsetY=3;x.fillStyle=col;x.fillText(s,px,py);if(sh>.3)x.fillText(s,px,py)};
const IV='#f6ecd6',OR='#e0b866',OS='#2a1a0e',CO='#6b2b1c',TI=[];const Rt=(a,b,f)=>{const r=rotulo(f);TI.push({a,b,...r})};
const titulo=(a,b,l1,l2,c1=IV,c2=OR,y=262)=>{Rt(a,b,x=>tx(x,l1,84,y,`700 ${l1.length>15?104:124}px ${CR}`,c1,{ls:-1,sh:c1==IV?.65:0}));if(l2)Rt(a+.35,b,x=>tx(x,l2,90,y+66,`600 37px ${FR}`,c2,{sh:c1==IV?.65:0}))};
const pie=(a,b,s,c=IV,y=1672)=>Rt(a,b,x=>{x.globalAlpha=c==IV?.86:1;tx(x,s,90,y,`${c==IV?400:600} 25px ${FR}`,c,{sh:c==IV?.8:0})});
titulo(.7,5.1,'Un Stradivarius','Cremona, 1734. Lo compró en 1962');titulo(8.0,14.2,'Polonia, 1918','Debuta a los catorce años',OS,CO);titulo(17.2,20.5,'El intérprete','Del general Sikorski, gobierno en el exilio');titulo(20.95,23.7,'Más de 300 conciertos','Durante la guerra');
titulo(25.1,33.2,'Diciembre de 1942','Cuatro mil vidas en juego');titulo(36.3,39.5,'Santa Rosa, 1943','León, Guanajuato. Refugiados polacos',OS,CO);titulo(40.0,41.4,'Ciudadano mexicano','1946',OS,CO);titulo(42.9,50.1,'México, 1954','Bach, en una habitación de hotel');titulo(53.1,60.6,'Sus violines');titulo(62.35,68.4,'¿Por qué?');
pie(1.3,5.1,'Ilustración: no reproduce el instrumento real');pie(8.6,14.2,'Recreación',OS);pie(21.3,23.7,'Recreación');pie(25.6,33.2,'Recreación. Cita de Szeryng, traducida del inglés');pie(37,41.4,'Fotos de archivo: National Archives, EE. UU.',OS);pie(43.3,50.1,'Recreación. Cita: «Los Angeles Times», 1988. Traducción propia');pie(53.6,60.6,'Ilustración: no reproduce los instrumentos reales');pie(63.5,68.4,'Cita: Tully Potter, Tarisio, 2018. Traducción propia');
const et=(a,x0,l1,l2)=>{Rt(a,60.9,x=>tx(x,l1,x0,1200,`700 66px ${CR}`,IV,{al:'center'}));Rt(a+.25,60.9,x=>tx(x,l2,x0,1252,`600 34px ${FR}`,OR,{al:'center'}))};et(56.5,203,'Jerusalén','1972');et(58.65,540,'México','1974');et(60.1,877,'Alumnos','y colegas');
Rt(69.75,99,x=>{tx(x,'¿De quién',540,214,`700 118px ${CR}`,IV,{al:'center',ls:-1});tx(x,'es un violín?',540,326,`700 118px ${CR}`,OR,{al:'center',ls:-1})});
Rt(71.9,99,x=>tx(x,'HENRYK SZERYNG',540,1552,`700 98px ${CR}`,IV,{al:'center',ls:1}));Rt(72.2,99,x=>tx(x,'1918–1988',540,1618,`600 42px ${FR}`,OR,{al:'center',ls:2}));
Rt(72.7,99,x=>{x.strokeStyle=OR;x.lineWidth=2;x.beginPath();x.moveTo(500,1658);x.lineTo(580,1658);x.stroke();tx(x,'ViolínParT',540,1716,`700 50px ${CR}`,IV,{al:'center',ls:1})});Rt(70.3,99,x=>{x.globalAlpha=.75;tx(x,'Fotografía auténtica, 1964: Harry Pot, Anefo / CC BY-SA 3.0',540,1835,`400 21px ${FR}`,IV,{al:'center'})});
await Promise.all(wait);for(const k in E){for(const o of E[k].o)o.build();for(const r of E[k].esc||[])r.build()}
const ini=[0,0,7.83,17.06,24.78,34.48,42.53,51.5,62.13],pre=[0,6.35,15.9,23.9,33.4,41.6,99,60.65,99];
window.pintar=t=>{let i=8;while(i>1&&t<ini[i])i--;const B=i<8&&t>=pre[i]?E[i+1]:null;E[i].t(t);if(B)B.t(t);
 for(const r of TI){const a=eo(q(t,r.a,r.a+.9)),b=1-sio(q(t,r.b,r.b+.45));r.u.rev.value=Math.min(.9999,a);r.u.op.value=t>r.a&&t<r.b+.45?b:0;r.me.position.y=-14*(1-a)+(1-b)*10;r.me.visible=r.u.op.value>0}
 pinta(E[i],B,t,{fade:sio(q(t,-.25,.35))*(1-sio(q(t,74.6,75.05))),v:i==2||i==5?.45:.60})};
window.UI=ui;window.listo=true;

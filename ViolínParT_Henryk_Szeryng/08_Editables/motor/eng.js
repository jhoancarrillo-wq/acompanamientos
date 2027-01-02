import * as T from './three.module.js';
export const W=1080,H=1920,D=2637;
const cv=document.createElement('canvas');document.body.append(cv);
export const R=new T.WebGLRenderer({canvas:cv,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
R.setPixelRatio(1);R.setSize(W,H);R.outputColorSpace=T.LinearSRGBColorSpace;R.autoClear=false;
T.ColorManagement.enabled=false;
const mk=()=>new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,depthBuffer:false,samples:0});
export const RTa=mk(),RTb=mk();
const tl=new T.TextureLoader(),cache={};export const wait=[];
export function tex(n,ext='png'){const k=n+'.'+ext;if(cache[k])return cache[k];const t=cache[k]=new T.Texture();t.colorSpace=T.NoColorSpace;t.premultiplyAlpha=true;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;
 wait.push(new Promise((ok,no)=>{const i=new Image();i.onload=()=>{t.image=i;t.needsUpdate=true;t.w=i.width;t.h=i.height;ok()};i.onerror=()=>no('falta '+k);i.src='tex/'+k}));return t}
const white=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);white.needsUpdate=true;
const VS=`varying vec2 u;varying vec3 wp;varying float nz;uniform sampler2D dep;uniform float amt;uniform vec2 rep;
void main(){u=uv*rep;vec3 p=position;if(amt!=0.)p.z+=amt*texture2D(dep,uv).r;vec4 w=modelMatrix*vec4(p,1.);wp=w.xyz;nz=abs(normalize(mat3(modelMatrix)*vec3(0.,0.,1.)).z);gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`precision highp float;varying vec2 u;varying vec3 wp;varying float nz;uniform sampler2D map,map2,rt;uniform float op,bias,mixv,rev,cut,lit;uniform int mode;uniform vec3 tint,amb;uniform vec4 L[4];uniform vec3 C[4];
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec4 c=bias>0.?texture2D(map,u,bias):texture2D(map,u);
if(mode==1){gl_FragColor=vec4(tint,1.)*c.a*op;return;}               // sombra
if(mode==2){float a=mode==2?c.a:1.;if(rev<1.)a*=1.;gl_FragColor=vec4(texture2D(rt,gl_FragCoord.xy/vec2(${W}.,${H}.)).rgb*mix(.45,1.,nz)*a,a)*op;return;} // portal
if(mode==3){gl_FragColor=vec4(tint*c.a*op,0.);return;}               // luz aditiva
if(mixv>0.){vec4 d=texture2D(map2,u);float q=.90*(1.-u.y)+.10*(.62*n2(u*vec2(7.,3.))+.38*n2(u*40.));float m=mixv*1.16-.08;float s=smoothstep(q-.012,q+.012,m);float e=smoothstep(q-.03,q,m)*(1.-smoothstep(q,q+.012,m));c=mix(c,d,s);c.rgb=mix(c.rgb,vec3(.95,.90,.79)*c.a,e*.75);}
if(rev<1.)c*=1.-smoothstep(rev*1.25-.25,rev*1.25,u.x);
vec3 l=amb;for(int i=0;i<4;i++){vec2 d=(wp.xy-L[i].xy)/max(L[i].z,1.);l+=C[i]*L[i].w*exp(-dot(d,d));}
c.rgb*=tint*mix(vec3(1.),l,lit)*mix(.5,1.,nz);gl_FragColor=c*op;}`;
export class Esc{constructor(amb=[1,1,1]){this.s=new T.Scene();this.amb={value:new T.Vector3(...amb)};this.L={value:[0,1,2,3].map(()=>new T.Vector4(0,0,1,0))};this.C={value:[0,1,2,3].map(()=>new T.Vector3(1,1,1))};this.cam=new T.PerspectiveCamera(40,W/H,10,20000);this.cam.position.set(0,0,D)}
 luz(i,x,y,r,k,c){this.L.value[i].set(x-540,960-y,r,k);if(c)this.C.value[i].set(...c)}
 camara(x,y,z,tx=x,ty=y,tz=0,roll=0){this.cam.position.set(x,-y,D-z);this.cam.up.set(Math.sin(roll),Math.cos(roll),0);this.cam.lookAt(tx,-ty,tz)}
 mat(o){const m=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,uniforms:{map:{value:white},map2:{value:white},dep:{value:white},rt:{value:null},amt:{value:0},rep:{value:new T.Vector2(1,1)},op:{value:1},bias:{value:0},mixv:{value:0},rev:{value:1},cut:{value:0},lit:{value:1},mode:{value:0},tint:{value:new T.Vector3(1,1,1)},amb:this.amb,L:this.L,C:this.C}});for(const k in o)m.uniforms[k].value=o[k];return m}
 // x,y,w = centro y ancho en pantalla (px) con la cámara en reposo; z = profundidad
 capa(n,{x=540,y=960,w=1080,hh,z=0,rot=0,piv='c',dep=0,tint,sh=.5,ext='png',bias=0,modo=0,op=1,lit=1,comp=true,ord}={}){const t=n?tex(n,ext):null,k=comp?(D-z)/D:1,g=new T.Group();
  const o={g,n,x,y,z,k,piv,w:w*k,hh,x0:(x-540)*k,y0:(960-y)*k,rot};o.build=()=>{const ww=o.w,h=hh?hh*k:ww*t.h/t.w;o.h=h;if(piv=='t')o.y0-=h/2;const q=dep?[90,Math.round(90*h/ww)]:[1,1],ge=new T.PlaneGeometry(ww,h,...q);const px=piv=='l'?ww/2:piv=='r'?-ww/2:0,py=piv=='b'?h/2:piv=='t'?-h/2:0;ge.translate(px,py,0);
   const m=this.mat({map:t||white,mode:modo,bias,op,lit,...(dep?{dep:{}}:{})});if(dep){const d=tex(n+'_d');m.uniforms.dep.value=d;m.uniforms.amt.value=dep}if(tint)m.uniforms.tint.value=new T.Vector3(...tint);if(modo==2)m.uniforms.rt.value=RTb.texture;
   const me=new T.Mesh(ge,m);me.frustumCulled=false;const O=(ord??z)*10;me.renderOrder=O+1;o.m=me;o.u=m.uniforms;g.add(me);
   if(sh&&modo==0){const s=this.mat({map:t,mode:1,bias:4.2});s.uniforms.tint.value.set(.03,.03,.05);const gs=dep?new T.PlaneGeometry(ww,h).translate(px,py,0):ge,ms=new T.Mesh(gs,s);ms.position.set(9,-20,-4);ms.scale.set(1.012,1.012,1);ms.renderOrder=O;ms.frustumCulled=false;g.add(ms);o.s=s.uniforms;o.sm=ms;o.sh=sh;o.s.op.value=sh}
   if(piv=='b')o.yb=o.y0-h/2;o.pon({})};
  // dx,dy px · r grados · rx,ry bisagra · s escala · o opacidad
  o.pon=({dx=0,dy=0,dz=0,r=0,rx=0,ry=0,s=1,o:op2})=>{const X=piv=='l'?o.x0-o.w/2:piv=='r'?o.x0+o.w/2:o.x0,Y=piv=='b'?o.y0-o.h/2:piv=='t'?o.y0+o.h/2:o.y0;g.position.set(X+dx*k,Y-dy*k,z+dz);g.rotation.set(rx*Math.PI/180,ry*Math.PI/180,-(rot+r)*Math.PI/180,'ZXY');g.scale.set(s,s,1);if(op2!==undefined){o.u.op.value=op2;if(o.s)o.s.op.value=op2*o.sh}g.visible=op2===undefined||op2>.002;if(o.sm){const l=1+Math.abs(dz)/160+Math.abs(Math.sin(rx*Math.PI/180))*2;o.sm.position.set(9*l,-20*l,-4)}};
  this.s.add(g);(this.o??=[]).push(o);return o}
 polvo(n,c,{z0=-400,z1=900,s=7,seed=1,vy=14}={}){let q=seed*7919;const r=()=>(q=(q*16807)%2147483647)/2147483647;const a=new Float32Array(n*3),b=new Float32Array(n);for(let i=0;i<n;i++){a.set([(r()-.5)*1900,(r()-.5)*2600,z0+r()*(z1-z0)],i*3);b[i]=r()}const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(a,3));ge.setAttribute('k',new T.BufferAttribute(b,1));
  const m=new T.ShaderMaterial({transparent:true,depthTest:false,blending:T.AdditiveBlending,uniforms:{t:{value:0},c:{value:new T.Vector3(...c)},op:{value:1},L:this.L,C:this.C,s:{value:s},vy:{value:vy}},vertexShader:`attribute float k;uniform float t,s,vy;uniform vec4 L[4];varying float b;varying float f;void main(){vec3 p=position;p.x+=sin(t*(.25+k*.4)+k*40.)*45.+t*9.*(k-.3);p.y=mod(p.y-t*vy*(.4+k)+1300.,2600.)-1300.;p.y+=cos(t*.5+k*60.)*16.;b=.12;for(int i=0;i<4;i++){vec2 d=(p.xy-L[i].xy)/max(L[i].z,1.);b+=L[i].w*exp(-dot(d,d));}b*=.35+.65*k;vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;f=clamp(abs(p.z)/900.,0.,1.);gl_PointSize=s*(.5+k)*(1.+f*2.5)*${D}./-v.z;b/=1.+f*3.;}`,fragmentShader:`uniform vec3 c;uniform float op;varying float b,f;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*b*op*smoothstep(1.,mix(.35,.0,f),d),1.);}`});
  const p=new T.Points(ge,m);p.frustumCulled=false;p.renderOrder=6500;this.s.add(p);return m.uniforms}
 tubo(pts,w,c,z=0){ // línea que se dibuja: pts en px de pantalla locales
  const cr=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],p[1],0))),N=300,v=[],uv=[],ix=[];let L=cr.getLength(),acc=0,pp=null;for(let i=0;i<=N;i++){const p=cr.getPointAt(i/N),t=cr.getTangentAt(i/N);for(const s of[1,-1]){v.push(p.x-t.y*s*w/2,p.y+t.x*s*w/2,0);uv.push(i/N,s)}if(i<N)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setAttribute('uv',new T.Float32BufferAttribute(uv,2));ge.setIndex(ix);
  const m=new T.ShaderMaterial({transparent:true,depthTest:false,side:T.DoubleSide,uniforms:{p:{value:0},c:{value:new T.Vector3(...c)},d:{value:L/46},op:{value:1}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;uniform float p,d,op;uniform vec3 c;void main(){float a=step(u.x,p)*(d>0.?step(.34,fract(u.x*d)):1.)*(1.-smoothstep(.8,1.,abs(u.y)));gl_FragColor=vec4(c,a*op);}`});
  const me=new T.Mesh(ge,m);me.frustumCulled=false;me.position.z=z;return {me,u:m.uniforms,at:q=>cr.getPointAt(q)}}
}
// rótulos
export const ui=new T.Scene();export const uicam=new T.OrthographicCamera(0,W,H,0,-1,1);const UE=new Esc();
export function rotulo(draw){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');draw(x);const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.premultiplyAlpha=true;t.generateMipmaps=false;t.minFilter=T.LinearFilter;const m=UE.mat({map:t,lit:0,op:0});const me=new T.Mesh(new T.PlaneGeometry(W,H).translate(W/2,H/2,0),m);me.frustumCulled=false;ui.add(me);return{me,u:m.uniforms}}
// acabado: grano, viñeta, respiración de luz
const ps=new T.Scene(),pc=new T.OrthographicCamera(-1,1,1,-1,0,1);
const pm=new T.ShaderMaterial({depthTest:false,uniforms:{a:{value:RTa.texture},t:{value:0},v:{value:.62},fr:{value:0},fade:{value:1}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`precision highp float;varying vec2 u;uniform sampler2D a;uniform float t,v,fr,fade;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 c=texture2D(a,u).rgb;vec2 q=(u-.5)*vec2(.92,1.);float d=dot(q,q);vec2 o=(u-.5)*.0011;c.r=texture2D(a,u+o).r;c.b=texture2D(a,u-o).b;c*=1.-v*smoothstep(.10,.50,d);{float m=max(c.r,max(c.g,c.b));float k=.62;float y=m<k?m:k+(1.-k)*(1.-exp(-(m-k)/(1.-k)*1.15));float lu=dot(c,vec3(.3,.59,.11));c*=y/max(m,1e-4);float l2=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l2),.10+.28*smoothstep(.6,1.5,m));}float l=dot(c,vec3(.3,.6,.1));vec2 g=floor(u*vec2(${W}.,${H}.)/1.5);float n=h(g+fr*17.13)+h(g*1.7+fr*9.7)-1.;c+=n*.052*(1.-.55*l);c=mix(c,c*c*(3.-2.*c),.18);gl_FragColor=vec4(c*fade,1.);}`});
ps.add(new T.Mesh(new T.PlaneGeometry(2,2),pm));
export function pinta(act,sig,t,{v=.62,fade=1}={}){R.setClearColor(0,1);if(sig){R.setRenderTarget(RTb);R.clear();R.render(sig.s,sig.cam)}R.setRenderTarget(RTa);R.clear();R.render(act.s,act.cam);R.setRenderTarget(null);pm.uniforms.t.value=t;pm.uniforms.fr.value=Math.round(t*30)%97;pm.uniforms.v.value=v;pm.uniforms.fade.value=fade;R.render(ps,pc);R.render(ui,uicam)}
export {T};

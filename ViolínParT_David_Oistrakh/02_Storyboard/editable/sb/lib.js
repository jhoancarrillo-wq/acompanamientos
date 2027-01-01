// Utilidades de collage en papel. Lienzo 1080x1920.
const W=1080,H=1920;let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const NS='http://www.w3.org/2000/svg';
// contorno rasgado alrededor de un rectángulo
function torn(x,y,w,h,j=9,step=26,s=1){seed=s*7919+13;let p=[];const e=(x0,y0,x1,y1)=>{const n=Math.max(2,Math.round(Math.hypot(x1-x0,y1-y0)/step));const nx=-(y1-y0)/Math.hypot(x1-x0,y1-y0),ny=(x1-x0)/Math.hypot(x1-x0,y1-y0);for(let i=0;i<n;i++){const t=i/n,d=(R()-.5)*2*j;p.push([(x0+(x1-x0)*t+nx*d).toFixed(1),(y0+(y1-y0)*t+ny*d).toFixed(1)])}};e(x,y,x+w,y);e(x+w,y,x+w,y+h);e(x+w,y+h,x,y+h);e(x,y+h,x,y);return 'M'+p.map(a=>a.join(' ')).join('L')+'Z'}
let uid=0;
// foto rasgada con borde de papel claro
function foto(src,x,y,w,h,{j=8,rot=0,s=1,fx='sep',pos='xMidYMid',edge=13,z=1,dx=0,dy=0}={}){const id='c'+(++uid);return `<g transform="rotate(${rot} ${x+w/2} ${y+h/2})" filter="url(#sh)"><path d="${torn(x-edge,y-edge,w+2*edge,h+2*edge,j+3,22,s+3)}" fill="#efe6d0"/><clipPath id="${id}"><path d="${torn(x,y,w,h,j,24,s)}"/></clipPath><g clip-path="url(#${id})"><image href="${src}" x="${x+dx-(z-1)*w/2}" y="${y+dy-(z-1)*h/2}" width="${w*z}" height="${h*z}" preserveAspectRatio="${pos} slice" filter="url(#${fx})"/></g></g>`}
function papel(d,fill,sh='sh'){return `<path d="${d}" fill="${fill}" filter="url(#${sh})"/>`}
// violín de frente; cuerpo 355 mm, longitud total 590 mm, diapasón 270, cuerda 328: unidades = mm
function violin(tr,{wood='#8a4b22',dark='#3c1e0e'}={}){
 const half='M0 0C14 0 20 2 32 5C64 11 84 32 84 62C84 86 74 97 73 106C72 112 76 116 81 119C69 121 56 136 56 163C56 190 69 211 90 216C86 220 87 226 92 235C100 249 104 262 104 281C104 328 62 355 0 355';
 const f='M0 -36C7 -40 11 -32 6 -27C-1 -20 2 -8 2 0C2 10 8 22 2 32C-2 40 -12 36 -9 29C-6 24 -1 27 -2 31';
 const st=[-8.2,-2.8,2.8,8.2],br=[-16.5,-5.5,5.5,16.5];
 return `<g transform="${tr}"><g>
 <path d="${half}" fill="${wood}"/><path d="${half}" fill="${wood}" transform="scale(-1 1)"/>
 <path d="${half}" fill="url(#vg)"/><path d="${half}" fill="url(#vg)" transform="scale(-1 1)"/>
 <g fill="none" stroke="${dark}" stroke-width="1.3"><path d="${half}" transform="translate(0 4.5) scale(.955 .975)"/><path d="${half}" transform="translate(0 4.5) scale(-.955 .975)"/></g>
 <g fill="none" stroke="#1d0d05" stroke-width="4.2" stroke-linecap="round"><path d="${f}" transform="translate(37 193) rotate(-13) scale(1 1.02)"/><path d="${f}" transform="translate(-37 193) rotate(13) scale(-1 1.02)"/></g>
 <path d="M-12 -130L12 -130L21 140L-21 140Z" fill="#15100d"/><path d="M-12 -133h24v4h-24z" fill="#e8dcc0"/>
 <path d="M-12 -133C-13 -160 -10 -190 -9 -205C-16 -216 -12 -232 0 -235C12 -232 16 -216 9 -205C10 -190 13 -160 12 -133Z" fill="${wood}"/><path d="M-6 -140L-5 -195L5 -195L6 -140Z" fill="#241108"/>
 <circle cx="0" cy="-220" r="8" fill="none" stroke="${dark}" stroke-width="2"/><circle cx="0" cy="-220" r="2.6" fill="${dark}"/>
 ${[[-1,-150],[1,-160],[-1,-178],[1,-188]].map(([d,y])=>`<path d="M${d*9} ${y}h${d*16}" stroke="#15100d" stroke-width="4.5"/><ellipse cx="${d*29}" cy="${y}" rx="6" ry="7" fill="#15100d"/>`).join('')}
 <path d="M-20 246L20 246L11 342Q0 350 -11 342Z" fill="#15100d"/><path d="M-4 342h8v14h-8z" fill="#15100d"/>
 <path d="M-20.5 199L-17 189Q0 184 17 189L20.5 199L13 199L9 195L-9 195L-13 199Z" fill="#d8b074" stroke="${dark}" stroke-width=".8"/>
 ${st.map((a,i)=>`<path d="M${a*.9} -131L${br[i]*.98} 189L${br[i]*.8} 250" fill="none" stroke="#e9e2d0" stroke-width="${1.7-i*.28}"/>`).join('')}
 </g></g>`}
const defs=`<defs>
<filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="6" dy="16" stdDeviation="14" flood-color="#0b0a0c" flood-opacity=".55"/></filter>
<filter id="sh2" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="3" dy="7" stdDeviation="6" flood-color="#0b0a0c" flood-opacity=".5"/></filter>
<filter id="sep" color-interpolation-filters="sRGB"><feColorMatrix values=".33 .5 .17 0 0 .33 .5 .17 0 0 .33 .5 .17 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues=".10 .58 .97"/><feFuncG type="table" tableValues=".075 .47 .90"/><feFuncB type="table" tableValues=".06 .32 .74"/></feComponentTransfer></filter>
<filter id="cold" color-interpolation-filters="sRGB"><feColorMatrix values=".33 .5 .17 0 0 .33 .5 .17 0 0 .33 .5 .17 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues=".035 .34 .78"/><feFuncG type="table" tableValues=".055 .41 .83"/><feFuncB type="table" tableValues=".10 .50 .87"/></feComponentTransfer></filter>
<filter id="night" color-interpolation-filters="sRGB"><feColorMatrix values=".33 .5 .17 0 0 .33 .5 .17 0 0 .33 .5 .17 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues=".02 .11 .22"/><feFuncG type="table" tableValues=".03 .16 .30"/><feFuncB type="table" tableValues=".06 .25 .41"/></feComponentTransfer></filter><filter id="warm" color-interpolation-filters="sRGB"><feColorMatrix values=".33 .5 .17 0 0 .33 .5 .17 0 0 .33 .5 .17 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues=".07 .72 1"/><feFuncG type="table" tableValues=".045 .50 .91"/><feFuncB type="table" tableValues=".04 .27 .68"/></feComponentTransfer></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 .9 0 0 0 -.28"/></filter>
<filter id="fib" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .05" numOctaves="4" seed="9"/><feColorMatrix values="0 0 0 0 .25 0 0 0 0 .17 0 0 0 0 .08 .9 0 0 0 -.36"/></filter>
<filter id="blur"><feGaussianBlur stdDeviation="26"/></filter><filter id="b8"><feGaussianBlur stdDeviation="7"/></filter>
<radialGradient id="vin" cx=".5" cy=".46" r=".75"><stop offset=".5" stop-color="#0a0910" stop-opacity="0"/><stop offset="1" stop-color="#0a0910" stop-opacity=".78"/></radialGradient>
<linearGradient id="beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#eef3f2" stop-opacity=".62"/><stop offset="1" stop-color="#eef3f2" stop-opacity="0"/></linearGradient>
<radialGradient id="spot"><stop offset="0" stop-color="#ffd98e" stop-opacity=".85"/><stop offset="1" stop-color="#ffd98e" stop-opacity="0"/></radialGradient>
<linearGradient id="vg" x1="0" x2="1"><stop offset="0" stop-color="#e0a050" stop-opacity=".55"/><stop offset="1" stop-color="#2a1006" stop-opacity=".5"/></linearGradient>
<linearGradient id="foot" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0a0910" stop-opacity="0"/><stop offset="1" stop-color="#0a0910" stop-opacity=".85"/></linearGradient>
</defs>`;
function pent(x,y,w,n=1,c='#3a2c1e'){let o='';for(let k=0;k<n;k++)for(let i=0;i<5;i++)o+=`<path d="M${x} ${y+k*120+i*12}h${w}" stroke="${c}" stroke-width="1.6" opacity=".75"/>`;return o}
function frame(bg,body,{title='',sub='',ty=1500,tc='#f4ead2',tag='',vin=1}={}){return `<svg xmlns="${NS}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defs}<rect width="${W}" height="${H}" fill="${bg}"/><rect width="${W}" height="${H}" filter="url(#fib)" opacity=".55"/>${body}${vin?`<rect width="${W}" height="${H}" fill="url(#vin)"/>`:''}<rect width="${W}" height="${H}" filter="url(#grain)" opacity=".16" style="mix-blend-mode:overlay"/>${title?`<text x="90" y="${ty}" font-family="Cormorant Garamond" font-weight="700" font-size="${title.length>17?96:118}" fill="${tc}" letter-spacing="-1" style="font-feature-settings:'lnum'">${title}</text>`:''}${sub?`<text x="94" y="${ty+62}" font-family="Libre Franklin" font-size="35" fill="${tc}">${sub}</text>`:''}${tag?`<text x="${W-50}" y="${H-46}" text-anchor="end" font-family="Libre Franklin" font-size="23" fill="#f4ead2" opacity=".8">${tag}</text>`:''}</svg>`}

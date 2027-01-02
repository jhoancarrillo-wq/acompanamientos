const {chromium}=require('playwright'),fs=require('fs');const mp=JSON.parse(fs.readFileSync('sze/mapa.json'));
// papel picado: cinco banderas con calados geométricos y florales
const flag=(x,c)=>{let h='';const Z=(d)=>h+=d;const ci=(a,b,r)=>`M${a-r} ${b}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 -${2*r} 0z`;const ro=(a,b,r)=>`M${a} ${b-r}l${r*.62} ${r}l-${r*.62} ${r}l-${r*.62} -${r}z`;
 const m=x+120;for(let k=0;k<8;k++){const t=k*Math.PI/4;Z(ci(m+Math.cos(t)*46,170+Math.sin(t)*46,15))}Z(ci(m,170,19));for(let k=0;k<7;k++)Z(ro(x+30+k*30,62,13));for(let k=0;k<5;k++)Z(ro(x+40+k*40,270,17));Z(ci(x+38,125,9)+ci(x+202,125,9)+ci(x+38,215,9)+ci(x+202,215,9));
 return `<path fill-rule="evenodd" fill="${c}" d="M${x} 24H${x+240}V318q-20 34 -40 0q-20 34 -40 0q-20 34 -40 0q-20 34 -40 0q-20 34 -40 0q-20 34 -40 0z${h}"/>`};
const A={land:[1100,1051,`<svg viewBox="0 0 900 860" width="1100" height="1051"><path d="${mp.d}" fill="#000"/></svg>`],
pica:[1300,370,`<svg width="1300" height="370"><path d="M0 20Q650 40 1300 20" stroke="#3a281a" stroke-width="5" fill="none"/>${['#b4573a','#d9a441','#efe3c6','#5d7a6a','#b4573a'].map((c,i)=>flag(18+i*256,c)).join('')}</svg>`]};
(async()=>{const b=await chromium.launch();const p=await b.newPage();for(const k in A){const [w,h,s]=A[k];await p.setViewportSize({width:w,height:h});await p.setContent(`<body style="margin:0">${s}`);await p.screenshot({path:`sze/${k}.png`,omitBackground:true})}await b.close()})()

const I=k=>'../img/'+(M[k]||k);
const torre=(x,w,h,c)=>{const t=1920-h;let o=papel(`M${x} 1930V${t}l${w*.12} -58h${w*.2}v-46h26v46h${w*.34}l${w*.12} 58V1930Z`.replace(/l(\S+) 58V/,`L${x+w} ${t}V`),c,'sh2')+`<path d="M${x-6} ${t}h${w+12}v13h${-w-12}z" fill="${c}"/>`;for(let r=0;r<Math.floor((h-190)/118);r++)for(let k=0;k<Math.floor((w-20)/58);k++)o+=`<path d="M${x+24+k*58} ${t+40+r*118}h22v58h-22z" fill="#05070c" opacity=".7"/><path d="M${x+19+k*58} ${t+34+r*118}h32v5h-32z" fill="#000" opacity=".3"/>`;return o};
const haz=(x,a,l=1500,w=150)=>`<path transform="translate(${x} 1420) rotate(${a})" d="M-9 0L${-w} ${-l}L${w} ${-l}L9 0Z" fill="url(#beam)" filter="url(#b8)"/>`;
const sil=(x,y,s,c='#0b0a0e')=>`<image href="sil.png" x="${x}" y="${y}" height="${s}" width="${s*SILR}"/>`;
const E=[];
// 1
E.push(()=>frame('#131b28',
 `<image href="${I('BALLOON')}" x="-20" y="-30" width="1120" height="1711" preserveAspectRatio="xMidYMid slice" filter="url(#night)"/>`+`<g style="mix-blend-mode:screen" opacity=".8">${haz(120,14)}${haz(960,-27)}</g>`+
 torre(-60,250,560,'#151e2c')+torre(880,280,610,'#151e2c')+
 `<ellipse cx="560" cy="1330" rx="380" ry="560" fill="url(#spot)"/>`+`<g filter="url(#sh)">${sil(560-900*SILR/2,850,900)}</g>`+
 papel(torn(-30,1715,1140,260,12,30,4),'#0a0e16'),{title:'Leningrado, 1943',ty:470,tag:'Recreación sobre foto de Leningrado, 1942'}));
// 2
E.push(()=>frame('#b79c6c',
 foto('od2.png',170,420,900,400,{rot:2.5,s:12,edge:18})+foto('od1.png',-30,760,1140,620,{rot:-2,s:11,edge:22})+
 `<g filter="url(#sh)" transform="translate(600 120)"><rect x="90" y="1130" width="330" height="500" fill="#4b3320"/><rect x="118" y="1160" width="274" height="440" fill="#ffd58a"/><path d="M118 1160h100q-10 220 -60 440h-40zM392 1160h-100q10 220 60 440h40z" fill="#7d2f24" opacity=".85"/><path d="M255 1160v440M118 1370h274" stroke="#4b3320" stroke-width="12"/></g><ellipse cx="855" cy="1510" rx="330" ry="360" fill="url(#spot)" opacity=".55"/>`,
 {title:'Odesa, 1908',sub:'Imperio ruso',ty:290,tc:'#2a1a0e',tag:'Postales de época'}));
// 3
E.push(()=>frame('#5d4128',
 papel(torn(-30,-30,1140,1500,8,40,3),'#8a6640')+foto('st.png',120,470,440,472,{rot:-3,s:21,edge:22})+
 `<g filter="url(#sh)" transform="rotate(4 740 1220)"><rect x="470" y="960" width="520" height="640" fill="#efe3c6"/>${pent(505,1020,450,5)}</g>`+
 `<g filter="url(#sh)">${violin('translate(330 1290) rotate(-24) scale(1.25)')}</g><g filter="url(#sh2)" transform="translate(470 1330) rotate(-38) scale(1.25)"><path d="M-372 0C-200 9 120 9 352 -3L372 -13L377 -1L366 9L350 5C120 15 -200 13 -372 5Z" fill="#4a1f0d"/><path d="M-350 4h46v15h-46q-7 -7 0 -15z" fill="#120d0b"/><path d="M-304 17L366 9" stroke="#efe9da" stroke-width="3.4"/><path d="M-378 0h14v6h-14z" fill="#cfcac0"/></g>`+
 `<path d="M-20 -20H420L-20 900Z" fill="#ffd98e" opacity=".18" filter="url(#b8)"/>`,
 {title:'Piotr Stoliarski',sub:'Su maestro, en Odesa',ty:300,tag:'Foto de archivo · violín ilustrado'}));
// 4
E.push(()=>frame('#4c463d',
 foto(I('PETRO1'),-30,420,1140,720,{s:31,j:14,edge:22,rot:1})+foto('pe2.png',40,1040,820,560,{s:32,j:12,rot:-3,edge:20})+
 `<g transform="rotate(7 840 1270)">${papel(torn(640,960,380,560,9,24,33),'#e6d9bb')}${[...Array(17)].map((_,i)=>`<path d="M670 ${1120+i*21}h${i%5==4?150:320}" stroke="#4a3c2c" stroke-width="4" opacity=".55"/>`).join('')}<path d="M670 1000h320M670 1030h320M670 1085h230" stroke="#2b2118" stroke-width="13"/></g>`+
 papel('M-20 1590L1100 1500V1560L-20 1660Z','#8c2f26'),
 {title:'Revolución rusa',sub:'1917',ty:290,tag:'Fotos de archivo, Petrogrado 1917'}));
// 5
E.push(()=>frame('#2b160f',
 foto('orq.png',-20,430,1120,717,{fx:'warm',s:41,j:10,edge:18})+
 `<path d="M-30 -30H1110V470Q820 560 540 470Q260 560 -30 470Z" fill="#6d2019" filter="url(#sh)"/><path d="M-30 300Q120 1000 -30 1920V300M1110 300Q960 1000 1110 1920V300" fill="#6d2019"/><path d="M-30 300H90Q190 1100 40 1950H-30ZM1110 300H990Q890 1100 1040 1950H1110Z" fill="#7d281f" filter="url(#sh)"/>`+
 `<ellipse cx="540" cy="1260" rx="480" ry="560" fill="url(#spot)"/>`+foto('sal.png',350,900,390,690,{fx:'warm',s:42,edge:17,rot:-2})+
 papel(torn(-30,1620,1140,330,8,30,44),'#3a1d12'),
 {title:'Bruselas, 1937',sub:'Primer premio, Concurso Eugène Ysaÿe',ty:255,tag:'Fotos de referencia: Berlín, 1960'}));
// 6
E.push(()=>frame('#18202c',
 foto('map.png',-20,430,1120,804,{fx:'cold',s:51,j:12,edge:20,rot:-1})+'<path d="M186 1078C300 1010 380 990 430 960S590 830 620 754S650 590 644 535" stroke="#b5382b" stroke-width="15" fill="none" stroke-dasharray="42 17"/><circle cx="643" cy="512" r="20" fill="#b5382b" stroke="#f4ead2" stroke-width="5"/><text x="676" y="527" font-family="Libre Franklin" font-weight="700" font-size="38" fill="#10161f" stroke="#c9d6e0" stroke-width="9" paint-order="stroke">Leningrado</text>'+foto(I('RUIN'),40,1090,540,560,{fx:'cold',s:52,j:12,rot:-4,edge:17})+foto(I('ALTAVOZ'),540,1010,490,700,{fx:'cold',s:53,j:10,rot:3,edge:17})+
 ``,
 {title:'1941',sub:'Segunda Guerra Mundial',ty:300,tag:'Leningrado, 1942 y 1943. Mapa: USMA'}));
// 7
E.push(()=>frame('#141922',
 foto(I('SALA'),-20,430,1120,800,{pos:'xMinYMid',fx:'cold',s:61,j:8,edge:14})+`<ellipse cx="520" cy="1180" rx="560" ry="720" fill="url(#spot)"/>`+
 `<g filter="url(#sh)"><image href="oi.png" x="${520-1010*OIR/2}" y="690" height="1010" width="${1010*OIR}" filter="url(#warm)"/></g>`+
 [...Array(8)].map((_,i)=>{const x=50+i*140,y=1705+(i*37%3)*26;return `<path d="M${x-82} 1940Q${x-80} ${y+62} ${x-30} ${y+40}V${y+16}Q${x-50} ${y-54} ${x} ${y-56}Q${x+50} ${y-54} ${x+30} ${y+16}V${y+40}Q${x+80} ${y+62} ${x+82} 1940Z" fill="#07090e"/>`}).join('')+`<rect y="1530" width="1080" height="390" fill="url(#foot)"/>`,
 {title:'«Nadie se levantó<tspan x="90" dy="92">siquiera»</tspan>',ty:260,tag:'Figura: foto de 1960. Sala: foto actual'}));
// 8
E.push(()=>frame('#1a1410',
 foto('ret.png',110,200,860,960,{fx:'sep',s:71,j:9,edge:24})+
 [-22,-8,8,22].map((d,i)=>`<path d="M${540+d*2.2} 1210L${540+d*7} 1930" stroke="#d9b56c" stroke-width="${6-i}" opacity=".0"/>`).join('')+
 `<rect y="1180" width="1080" height="740" fill="url(#foot)"/><text x="540" y="1440" text-anchor="middle" font-family="Cormorant Garamond" font-weight="700" font-size="102" fill="#f4ead2">DAVID OISTRAKH</text><text x="540" y="1515" text-anchor="middle" font-family="Libre Franklin" font-size="44" fill="#d9b56c">1908–1974</text><text x="540" y="1625" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="50" fill="#f4ead2">«Cuando hacer música también</text><text x="540" y="1683" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="50" fill="#f4ead2">es una forma de resistencia».</text><text x="540" y="1800" text-anchor="middle" font-family="Libre Franklin" font-weight="600" font-size="32" fill="#f4ead2">ViolínParT</text>`,{vin:0}));

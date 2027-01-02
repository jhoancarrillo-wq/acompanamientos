{
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const NOTAS=['',
'Una fotografía, dos llaves y ninguna puerta de registro. El acceso ya es una bienvenida.',
'Una portada de revista: su foto, los días juntos y lo próximo que los espera. El resto aparece al deslizar.',
'Siete ilustraciones en lugar de una lista de tareas. Nada está «atrasado»: está por imaginar.',
'Cada propuesta es un boleto. Un corazón basta para decir que sí, y «Ya lo vivimos» lanza la celebración.',
'Los días vividos guardan su fotografía. Los que vienen llevan un signo dibujado.',
'Un muro rosa con polaroids, cinta y una tira de negativos para elegir lo mejor de cada mes.',
'El libro del mes en un nicho y los leídos en la balda. Dos hebras muestran por dónde va cada uno.',
'Una sola pregunta por pantalla. Las respuestas son privadas hasta que su autor decide compartirlas.',
'La portada es el destino. Debajo, el ahorro, los días y la ruta. Lisboa queda sin fecha, como un sueño.',
'Un sobre con lacre que se abre al tocarlo. Es el único lugar con letra manuscrita.',
'Cada sueño es un astro. Los más deseados brillan más grandes.',
'Ochenta y cinco astros, uno por cada momento. Celebra lo vivido, sin comparar ni restar.'];
const tel=(n,c='')=>`<div class="tel"><div class="esc">${pantalla(n,c)}</div></div>`;
const escala=()=>$$('.tel').forEach(t=>{const w=t.clientWidth;if(w)t.firstElementChild.style.transform=`scale(${w/390})`});

$('#marca').innerHTML=marca(84,'#FBF1E6');
$('#trio').innerHTML=tel(6)+tel(2)+tel(10);
$('#doce').innerHTML=NOMBRES.slice(1).map((t,i)=>`<li><div class="tel"><div class="esc" inert>${pantalla(i+1)}</div><button class="abrir" data-abre="${i+1}" aria-label="Abrir ${t}"></button></div><h3>${i+1}. ${t}</h3><p>${NOTAS[i+1]}</p></li>`).join('');
$('#dos').innerHTML=tel(2,'osc')+tel(5,'osc');
$$('.trio [data-sobre],.doce [data-sobre]').forEach(x=>x.classList.add('abierta'));

/* sistema de diseño */
const gr=(t,d,c)=>`<div class="gr"><div><h3 class="t">${t}</h3><p>${d}</p></div><div>${c}</div></div>`;
const PAL=[['Marfil','#F6F0E7','fondo','#321C1E'],['Borgoña','#722F37','acción y acento','#FBF5EC'],['Rosa empolvado','#D6A3A9','afecto, recuerdos','#321C1E'],['Terracota','#B97860','viajes, calidez','#2A1216'],['Dorado suave','#BBA16A','celebración','#2A1216']];
const DER=[['Papel','#FDFAF4'],['Arena','#EBDFD0'],['Vino','#4A1C23'],['Noche','#1E1014'],['Tinta (texto)','#321C1E'],['Tinta suave','#6B504C'],['Terracota hondo','#874B37'],['Dorado hondo','#6F5A29']];
$('#piezas').innerHTML=
gr('Color','Los cinco tonos pedidos mandan. Terracota y dorado no alcanzan contraste como texto sobre marfil, así que tienen una versión más honda para leer.',
`<div class="pal">${PAL.map(([n,h,u,c])=>`<div style="background:${h};color:${c}${n=='Marfil'?';box-shadow:inset 0 0 0 1px #DCCBBB':''}"><b>${n}</b><span>${h}<br>${u}</span></div>`).join('')}</div><div class="der">${DER.map(([n,h])=>`<span><i style="background:${h}"></i>${n} ${h}</span>`).join('')}</div>`)+
gr('Tipografía','Tres voces con papeles fijos. La manuscrita vive solo en cartas y dedicatorias.',
`<div class="tip"><div style="font:500 clamp(44px,6vw,68px)/1 var(--titulo);letter-spacing:-.01em">Algún día, juntos<small>Cormorant Garamond, títulos y cifras. 40 a 60 px en pantalla, 20 a 27 px en subtítulos.</small></div><div style="font:400 17px/1.55 var(--texto)">Faltan 68 días para nuestro segundo aniversario.<small>Inter, textos funcionales. 15 px de base, 13 px como mínimo fuera de la barra de navegación.</small></div><div style="font:400 31px/1.3 var(--mano);color:var(--borgona)">Hoy no pasó nada extraordinario<small>La Belle Aurore, cartas y dedicatorias.</small></div></div>`)+
gr('El hilo','Nuestra barra de progreso. Lo recorrido se trenza, lo que viene queda en claro. En lectura, cada persona tiene su hebra.',
`<div class="scrx" style="display:grid;gap:22px;max-width:560px"><div>${hilo(2/7,9)}<p style="font-size:14px;color:var(--tinta-2)">Dos experiencias vividas este mes</p></div><div style="--ha:#BBA16A;--hb:#722F37">${hilo(403/620,13)}<p style="font-size:14px;color:var(--tinta-2)">Ahorro para la playa</p></div><div><div class="hebra" style="--hc:#D6A3A9;--p:61%"><span>Lucía</span><span class="l"><i></i></span><b>142</b></div><div class="hebra" style="--hc:#B97860;--p:51%"><span>Andrés</span><span class="l"><i></i></span><b>118</b></div></div></div>`)+
gr('Botones','Altura mínima de 44 px. Una sola acción principal por pantalla.',
`<div class="fx"><button class="b">Entrar</button><button class="b suave">Reflexiones</button><button class="b linea">Añadir una nota</button><button class="b texto">Proponer otra</button><button class="b" disabled>Guardando…</button></div><div class="fx" style="margin-top:18px"><button class="red" aria-label="Añadir" style="background:var(--borgona);color:#FFF4E8">${ic('mas')}</button><button class="red" aria-label="Filtrar">${ic('filtro')}</button><button class="red" aria-label="Avisar">${ic('campana')}</button><button class="voto" data-toggle aria-pressed="true" aria-label="Me gusta">${ic('corazon')}</button><button class="voto" data-toggle aria-pressed="false" aria-label="Me gusta también">${ic('corazon')}</button><button class="sw" role="switch" aria-checked="true" aria-label="Compartir" data-sw></button></div>`)+
gr('Campos y selección','Etiqueta siempre visible. Los errores dicen qué pasó y cómo seguir.',
`<div class="caja scrx"><label class="campo"><span>Lugar</span><input id="c1" placeholder="Un café, un parque, una ciudad"></label><label class="campo"><span>Presupuesto, si quieren</span><input id="c2" value="$60"></label><label class="campo mal"><span>Fecha de regreso</span><input id="c3" value="10 de marzo" aria-describedby="e3"><small id="e3">Es anterior a la salida. Elige el 12 de marzo o después.</small></label></div><div class="fx" style="margin-top:22px;gap:9px">${['Felices','En calma','Cómplices','Emocionados'].map((x,i)=>`<button class="chip" data-toggle aria-pressed="${i==2}">${x}</button>`).join('')}</div><div class="seg" data-grupo style="max-width:390px;margin-top:18px"><button aria-pressed="false">Escapada</button><button aria-pressed="true">Playa</button><button aria-pressed="false">Internacional</button></div>`)+
gr('Estados','Se distinguen por forma, no solo por color. Ninguno señala una falta.',
`<div class="fx g" style="color:var(--borgona)"><span class="estado">Por imaginar</span><span class="estado plan">Planificado</span><span class="estado hecho">Vivido</span><span class="estado repro">Reprogramado</span></div>`)+
gr('Tarjetas','Cada contenido tiene su objeto: boleto para propuestas, polaroid para recuerdos, lámina para experiencias.',
`<div class="fx g" style="align-items:flex-start"><div class="bol" style="width:min(100%,330px)"><span class="f"><b>23</b>sáb</span><span><strong style="font-weight:600">Teatro del Río</strong><br><span style="color:var(--tinta-2);font-size:13.5px">A los dos les gusta</span></span><button class="voto" data-toggle aria-pressed="true" aria-label="Me gusta">${ic('corazon')}</button></div><div class="pol cinta" style="transform:rotate(-2.500deg);margin-top:10px"><span class="f" style="height:150px">${img('cafe')}</span><span class="pie">Dos cafés y un plan<small>6 dic, Guayaquil</small></span></div><div class="exp" style="width:170px">${ILU.bailar()}<span class="d"><h3>Salir a bailar</h3><span class="estado" style="display:flex">Por imaginar</span></span></div></div>`)+
gr('Ilustraciones','Formas planas, una sola fuente de luz y los cinco tonos de la casa.',`<div class="ilus">${Object.values(ILU).map(f=>`<div>${f()}</div>`).join('')}</div>`)+
gr('Iconos','Trazo de 1,5 px sobre retícula de 24, puntas redondas.',`<div class="icos">${Object.entries({inicio:'Inicio',experiencias:'Experiencias',calendario:'Calendario',recuerdos:'Recuerdos',nosotros:'Nosotros',corazon:'Me gusta',candado:'Privado',sobre:'Carta',libro:'Lectura',viaje:'Viaje',maleta:'Equipaje',capsula:'Cápsula',lugar:'Lugar',presupuesto:'Presupuesto',musica:'Concierto',cine:'Cine',hoja:'Naturaleza',estrella:'Sueño',camara:'Fotos',comentario:'Conversar',campana:'Avisos',compartir:'Compartir',luna:'Modo noche',ajustes:'Ajustes'}).map(([k,v])=>`<span>${ic(k)}${v}</span>`).join('')}</div>`)+
gr('Navegación','Cinco accesos. Nosotros abre biblioteca, cartas, sueños, viajes, conexión y cápsula.',`<div class="navx">${nav('inicio')}</div>`)+
gr('Movimiento','Lento y con peso, como el papel. Se desactiva si el teléfono pide menos movimiento.',
`<div class="mov"><div><b>Toques, 200 ms</b><span>Botones y corazones ceden un poco bajo el dedo.</span></div><div><b>Pantallas, 450 ms</b><span>La nueva entra sobre la anterior con un desplazamiento corto y un fundido.</span></div><div><b>Sobre, 1,5 s</b><span>El lacre se suelta, la solapa gira y la carta sube.</span></div><div><b>Celebración, 2 s</b><span>Pétalos en los colores de la casa al completar una experiencia. Una sola vez.</span></div></div>`);
$('#cred').innerHTML=CREDITOS.map(c=>`<li><a href="${encodeURI(c.url)}"></a></li>`).join('');$$('#cred a').forEach((a,i)=>a.textContent=CREDITOS[i].archivo);

/* prototipo */
const D=$('#proto'),E=$('#telp .esc'),calma=matchMedia('(prefers-reduced-motion:reduce)');let act=1,osc=false;
$('#lista').innerHTML=NOMBRES.slice(1).map((t,i)=>`<button data-ir="${i+1}">${t}</button>`).join('');
$('#pa').innerHTML=$('#ma').innerHTML=ic('ant');$('#ps').innerHTML=$('#ms').innerHTML=ic('sig');$('#mc').innerHTML=ic('cerrar');$('#mo').innerHTML=ic('luna');$('#po').innerHTML=ic('luna')+'Modo noche';$('#pc').innerHTML='Cerrar';
function medida(){const m=innerWidth<=860,h=D.clientHeight-(m?60:70),w=m?D.clientWidth:1e4,a=Math.min(w,h*9/19.5,m?480:420),t=$('#telp');t.style.setProperty('--a',a+'px');if(m){t.style.boxShadow='none';t.style.borderRadius=a<w-4?'28px':'0'}else t.removeAttribute('style'),t.style.setProperty('--a',a+'px');escala()}
function ir(n,suave=true){if(n==='n')return menu();n=(n-1+12)%12+1;const atrasa=n<act;act=n;const v=E.firstElementChild,c=document.createElement('div');c.className='capa';c.innerHTML=pantalla(n,osc?'osc':'');
 $$('.capa',E).slice(0,-1).forEach(x=>x.remove());E.append(c);
 if(v&&suave&&!calma.matches){const o={duration:450,easing:'cubic-bezier(.22,.8,.24,1)'};c.animate([{opacity:0,transform:`translateX(${atrasa?-46:46}px)`},{opacity:1,transform:'none'}],o).onfinish=()=>{while(E.firstElementChild!==c&&E.contains(c))E.firstElementChild.remove()}}else while(E.firstElementChild!==c)E.firstElementChild.remove();
 $$('#lista button').forEach((b,i)=>i+1===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));$('#pt').textContent=NOMBRES[n];$('#pd').textContent=NOTAS[n];$('#mt').textContent=`${n}. ${NOMBRES[n]}`}
function menu(){const c=E.lastElementChild.querySelector('.scr');if(c.querySelector('.menu'))return c.querySelector('.menu').remove();const m=document.createElement('div');m.className='menu';m.innerHTML=`<div><h2>Nosotros</h2>${[['libro','Biblioteca',7],['sobre','Cartas para ti',10],['estrella','Algún día, juntos',11],['viaje','Viajes',9],['comentario','Cita de conexión',8],['nosotros','Nuestro 2026',12]].map(([i,t,g])=>`<button class="lin" data-go="${g}">${ic(i)}<span><strong>${t}</strong></span>${ic('sig')}</button>`).join('')}<p class="sec" style="border-top:1px solid var(--linea);padding-top:12px">La cápsula del tiempo y los ajustes se suman en la versión final.</p></div>`;c.append(m);m.querySelector('button').focus({preventScroll:true});
 if(!calma.matches)m.firstChild.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:450,easing:'cubic-bezier(.22,.8,.24,1)'})}
function abre(n){D.showModal();act=n;E.innerHTML='';ir(n,false);medida()}
function celebra(s){const C=['#722F37','#D6A3A9','#B97860','#BBA16A','#F1DEDB'],f=document.createElement('div');f.className='fiesta';if(calma.matches)return;for(let i=0;i<34;i++){const p=document.createElement('i');p.style.background=C[i%5];f.append(p);const a=-Math.PI/2+(Math.random()-.5)*2.1,v=230+Math.random()*330,x=Math.cos(a)*v,y=Math.sin(a)*v;p.animate([{transform:'translate(0,0) rotate(0) scale(.4)',opacity:1},{transform:`translate(${x*.8}px,${y}px) rotate(${200+i*20}deg) scale(1)`,opacity:1,offset:.45,easing:'ease-in'},{transform:`translate(${x*1.15}px,${y+300}px) rotate(${520+i*24}deg) scale(.9)`,opacity:0}],{duration:1700+Math.random()*700,easing:'cubic-bezier(.16,.8,.3,1)',fill:'forwards'})}s.append(f);setTimeout(()=>f.remove(),2500)}
function vivido(s,si){s.classList.toggle('vivido',si);s.querySelector('[data-vivido]').textContent=si?'Guardar en recuerdos':'Ya lo vivimos';if(si)celebra(s)}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(e.target.classList.contains('menu'))return e.target.remove();if(!t)return;const s=t.closest('.scr'),d=t.dataset;
 if(d.abre)return abre(+d.abre);if(t.id==='recorrer')return abre(1);if(d.ir)return ir(+d.ir);
 if(t.closest('[data-grupo]')){$$('button',t.closest('[data-grupo]')).forEach(b=>b.setAttribute('aria-pressed',b===t));if(t.closest('[data-estado]'))vivido(s,t.textContent==='Realizado');return}
 if('toggle'in d){const v=t.getAttribute('aria-pressed')!=='true';t.setAttribute('aria-pressed',v);const l=t.closest('.bol')?.querySelector('[data-voto]');if(l)l.textContent=v?d.si:d.no;return}
 if('sw'in d){const v=t.getAttribute('aria-checked')!=='true';t.setAttribute('aria-checked',v);const l=s?.querySelector('[data-priv]');if(l)l.textContent=d.sw.split('|')[v?0:1];return}
 if(d.dia){$$('[data-dia]',s).forEach(b=>b.setAttribute('aria-pressed',b===t));s.querySelector('[data-agenda]').innerHTML=agenda(+d.dia);return}
 if(d.sue){$$('[data-sue]',s).forEach(b=>b.setAttribute('aria-pressed',b===t));const x=SUE[d.sue],f=s.querySelector('[data-ficha]');f.querySelector('h2').textContent=x[0];f.querySelector('p').textContent=x[1];f.querySelector('.estado').textContent=x[2];return}
 if('sobre'in d){t.classList.toggle('abierta');return}
 if('pregunta'in d){const q=['¿Qué agradeces de nuestra relación?','¿Qué podemos mejorar juntos?','¿Qué momento especial quieres recordar?'],p=s.querySelector('.pre'),i=(+s.dataset.q||0);p.textContent=q[i%3];s.dataset.q=i+1;s.querySelector('textarea').value='';s.querySelector('textarea').placeholder='Escribe sin prisa…';$$('.pun i',s).forEach((x,k)=>x.className=k<3+i%6?'ok':'');return}
 if('vivido'in d){if(s.classList.contains('vivido'))return ir(6);vivido(s,true);$$('[data-estado] button',s).forEach(b=>b.setAttribute('aria-pressed',b.textContent==='Realizado'));s.querySelector('.cuerpo').scrollTo({top:0,behavior:calma.matches?'auto':'smooth'});return}
 if(d.go&&t.closest('#proto'))return ir(d.go==='n'?'n':+d.go)});
const mod=()=>{osc=!osc;$('#po').setAttribute('aria-pressed',osc);E.lastElementChild.querySelector('.scr').classList.toggle('osc',osc)};
$('#pa').onclick=$('#ma').onclick=()=>ir(act-1);$('#ps').onclick=$('#ms').onclick=()=>ir(act+1);$('#pc').onclick=$('#mc').onclick=()=>D.close();$('#po').onclick=$('#mo').onclick=mod;
D.addEventListener('keydown',e=>{if(e.target.matches('textarea,input'))return;if(e.key==='ArrowRight')ir(act+1);if(e.key==='ArrowLeft')ir(act-1)});
const ro=new ResizeObserver(()=>{escala();if(D.open)medida()});ro.observe(document.body);addEventListener('resize',()=>D.open&&medida());escala();
}

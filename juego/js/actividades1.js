// Actividades 1 a 6
const ACTIVIDADES = [];
const consigna = (...t) => h("p", { class: "consigna" }, ...t);
const avance = (i, n) => h("div", { class: "avance" }, h("span", {}, `${i} de ${n}`), h("progress", { max: n, value: i - 1, "aria-label": "Avance de la actividad" }));
// Comprueba un tablero: fija aciertos, devuelve errores, penaliza con suavidad
function comprobador(tb, zonas, bien, P, tema, listo) {
  const f = {}, ok = {}; const msg = h("p", { class: "fb casi", hidden: true, role: "status" });
  const b = btn("Comprobar", () => {
    let mal = 0, nuevos = 0, vac = 0;
    zonas.forEach(z => { const max = z.max || 1; ok[z.id] ??= 0; tb.est[z.id].slice().forEach(id => { if (tb.F[id].classList.contains("fija")) return; if (bien(z.id, id)) { tb.fijar(id); ok[z.id]++; nuevos++; P.item(f[z.id] || 0, tema(z.id, id)); } else { mal++; P.mal++; f[z.id] = (f[z.id] || 0) + 1; tb.mal(id); setTimeout(() => tb.pon(id, null), 750); } }); vac += max - ok[z.id]; });
    msg.hidden = false; if (!vac) { Audio_.efecto("ok"); msg.className = "fb si"; msg.textContent = "Todo en su lugar."; b.remove(); listo(); return; }
    if (!mal && !nuevos) { msg.textContent = "Coloca al menos una ficha antes de comprobar."; return; }
    Audio_.efecto(mal ? "mal" : "ok"); msg.textContent = mal ? `${nuevos ? "Las fichas verdes ya están bien. " : ""}Regresan ${mal} para que pruebes otra vez.` : "Vas bien. Completa los destinos que faltan.";
  }); return h("div", { class: "comp" }, b, msg);
}

ACTIVIDADES.push({
  id: "sopa", n: 1, t: "Sopa de letras musical", d: "Encuentra 16 términos del acompañamiento.", grupo: "Vocabulario", min: 6, objetiva: true, niveles: true,
  como: ["Arrastra el dedo o el ratón sobre la palabra. También puedes tocar la primera letra y después la última.", "Con teclado: muévete con las flechas y marca inicio y final con Enter."], simple: "Busca las palabras y márcalas de la primera a la última letra.",
  porNivel: { 1: "Horizontal y vertical, con la lista visible.", 2: "Se añaden diagonales.", 3: "Solo ves las definiciones y hay palabras al revés." },
  montar(el, { nivel, P, fin }) {
    const N = 14, dirs = nivel === 1 ? [[0, 1], [1, 0]] : nivel === 2 ? [[0, 1], [1, 0], [1, 1], [-1, 1]] : [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1]]; let g, pos;
    for (let int = 0; int < 400; int++) {
      g = Array.from({ length: N }, () => Array(N).fill("")); pos = {}; let bien = true;
      for (const { p } of [...SOPA].sort((a, b) => b.p.length - a.p.length)) { let puesto = false; for (let k = 0; k < 160 && !puesto; k++) { const [dy, dx] = dirs[Math.random() * dirs.length | 0], y = Math.random() * N | 0, x = Math.random() * N | 0, fy = y + dy * (p.length - 1), fx = x + dx * (p.length - 1); if (fy < 0 || fx < 0 || fy >= N || fx >= N) continue; if ([...p].every((c, i) => { const q = g[y + dy * i][x + dx * i]; return !q || q === c; })) { [...p].forEach((c, i) => g[y + dy * i][x + dx * i] = c); pos[p] = [y, x, dy, dx]; puesto = true; } } if (!puesto) { bien = false; break; } }
      if (bien) break;
    }
    g.forEach((r, y) => r.forEach((c, x) => { if (!c) g[y][x] = "AEIORNTLSDCMU"[Math.random() * 13 | 0]; }));
    const C = [], halladas = new Set(), pistas = new Set(), cont = h("b", {}, "0"), gr = h("div", { class: "sopa", role: "grid", "aria-label": "Sopa de letras de 14 por 14" });
    for (let y = 0; y < N; y++) { C[y] = []; for (let x = 0; x < N; x++) { const c = h("button", { type: "button", tabindex: x + y ? "-1" : "0", "aria-label": `${g[y][x]}, fila ${y + 1}, columna ${x + 1}` }, g[y][x]); c.dataset.y = y; c.dataset.x = x; C[y][x] = c; gr.append(c); } }
    let ini = null, arr = false; const linea = (a, b) => { const dy = b[0] - a[0], dx = b[1] - a[1], n = Math.max(Math.abs(dy), Math.abs(dx)); if (dy && dx && Math.abs(dy) !== Math.abs(dx)) return null; return Array.from({ length: n + 1 }, (_, i) => [a[0] + Math.sign(dy) * i, a[1] + Math.sign(dx) * i]); };
    const limpia = () => gr.querySelectorAll(".tmp").forEach(c => c.classList.remove("tmp")), ver = b => { limpia(); const l = ini && linea(ini, b); (l || [ini]).forEach(([y, x]) => C[y][x].classList.add("tmp")); };
    const li = {}, lista = h("ul", { class: "lista" }, SOPA.map(({ p, c }) => li[p] = h("li", {}, nivel === 3 ? h("span", {}, c) : [h("b", {}, p), h("span", {}, c)])));
    const cierra = b => { const l = linea(ini, b); ini = null; limpia(); if (!l || l.length < 3) return; const w = l.map(([y, x]) => g[y][x]).join(""), r = [...w].reverse().join(""), q = SOPA.find(s => s.p === w || s.p === r); if (q && !halladas.has(q.p)) { halladas.add(q.p); l.forEach(([y, x]) => C[y][x].classList.add("ok")); li[q.p].classList.add("ok"); if (nivel === 3) li[q.p].prepend(h("b", {}, q.p)); P.item(pistas.has(q.p) ? 1 : 0, "Término con pista: " + q.p.toLowerCase()); cont.textContent = halladas.size; Audio_.efecto("ok"); decir(`Encontraste ${q.p}. ${q.c}`); const m = $("#sopam"); m.textContent = `${q.p}: ${q.c}`; if (halladas.size === SOPA.length) setTimeout(() => fin(), 700); } else if (!q) P.mal++; };
    const cel = e => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.dataset.y && gr.contains(t) ? [+t.dataset.y, +t.dataset.x] : null; };
    gr.addEventListener("pointerdown", e => { const c = cel(e); if (!c) return; e.preventDefault(); C[c[0]][c[1]].focus({ preventScroll: true }); arr = true; if (!ini) { ini = c; ver(c); gr._nuevo = true; } else { gr._nuevo = false; ver(c); } });
    gr.addEventListener("pointermove", e => { if (arr && ini) { const c = cel(e); c && ver(c); } });
    addEventListener("pointerup", gr._up = e => { if (!gr.isConnected) return removeEventListener("pointerup", gr._up); if (!arr) return; arr = false; const c = cel(e); if (!ini) return; if (!c) { ini = null; limpia(); return; } if (c[0] === ini[0] && c[1] === ini[1]) { if (!gr._nuevo) { ini = null; limpia(); } return; } cierra(c); });
    gr.addEventListener("keydown", e => { const t = e.target; if (!t.dataset.y) return; let y = +t.dataset.y, x = +t.dataset.x; const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]; if (d) { e.preventDefault(); y = Math.max(0, Math.min(N - 1, y + d[0])); x = Math.max(0, Math.min(N - 1, x + d[1])); t.tabIndex = -1; C[y][x].tabIndex = 0; C[y][x].focus(); if (ini) ver([y, x]); } if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!ini) { ini = [y, x]; ver(ini); } else cierra([y, x]); } if (e.key === "Escape") { ini = null; limpia(); } });
    el.append(h("div", { class: "dos sopaD" }, h("div", {}, h("p", { class: "cuenta" }, cont, ` de ${SOPA.length} palabras`), gr, h("p", { id: "sopam", class: "nota-info", role: "status" }, "Cada palabra que encuentres muestra su definición."), h("div", { class: "fila" }, btn("Pista", () => { const f = SOPA.find(s => !halladas.has(s.p) && !pistas.has(s.p)) || SOPA.find(s => !halladas.has(s.p)); if (!f) return; pistas.add(f.p); const [y, x] = pos[f.p]; C[y][x].classList.add("pista"); C[y][x].scrollIntoView({ block: "nearest" }); aviso(`${f.p} empieza en la letra resaltada (fila ${y + 1}, columna ${x + 1}).`); }, "b sec"), btn("Terminar ahora", () => { SOPA.filter(s => !halladas.has(s.p)).forEach(s => P.fallo("Palabra sin encontrar: " + s.p.toLowerCase())); fin(); }, "b sec"))), lista));
  }
});

function armarCrucigrama(pal) {
  let sem = 7; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647; let mejor = null;
  for (let t = 0; t < 700; t++) {
    const M = {}, W = [], key = (x, y) => x + "," + y, get = (x, y) => M[key(x, y)]; const ord = [...pal].sort((a, b) => b.p.length - a.p.length + (rnd() - .5) * 7);
    const cabe = (p, x, y, v) => { let cr = 0; if (get(v ? x : x - 1, v ? y - 1 : y) || get(v ? x : x + p.length, v ? y + p.length : y)) return -1; for (let i = 0; i < p.length; i++) { const X = v ? x : x + i, Y = v ? y + i : y, c = get(X, Y); if (c) { if (c !== p[i]) return -1; cr++; } else if (v ? get(X - 1, Y) || get(X + 1, Y) : get(X, Y - 1) || get(X, Y + 1)) return -1; } return cr; };
    const pon = (q, x, y, v) => { [...q.p].forEach((c, i) => M[key(v ? x : x + i, v ? y + i : y)] = c); W.push({ ...q, x, y, v }); }; pon(ord[0], 0, 0, rnd() < .5); let resto = ord.slice(1);
    for (let pas = 0; pas < 3 && resto.length; pas++) resto = resto.filter(q => { const o = []; W.forEach(w => [...w.p].forEach((c, i) => [...q.p].forEach((d, j) => { if (c !== d) return; const v = !w.v, x = v ? w.x + i : w.x - j, y = v ? w.y - j : w.y + i, cr = cabe(q.p, x, y, v); if (cr > 0) { const xs = [...W.flatMap(z => [z.x, z.v ? z.x : z.x + z.p.length - 1]), x, v ? x : x + q.p.length - 1], ys = [...W.flatMap(z => [z.y, z.v ? z.y + z.p.length - 1 : z.y]), y, v ? y + q.p.length - 1 : y], an = Math.max(...xs) - Math.min(...xs) + 1, al = Math.max(...ys) - Math.min(...ys) + 1; if (an <= 14) o.push([cr * 6 - an * 1.4 - al + rnd() * 3, x, y, v]); } }))); if (!o.length) return true; o.sort((a, b) => b[0] - a[0]); pon(q, o[0][1], o[0][2], o[0][3]); return false; });
    const x0 = Math.min(...W.map(w => w.x)), y0 = Math.min(...W.map(w => w.y)), an = Math.max(...W.map(w => w.v ? w.x : w.x + w.p.length - 1)) - x0 + 1, al = Math.max(...W.map(w => w.v ? w.y + w.p.length - 1 : w.y)) - y0 + 1, pt = W.length * 100 - an * 2 - al;
    if (!mejor || pt > mejor.pt) mejor = { pt, an, al, W: W.map(w => ({ ...w, x: w.x - x0, y: w.y - y0 })) };
  }
  const num = {}; let n = 0; mejor.W.sort((a, b) => a.y - b.y || a.x - b.x).forEach(w => { const k = w.x + "," + w.y; w.num = num[k] || (num[k] = ++n); }); return mejor;
}
ACTIVIDADES.push({
  id: "cruci", n: 2, t: "Crucigrama musical", d: "Resuelve 13 conceptos cruzados.", grupo: "Vocabulario", min: 8, objetiva: true, niveles: true,
  como: ["Toca una pista o una casilla y escribe la palabra en el recuadro. No uses tildes.", "Puedes pedir una letra si te detienes."], simple: "Lee la pista, escribe la palabra y pulsa Comprobar.",
  porNivel: { 1: "Se muestra la primera letra de cada palabra.", 2: "Sin letras iniciales.", 3: "Sin letras y sin indicar qué palabra está mal cruzada." },
  montar(el, { nivel, P, fin }) {
    const K = armarCrucigrama(CRUCI), cel = {}, gr = h("div", { class: "cruci", style: `--n:${K.an}` }); let act = null; const it = {}, resu = new Set(), ley = {}, ayu = {};
    for (let y = 0; y < K.al; y++) for (let x = 0; x < K.an; x++) { const ws = K.W.filter(w => w.v ? w.x === x && y >= w.y && y < w.y + w.p.length : w.y === y && x >= w.x && x < w.x + w.p.length); if (!ws.length) { gr.append(h("i", {})); continue; } const nu = K.W.find(w => w.x === x && w.y === y), c = cel[x + "," + y] = h("button", { type: "button", "aria-label": `Casilla ${ws.map(w => (w.v ? "vertical " : "horizontal ") + w.num).join(" y ")}`, onclick: () => abre(ws.length > 1 && act === ws[0] ? ws[1] : ws.includes(act) ? act : ws[0]) }, nu ? h("small", {}, nu.num) : "", h("span", {})); gr.append(c); }
    const cas = w => [...w.p].map((_, i) => cel[w.v ? w.x + "," + (w.y + i) : (w.x + i) + "," + w.y]), let_ = w => cas(w).map(c => c.lastChild.textContent || " ").join("");
    const inp = h("input", { id: "cruciin", type: "text", autocomplete: "off", autocapitalize: "characters", spellcheck: false, "aria-labelledby": "cruciq" }), q = h("p", { id: "cruciq" }), ms = h("p", { class: "nota-info", role: "status" });
    const abre = w => { act = w; Object.values(cel).forEach(c => c.classList.remove("act")); cas(w).forEach(c => c.classList.add("act")); q.innerHTML = ""; q.append(h("b", {}, `${w.num} ${w.v ? "vertical" : "horizontal"} (${w.p.length} letras). `), w.c); inp.value = resu.has(w.p) ? w.p : let_(w).trimEnd(); inp.maxLength = w.p.length; inp.disabled = resu.has(w.p); inp.placeholder = "_ ".repeat(w.p.length).trim(); ms.textContent = ""; Object.values(ley).forEach(l => l.classList.remove("act")); ley[w.p].classList.add("act"); };
    const norm = s => s.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Z ]/g, "");
    inp.addEventListener("input", () => { const v = norm(inp.value); cas(act).forEach((c, i) => { if (!c.classList.contains("ok")) c.lastChild.textContent = (v[i] || "").trim(); }); }); inp.addEventListener("keydown", e => { if (e.key === "Enter") comp_(); });
    const marca = w => { resu.add(w.p); cas(w).forEach((c, i) => { c.lastChild.textContent = w.p[i]; c.classList.add("ok"); }); ley[w.p].classList.add("ok"); if (resu.size === K.W.length) return setTimeout(() => fin(), 700); const s = K.W.find(z => !resu.has(z.p)); setTimeout(() => { abre(s); if (innerWidth > 800) inp.focus(); }, 350); };
    const comp_ = () => { if (!act || resu.has(act.p)) return; const v = norm(inp.value).trim(); if (v.length < act.p.length) { ms.textContent = `Faltan letras: la palabra tiene ${act.p.length}.`; return; } if (v === act.p) { Audio_.efecto("ok"); P.item(Math.min(2, (it[act.p] || 0) + (ayu[act.p] || 0) * .5 | 0), "Crucigrama: " + act.c); marca(act); } else { it[act.p] = (it[act.p] || 0) + 1; P.mal++; Audio_.efecto("mal"); const b = [...v].filter((c, i) => c === act.p[i]).length; ms.textContent = nivel === 3 ? "No es esa palabra." : `No es esa palabra. Coinciden ${b} de ${act.p.length} letras.`; } };
    const col = v => h("div", {}, h("h3", {}, v ? "Verticales" : "Horizontales"), h("ol", { class: "pistas" }, K.W.filter(w => w.v === v).map(w => ley[w.p] = h("li", {}, btn([h("b", {}, w.num), " " + w.c + ` (${w.p.length})`], () => { abre(w); gr.scrollIntoView({ block: "nearest" }); inp.focus({ preventScroll: true }); }, "enl")))));
    if (nivel === 1) K.W.forEach(w => { cas(w)[0].lastChild.textContent = w.p[0]; });
    el.append(h("div", { class: "dos cruciD" }, h("div", {}, h("div", { class: "cruciw" }, gr), h("div", { class: "crucie" }, q, h("div", { class: "fila" }, inp, btn("Comprobar", comp_), btn("Pedir una letra", () => { if (!act || resu.has(act.p)) return; const i = [...act.p].findIndex((c, i) => cas(act)[i].lastChild.textContent !== c); if (i < 0) return; ayu[act.p] = (ayu[act.p] || 0) + 1; cas(act)[i].lastChild.textContent = act.p[i]; inp.value = let_(act).trimEnd(); ms.textContent = `La letra ${i + 1} es ${act.p[i]}.`; }, "b sec")), ms)), h("div", { class: "cols" }, col(false), col(true), btn("Terminar ahora", () => { K.W.filter(w => !resu.has(w.p)).forEach(w => P.fallo("Sin resolver: " + w.c)); fin(); }, "b sec")))); abre(K.W[0]);
  }
});

ACTIVIDADES.push({
  id: "parejas", n: 3, t: "Encuentra las parejas", d: "Une conceptos con definiciones y partituras.", grupo: "Vocabulario", min: 5, objetiva: true, niveles: true,
  como: ["Descubre dos cartas por turno. Une cada concepto con su definición o su partitura.", "Recordar posiciones ayuda, pero lo importante es reconocer la relación."], simple: "Da la vuelta a dos cartas. Si van juntas, se quedan abiertas.",
  porNivel: { 1: "6 parejas.", 2: "8 parejas.", 3: "10 parejas." },
  montar(el, { nivel, P, fin }) {
    const n = [0, 6, 8, 10][nivel], part = toma(["bloque", "arpegio", "bajoacorde", "pedal", "contrapunto"], nivel + 2).map(t => ({ id: t, a: TIPOS[t].nombre, S: EJEMPLOS[t] })), txt = toma([...FUNCIONES, ...DECISIONES.filter(d => d.n !== "Bajo"), { n: "Ritmo armónico", d: "Frecuencia con que cambian los acordes." }, { n: "Patrón rítmico", d: "Figuras con que se articulan las notas del acorde." }, { n: "Movimiento oblicuo", d: "Una voz permanece fija y la otra se mueve." }], n - part.length).map(x => ({ id: x.n, a: x.n, b: x.d }));
    const ps = [...part, ...txt], cartas = mezcla(ps.flatMap(p => [{ p, l: "a" }, { p, l: "b" }])); let ab = [], bloq = false, turnos = 0, hallo = 0; const vistas = new Set(), tn = h("b", {}, "0"), m = h("p", { class: "nota-info", role: "status" }, "Empieza por cualquier carta.");
    const g = h("div", { class: "memo m" + n }, cartas.map((c, i) => { const cara = h("div", { class: "cara" }), k = h("button", { type: "button", class: "carta", "aria-label": `Carta ${i + 1}, cerrada`, onclick: () => abre(c, k) }, h("div", { class: "vuelta" }, h("div", { class: "dorso", "aria-hidden": "true" }, h("span", {}, i + 1)), cara)); c.cara = cara; c.k = k; return k; }));
    const abre = (c, k) => { if (bloq || k.classList.contains("abierta")) return; if (!c.cara.firstChild) { if (c.l === "a") c.cara.append(h("b", {}, c.p.a)); else if (c.p.S) dibujar(c.cara, c.p.S, { ancho: 260, compasMin: 60, titulos: false, oculto: "Partitura. " + descripcion(c.p.S) }); else c.cara.append(h("span", {}, c.p.b)); } k.classList.add("abierta"); k.setAttribute("aria-label", c.l === "a" ? c.p.a : c.p.b || descripcion(c.p.S)); ab.push(c); if (ab.length < 2) return; turnos++; tn.textContent = turnos; const [x, y] = ab; ab = [];
      if (x.p === y.p) { hallo++; P.item(0); Audio_.efecto("ok"); [x, y].forEach(z => z.k.classList.add("ok")); m.textContent = `${x.p.a}: ${x.p.b || TIPOS[x.p.id].def}`; if (hallo === n) { const ex = Math.max(0, turnos - n * 2); P.s = Math.max(P.t * .6, P.t - ex * .25); setTimeout(() => fin(), 900); } }
      else { if (vistas.has(x) && vistas.has(y)) P.mal++; bloq = true; m.textContent = "No forman pareja."; setTimeout(() => { [x, y].forEach(z => { z.k.classList.remove("abierta"); z.k.setAttribute("aria-label", "Carta cerrada, ya vista"); }); bloq = false; }, Estado.ajustes.simple ? 2600 : 1500); } vistas.add(x).add(y); };
    el.append(h("p", { class: "cuenta" }, "Turnos: ", tn, `. Hasta ${n * 2} turnos obtienes la nota completa.`), g, m);
  }
});

ACTIVIDADES.push({
  id: "relaciona", n: 4, t: "Arrastra y relaciona", d: "Asocia cada acompañamiento con partitura, carácter y sonido.", grupo: "Oído y lectura", min: 7, objetiva: true, niveles: true,
  como: ["Completa tres tableros: partituras, características y ejemplos sonoros.", "Arrastra la ficha hasta su nombre, o toca la ficha y luego el nombre."], simple: "Toca una ficha y después el nombre que le corresponde.",
  porNivel: { 1: "4 tipos por tablero.", 2: "6 tipos por tablero.", 3: "Los 7 tipos." },
  montar(el, { nivel, P, fin }) {
    const base = ["bloque", "arpegio", "bajoacorde", "alberti", "pedal", "ostinato", "contrapunto"], T = nivel === 3 ? base : toma(base, nivel === 1 ? 4 : 6), et = ["Partituras", "Características", "Ejemplos sonoros"]; let i = 0;
    const paso = () => { el.innerHTML = ""; const mk = { 0: t => ({ el: tarjetaS(EJEMPLOS[t], { ancho: 330, compasMin: 90, titulos: true, oculto: descripcion(EJEMPLOS[t]) }), c: "anch", aria: descripcion(EJEMPLOS[t]) }), 1: t => ({ t: TIPOS[t].efecto, c: "txt" }), 2: (t, j) => ({ el: h("div", { class: "aud" }, botonPlay("Audio " + (j + 1), () => tocarS(EJEMPLOS[t].p[0].c.length > 1 ? EJEMPLOS[t] : repite(EJEMPLOS[t], 2), { tempo: 100 }), "b sec chico"), Estado.ajustes.visual ? rolloDe(EJEMPLOS[t]) : ""), aria: "Audio " + (j + 1) }) }[i];
      const z = T.map(t => ({ id: t, t: TIPOS[t].nombre })), tb = tablero({ fichas: mezcla(T).map((t, j) => ({ id: t, ...mk(t, j) })), zonas: z, claseZ: i === 0 ? "z2" : "" });
      el.append(avance(i + 1, 3), consigna(h("b", {}, et[i] + ". "), ["Lleva cada partitura a su nombre.", "Lleva cada descripción a su tipo de acompañamiento.", "Escucha cada audio y colócalo."][i]), tb.el, comprobador(tb, z, (a, b) => a === b, P, a => `${et[i]}: ${TIPOS[a].nombre}. ${TIPOS[a].def}`, () => { Audio_.parar(); el.append(btn(i < 2 ? "Siguiente tablero" : "Ver resultado", () => { if (++i < 3) paso(); else fin(); }, "b", { id: "sigt" })); $("#sigt").focus(); })); }; paso();
  }
});
const repite = (S, n) => ({ ...S, acordes: Array(n).fill(S.acordes).flat(), p: S.p.map(p => ({ ...p, c: Array(n).fill(p.c).flat() })) });
const rolloDe = S => { const d = h("div", { class: "rw" }); rollo(d, eventos(S), largo(S)); return d; };

ACTIVIDADES.push({
  id: "detective", n: 5, t: "Detective musical", d: "Identifica de oído siete acompañamientos.", grupo: "Oído y lectura", min: 7, objetiva: true, niveles: true,
  como: ["Escucha el fragmento todas las veces que quieras y decide qué acompañamiento suena.", "Si no puedes usar audio, activa «Ver el sonido» para seguir las alturas en un gráfico."], simple: "Pulsa Escuchar. Luego elige el nombre.",
  porNivel: { 1: "Cuatro opciones, solo el acompañamiento.", 2: "Siete opciones.", 3: "Siete opciones, con melodía encima y distintos timbres." },
  montar(el, { nivel, P, fin }) {
    const casos = mezcla(Object.keys(TIPOS)); let i = 0;
    const paso = () => {
      el.innerHTML = ""; const t = casos[i], con = nivel === 3 || t === "contrapunto", acs = PROG.slice(0, 4), inst = nivel === 3 ? toma(["piano", "guitarra", "cuerdas"], 1)[0] : "piano";
      const S = { compas: [4, 4], acordes: acs, p: [...(con ? [{ clave: "treble", rol: "mel", c: MELODIA.slice(0, 4) }] : []), { clave: "bass", rol: "ac", c: acompana(t, acs, { figura: t === "contrapunto" ? "negras" : undefined }).slice(0, 4) }] }, pistas = { mel: { inst: "flauta", vol: .55 }, ac: { inst, vol: .75 } }, evs = eventos(S, pistas), rw = h("div", { class: "rw", hidden: !Estado.ajustes.visual }); rollo(rw, evs, 16);
      const ops = (nivel === 1 ? mezcla([t, ...toma(Object.keys(TIPOS).filter(x => x !== t && !(t === "ostinato" && x === "arpegio") && !(t === "arpegio" && x === "ostinato")), 3)]) : Object.keys(TIPOS)).map(v => ({ v, t: TIPOS[v].nombre })), sol = h("div", { class: "part", hidden: true });
      el.append(avance(i + 1, casos.length), h("div", { class: "escena" }, h("div", { class: "disco", "aria-hidden": "true" }), h("div", {}, consigna(h("b", {}, `Pista n.º ${i + 1}. `), "¿Qué acompañamiento suena?"), h("div", { class: "fila" }, botonPlay("Escuchar", () => Audio_.tocar({ evs, dur: 16, tempo: 104, alSonar: (e, on) => { const j = evs.findIndex(x => x.t === e.t && x.p === e.p); rw.querySelectorAll(`[data-j="${j}"]`).forEach(r => r.classList.toggle("on", on)); } })), h("label", { class: "chk" }, h("input", { type: "checkbox", checked: Estado.ajustes.visual, onchange: e => rw.hidden = !e.target.checked }), "Ver el sonido")))), rw,
        pregunta({ ops, ok: t, col: true, explica: TIPOS[t].efecto + " " + TIPOS[t].def, pista: { bloque: "¿Las notas llegan juntas o separadas?", arpegio: "Sigue la nota más aguda: ¿el acorde sube y baja ordenadamente?", alberti: "Fíjate si una nota aguda reaparece entre las otras dos.", bajoacorde: "¿Oyes una nota grave sola y luego un acorde?", ostinato: "¿Hay octavas y quintas en un diseño idéntico?", pedal: "Concéntrate solo en la nota más grave: ¿cambia?", contrapunto: "¿La voz grave parece otra melodía?" }[t], P, tema: `Audición: ${TIPOS[t].nombre}`, textoSig: i < casos.length - 1 ? "Siguiente pista" : "Cerrar el caso", sig: () => { if (++i < casos.length) paso(); else fin(); }, alResponder: () => { sol.hidden = false; dibujar(sol, S); } }), sol);
    }; paso();
  }
});

ACTIVIDADES.push({
  id: "vf", n: 6, t: "Verdadero o falso", d: "Decide y comprueba el porqué de cada afirmación.", grupo: "Vocabulario", min: 5, objetiva: true, niveles: true,
  como: ["Lee la afirmación y decide. Después de cada respuesta verás la explicación.", "Teclas rápidas: 1 para verdadero, 2 para falso."], simple: "Lee y elige Verdadero o Falso.",
  porNivel: { 1: "10 afirmaciones esenciales.", 2: "12 afirmaciones, con conducción de voces.", 3: "15 afirmaciones, con casos de análisis." },
  montar(el, { nivel, P, fin }) {
    const A = nivel === 1 ? mezcla(VF.filter(v => v.n === 1)).slice(0, 10) : mezcla([...VF.filter(v => v.n === 3 && nivel === 3), ...toma(VF.filter(v => v.n === 2), nivel === 2 ? 8 : 7), ...toma(VF.filter(v => v.n === 1), nivel === 2 ? 4 : 3)]); let i = 0, racha = 0;
    const paso = () => { el.innerHTML = ""; const q = A[i]; el.append(avance(i + 1, A.length), h("p", { class: "racha" }, racha > 1 ? `Racha de ${racha}` : ""), h("blockquote", { class: "afirma" }, q.t), pregunta({ ops: [{ v: true, t: "Verdadero" }, { v: false, t: "Falso" }], ok: q.v, explica: q.e, P, tema: "Repasa: " + q.e, textoSig: i < A.length - 1 ? "Siguiente" : "Ver resultado", sig: () => { if (++i < A.length) paso(); else fin(); }, alResponder: b => racha = b ? racha + 1 : 0 })); }; paso();
  }
});

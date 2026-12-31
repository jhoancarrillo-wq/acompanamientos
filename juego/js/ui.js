// Piezas de interfaz reutilizables
const $ = (q, r = document) => r.querySelector(q);
function h(t, a = {}, ...hs) {
  const e = document.createElement(t);
  for (const k in a) { const v = a[k]; if (v == null || v === false) continue; if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else if (k === "class") e.className = v; else if (k === "html") e.innerHTML = v; else if (k === "style") e.style.cssText = v; else if (k in e && typeof v !== "string") e[k] = v; else e.setAttribute(k, v); }
  hs.flat(9).forEach(x => x != null && x !== false && e.append(x)); return e;
}
const btn = (t, on, c = "b", a = {}) => h("button", { type: "button", class: c, onclick: on, ...a }, t);
const mezcla = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const toma = (a, n) => mezcla(a).slice(0, n);
const mmss = s => { s = Math.round(s); const h_ = s / 3600 | 0, m = (s % 3600) / 60 | 0; return h_ ? `${h_} h ${m} min` : m ? `${m} min ${s % 60} s` : `${s} s`; };
const decir = t => { const l = $("#vivo"); l.textContent = ""; setTimeout(() => l.textContent = t, 60); };
const calma = () => Estado.ajustes.calma || matchMedia("(prefers-reduced-motion: reduce)").matches;
function aviso(t, c = "") { const a = h("div", { class: "aviso " + c }, t); $("#avisos").append(a); decir(t); setTimeout(() => a.classList.add("ya"), 3600); setTimeout(() => a.remove(), 4000); }
function modal(titulo, cuerpo, acciones = []) {
  const d = h("dialog", { class: "modal", "aria-label": titulo }, h("h2", {}, titulo), h("div", { class: "mc" }, cuerpo), h("div", { class: "fila fin" }, ...acciones.map(([t, f, c]) => btn(t, () => { d.close(); f && f(); }, c || "b")), btn("Cerrar", () => d.close(), "b sec")));
  d.addEventListener("close", () => d.remove()); document.body.append(d); d.showModal(); return d;
}
// Celebración: figuras musicales que saltan
function celebrar(n = 60) {
  if (calma()) return; const c = h("canvas", { class: "fiesta", "aria-hidden": "true" }); document.body.append(c); const W = c.width = innerWidth, H = c.height = innerHeight, g = c.getContext("2d"), col = ["#b40a6b", "#1b7b78", "#28355a", "#f3a9d6", "#e8b23a"];
  const ps = Array.from({ length: n }, (_, i) => ({ x: W * (.2 + .6 * Math.random()), y: H + 20, vx: (Math.random() - .5) * 7, vy: -(H * .014 + Math.random() * H * .013), r: Math.random() * 6, vr: (Math.random() - .5) * .16, s: 7 + Math.random() * 7, c: col[i % 5], t: i % 3 })); let k = 0;
  (function f() { g.clearRect(0, 0, W, H); ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += H * .00042; p.r += p.vr; g.save(); g.translate(p.x, p.y); g.rotate(Math.sin(p.r) * .6); g.fillStyle = g.strokeStyle = p.c; g.lineWidth = p.s * .24; g.beginPath(); g.ellipse(0, 0, p.s, p.s * .7, -.35, 0, 7); p.t === 1 ? g.stroke() : g.fill(); g.beginPath(); g.moveTo(p.s * .88, -p.s * .2); g.lineTo(p.s * .88, -p.s * 3.6); if (p.t === 2) g.quadraticCurveTo(p.s * 1.1, -p.s * 2.4, p.s * 2, -p.s * 1.9); g.stroke(); g.restore(); }); if (++k < 170) requestAnimationFrame(f); else c.remove(); })();
}
// Botón de reproducción que alterna con detener
function botonPlay(txt, fn, c = "b") {
  const ic = h("span", { class: "ip", "aria-hidden": "true" }), b = h("button", { type: "button", class: c + " play" }, ic, h("span", {}, txt)); let mio = null;
  b.addEventListener("click", e => { e.stopPropagation(); if (mio && Audio_.activo === mio) { Audio_.parar(); return; } mio = fn(); if (mio) { b.classList.add("on"); b.setAttribute("aria-pressed", "true"); const pre = mio.alParar; mio.alParar = () => { b.classList.remove("on"); b.setAttribute("aria-pressed", "false"); mio = null; pre && pre(); }; } });
  return b;
}
function tocarS(S, { tempo, pistas, dib, bucle, perc, metro, tecl, alFin } = {}) {
  return Audio_.tocar({ evs: eventos(S, pistas), dur: largo(S), tempo: tempo || S.tempo || 92, bucle, perc: perc || [], metro, pulsos: S.compas[0], alFin, alSonar: (e, on) => { (typeof dib === "function" ? [dib()] : [].concat(dib || [])).forEach(d => iluminar(d, e, on)); tecl && e.m.forEach(m => tecl.luz(m, on, e.rol)); } });
}
// Teclado virtual
function teclado({ de = 48, a = 72, tocar, inst = "piano", nombres = true } = {}) {
  const el = h("div", { class: "teclado", role: "group", "aria-label": "Teclado virtual" }), T = {}, bl = []; for (let m = de; m <= a; m++) if (NOMB[m % 12].length === 1) bl.push(m); el.style.setProperty("--n", bl.length);
  bl.forEach(m => { T[m] = h("button", { type: "button", class: "tb", "aria-label": solfeo(m, 1).replace(/(\d)/, " $1"), onclick: () => pulsa(m) }, nombres ? h("span", {}, solfeo(m), m % 12 === 0 ? h("sub", {}, Math.floor(m / 12) - 1) : "") : ""); el.append(T[m]); if (m < a && NOMB[(m + 1) % 12].length === 2) { T[m + 1] = h("button", { type: "button", class: "tn", "aria-label": solfeo(m + 1, 1), style: `left:calc(${bl.indexOf(m) + 1} * 100% / ${bl.length})`, onclick: () => pulsa(m + 1) }); } });
  Object.values(T).filter(x => x.className === "tn").forEach(x => el.append(x)); const pulsa = m => { Audio_.suelta(m, inst); api.luz(m, true); setTimeout(() => api.luz(m, false), 260); tocar && tocar(m); };
  const api = { el, T, luz(m, on, c = "") { const t = T[m]; if (t) t.classList.toggle("luz" + (c === "mel" ? "m" : ""), on); }, marca(ms, c = "sel") { Object.values(T).forEach(t => t.classList.remove(c)); ms.forEach(m => T[m] && T[m].classList.add(c)); } }; return api;
}
// Puntaje con penalización suave: 1.er intento 100 %, 2.º 60 %, 3.º 30 %
class Puntaje {
  constructor() { this.t = 0; this.s = 0; this.ok = 0; this.mal = 0; this.err = []; }
  item(intentosFallidos, txt, peso = 1) { this.t += peso; this.s += peso * ([1, .6, .3][intentosFallidos] ?? 0); this.ok++; if (intentosFallidos && txt) this.err.push(txt); }
  fallo(txt, peso = 1) { this.t += peso; if (txt) this.err.push(txt); }
  resta(x) { this.s = Math.max(0, this.s - x); }
  get nota() { return this.t ? Math.max(0, Math.min(10, 10 * this.s / this.t)) : 0; }
  res(nivel, datos) { return { nota: +this.nota.toFixed(2), ok: this.ok, mal: this.mal, nivel, errores: [...new Set(this.err)], datos }; }
}
// Pregunta de opción múltiple con dos oportunidades y explicación
function pregunta({ ops, ok, explica, pista, P, tema, sig, textoSig = "Siguiente", alResponder, col }) {
  let f = 0, fin = false; const fb = h("div", { class: "fb", role: "status" }), caja = h("div", { class: "ops" + (col ? " col" : "") }), cont = h("div", {}, caja, fb);
  const max = Math.min(2, ops.length - 1);
  const cierra = (bien) => { fin = true; bs.forEach(b => { b.disabled = true; if (b.v === ok) b.classList.add("bien"); }); bien ? P.item(f, tema) : P.fallo(tema); fb.className = "fb " + (bien ? "si" : "no"); fb.innerHTML = ""; fb.append(h("p", {}, h("b", {}, bien ? (f ? "Ahora sí. " : "Correcto. ") : "La respuesta es: " + ops.find(o => o.v === ok).t + ". "), explica), btn(textoSig, () => { Audio_.parar(); sig(); }, "b")); fb.querySelector("button").focus({ preventScroll: true }); fb.scrollIntoView({ block: "nearest", behavior: calma() ? "auto" : "smooth" }); alResponder && alResponder(bien); };
  const bs = ops.map((o, i) => { const b = btn([h("kbd", {}, i + 1), h("span", {}, o.t)], () => { if (fin || b.disabled) return; if (o.v === ok) { Audio_.efecto("ok"); cierra(true); } else { Audio_.efecto("mal"); P.mal++; f++; b.disabled = true; b.classList.add("mal"); if (f >= max) cierra(false); else { fb.className = "fb casi"; fb.textContent = pista || "Todavía no. Vuelve a observar o escuchar y prueba otra opción."; } } }, "op"); b.v = o.v; return b; });
  bs.forEach(b => caja.append(b)); return cont;
}
document.addEventListener("keydown", e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return; const n = +e.key; if (n >= 1 && n <= 9) { const b = document.querySelectorAll(".ops .op")[n - 1]; b && !b.disabled && b.click(); } });
// Tablero: arrastrar, o tocar ficha y luego destino, o usar el teclado
function tablero({ fichas, zonas, alCambiar, claseZ = "" }) {
  const est = {}, F = {}, Z = {}; let sel = null; const bandeja = h("div", { class: "bandeja", "aria-label": "Fichas disponibles" }), zs = h("div", { class: "zonas " + claseZ }), el = h("div", { class: "tablero" }, zs, h("p", { class: "ayuda" }, "Arrastra cada ficha, o tócala y después toca su destino."), bandeja);
  const elige = id => { sel = sel === id ? null : id; Object.values(F).forEach(f => { f.classList.toggle("sel", f.dataset.id === sel); f.setAttribute("aria-pressed", f.dataset.id === sel); }); el.classList.toggle("eligiendo", !!sel); };
  const pon = (id, z) => { const f = F[id]; if (f.classList.contains("fija")) return; const antes = Object.keys(est).find(k => est[k].includes(id)); if (antes) { est[antes] = est[antes].filter(x => x !== id); Z[antes].classList.toggle("llena", !!est[antes].length); } if (z) { const zo = zonas.find(q => q.id === z), max = zo.max || 1; if (est[z].length >= max) { const s = est[z].find(x => !F[x].classList.contains("fija")); if (!s) { bandeja.append(f); return; } est[z] = est[z].filter(x => x !== s); if (antes) { est[antes].push(s); Z[antes].querySelector(".hueco").append(F[s]); Z[antes].classList.add("llena"); } else bandeja.append(F[s]); } est[z].push(id); Z[z].querySelector(".hueco").append(f); Z[z].classList.add("llena"); } else bandeja.append(f); f.classList.remove("mal", "bien"); if (sel) elige(sel); Audio_.efecto("clic"); alCambiar && alCambiar(est); };
  zonas.forEach(z => { est[z.id] = []; const q = Z[z.id] = h("div", { class: "zona", tabindex: "0", role: "button", "aria-label": "Destino: " + (z.aria || z.t || z.id), "data-z": z.id }, z.el || h("div", { class: "zt" }, z.t), h("div", { class: "hueco" })); const act = e => { if (e.target.closest("button")) return; if (sel) { e.stopPropagation(); pon(sel, z.id); } }; q.addEventListener("click", act); q.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target === q) { e.preventDefault(); act(e); } }); zs.append(q); });
  bandeja.addEventListener("click", e => { if (sel && e.target === bandeja) pon(sel, null); });
  fichas.forEach(f => {
    const t = F[f.id] = h("div", { class: "ficha " + (f.c || ""), tabindex: "0", role: "button", "aria-pressed": "false", "aria-label": f.aria || null, "data-id": f.id }, h("span", { class: "asa", "aria-hidden": "true" }), h("div", { class: "fc" }, f.el || f.t)); let ar = null, movido = false;
    t.addEventListener("click", e => { if (e.target.closest("button") || movido) { movido = false; return; } if (t.classList.contains("fija")) return; if (sel && sel !== f.id && t.closest(".zona")) return; e.stopPropagation(); elige(f.id); });
    t.addEventListener("keydown", e => { if (e.target !== t) return; if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); if (!t.classList.contains("fija")) elige(f.id); } if (e.key === "Delete" || e.key === "Backspace") pon(f.id, null); });
    t.addEventListener("pointerdown", e => { movido = false; if (e.target.closest("button") || t.classList.contains("fija") || (e.pointerType !== "mouse" && !e.target.closest(".asa"))) return; ar = { x: e.clientX, y: e.clientY, id: e.pointerId, g: null }; t.setPointerCapture(e.pointerId); });
    t.addEventListener("pointermove", e => { if (!ar || e.pointerId !== ar.id) return; const dx = e.clientX - ar.x, dy = e.clientY - ar.y; if (!ar.g && Math.hypot(dx, dy) > 5) { const r = t.getBoundingClientRect(); ar.g = t.cloneNode(true); ar.g.className += " volando"; ar.g.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; document.body.append(ar.g); t.classList.add("ida"); } if (ar.g) { ar.g.style.transform = `translate(${dx}px,${dy}px) rotate(1.5deg)`; const z = bajo(e); Object.values(Z).forEach(q => q.classList.toggle("sobre", q === z)); if (e.clientY < 70) scrollBy(0, -9); if (e.clientY > innerHeight - 70) scrollBy(0, 9); } });
    const bajo = e => { const x = document.elementsFromPoint(e.clientX, e.clientY).find(q => q.closest && q.closest(".zona") && el.contains(q)); return x && x.closest(".zona"); };
    const suelta = e => { if (!ar) return; if (ar.g) { movido = true; const z = e.type === "pointerup" && bajo(e); ar.g.remove(); t.classList.remove("ida"); Object.values(Z).forEach(q => q.classList.remove("sobre")); if (z) pon(f.id, z.dataset.z); else if (e.type === "pointerup" && t.closest(".zona")) pon(f.id, null); setTimeout(() => movido = false, 60); } ar = null; };
    t.addEventListener("pointerup", suelta); t.addEventListener("pointercancel", suelta); bandeja.append(t);
  });
  return { el, est, F, Z, pon, elige, fijar(id) { F[id].classList.add("fija", "bien"); F[id].tabIndex = -1; }, mal(id) { F[id].classList.add("mal"); setTimeout(() => { F[id].classList.remove("mal"); }, 900); } };
}
// Secuenciador reutilizable
function secuenciador({ filas, pasos, porPulso = 2, pulsos = 4, tempo = 90, inicial, acordes, alCambiar, vueltas = 1 }) {
  const G = {}; filas.forEach(f => G[f.id] = Array.from({ length: pasos }, (_, i) => !!(inicial && inicial[f.id] && inicial[f.id][i]))); const celdas = {}, cab = [];
  const g = h("div", { class: "seq", style: `--p:${pasos}`, role: "grid", "aria-label": "Cuadrícula rítmica" }), fila = (n, ...c) => g.append(h("div", { class: "sf", role: "row" }, h("span", { class: "sn", role: "rowheader" }, n), ...c));
  fila("", ...Array.from({ length: pasos }, (_, i) => cab[i] = h("span", { class: "sh" + (i % porPulso === 0 ? " f" : "") }, i % porPulso === 0 ? String((i / porPulso) % pulsos + 1) : porPulso === 2 ? "y" : "·")));
  filas.forEach(f => { celdas[f.id] = Array.from({ length: pasos }, (_, i) => { const b = h("button", { type: "button", class: "sc " + f.id + (i % porPulso === 0 ? " f" : "") + (i && i % (porPulso * pulsos) === 0 ? " cb" : ""), "aria-pressed": String(G[f.id][i]), "aria-label": `${f.n}, paso ${i + 1}`, onclick: () => { G[f.id][i] = !G[f.id][i]; b.setAttribute("aria-pressed", G[f.id][i]); if (G[f.id][i] && !Audio_.activo) f.s === "bombo" ? Audio_.perc(Audio_.abrir(), Audio_.salida, "bombo", Audio_.ctx.currentTime + .01) : Audio_.suelta(f.m, f.inst || "piano", .4); alCambiar && alCambiar(G); } }); b.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], fi = filas.findIndex(x => x.id === f.id); let q; if (d) q = celdas[f.id][i + d]; if (e.key === "ArrowDown" && filas[fi + 1]) q = celdas[filas[fi + 1].id][i]; if (e.key === "ArrowUp" && filas[fi - 1]) q = celdas[filas[fi - 1].id][i]; if (q) { e.preventDefault(); q.focus(); } }); return b; }); fila(f.n, ...celdas[f.id]); });
  let T = tempo, metro = false; const TP = pasos * vueltas, dur = TP / porPulso, acEn = p => { const A = acordes ? acordes() : null; return A ? A[Math.min(A.length - 1, Math.floor(p / TP * A.length))] : "C"; };
  const evs = (D = G) => filas.filter(f => f.s !== "bombo").flatMap(f => Array.from({ length: TP }, (_, i) => D[f.id][i % pasos]).flatMap((on, i) => { if (!on) return []; let j = i + 1; while (j < TP && !filas.some(z => z.s !== "bombo" && D[z.id][j % pasos])) j++; const v = voicing(acEn(i), 0, 43); const m = f.id === "bajo" ? [v[0]] : f.id === "acorde" ? v.slice(v.length === 4 ? 1 : 0).map(x => x < 50 ? x + 12 : x) : f.m; return [{ t: i / porPulso, d: Math.min((j - i) / porPulso, 4) * .92, m, v: .7, inst: f.inst || "piano", rol: "ac" }]; }));
  const perc = (D = G) => filas.filter(f => f.s === "bombo").flatMap(f => Array.from({ length: TP }, (_, i) => D[f.id][i % pasos]).flatMap((on, i) => on ? [[i / porPulso, "bombo"]] : []));
  const marca = p => { cab.forEach((c, i) => c.classList.toggle("on", i === p)); filas.forEach(f => celdas[f.id].forEach((c, i) => c.classList.toggle("on", i === p))); };
  const toca = (D, bucle = true) => { const a = Audio_.tocar({ evs: D ? evs(D) : () => evs(), perc: D ? perc(D) : () => perc(), dur, tempo: T, bucle, metro, pulsos, cadaPaso: { por: porPulso, fn: p => marca(p % pasos) } }); a.alParar = () => marca(-1); return a; };
  const tv = h("output", {}, T + " ppm"), id = "tm" + Math.random().toString(36).slice(2, 7);
  const ctrl = h("div", { class: "fila ctl" }, botonPlay("Escuchar mi patrón", () => toca(), "b"), btn("Borrar", () => { filas.forEach(f => G[f.id].fill(false)); pinta(); alCambiar && alCambiar(G); }, "b sec"), h("label", { class: "chk" }, h("input", { type: "checkbox", onchange: e => { metro = e.target.checked; Audio_.activo && Audio_.activo.fijar({ metro }); } }), "Metrónomo"), h("label", { class: "rango", for: id }, "Velocidad", h("input", { id, type: "range", min: 50, max: 180, value: T, oninput: e => { T = +e.target.value; tv.textContent = T + " ppm"; Audio_.activo && Audio_.activo.fijar({ tempo: T }); } }), tv));
  const pinta = () => filas.forEach(f => celdas[f.id].forEach((c, i) => c.setAttribute("aria-pressed", G[f.id][i])));
  return { el: h("div", {}, h("div", { class: "seqw" }, g), ctrl), G, toca, pinta, marcaError(D) { filas.forEach(f => celdas[f.id].forEach((c, i) => { c.classList.toggle("err", G[f.id][i] !== D[f.id][i]); })); setTimeout(() => filas.forEach(f => celdas[f.id].forEach(c => c.classList.remove("err"))), 1600); }, igual: D => filas.every(f => f.libre || D[f.id].every((x, i) => !!x === G[f.id][i])), setTempo(t) { T = t; } };
}
const tarjetaS = (S, op) => { const d = h("div", { class: "part" }); requestAnimationFrame(() => { d.dib = dibujar(d, S, op); }); return d; };

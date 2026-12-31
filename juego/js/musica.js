// Teoría y generación. Partitura y sonido salen de los MISMOS datos.
// S = {compas:[4,4], acordes:[...], grados:[...], p:[{clave, rol, c:[[{k:[midi],d,r,s}]]}]}
const DUR = { w: 4, hd: 3, h: 2, qd: 1.5, q: 1, "8d": .75, "8": .5, "16": .25 };
const PCN = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const NOMB = ["c", "c#", "d", "d#", "e", "f", "f#", "g", "g#", "a", "a#", "b"];
const SOLF = ["Do", "Do♯", "Re", "Re♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];
const midiDe = s => { const m = /^([a-g])(#|b)?(\d)$/.exec(s); return PCN[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + 12 * (+m[3] + 1); };
const clave = m => NOMB[m % 12] + "/" + (Math.floor(m / 12) - 1);
const solfeo = (m, oct) => SOLF[m % 12] + (oct ? Math.floor(m / 12) - 1 : "");
// "c3:q e3+g3+c4:q r:8 | ..." → compases
const comp = t => t.split("|").map(b => b.trim().split(/\s+/).map(x => {
  const [n, d] = x.split(":"); return n === "r" ? { k: [], d, r: true } : { k: n.split("+").map(midiDe), d };
}));

const ACORDES = {
  C: { n: [0, 4, 7], g: "I", f: "Tónica" }, Am: { n: [9, 0, 4], g: "vi", f: "Tónica" },
  F: { n: [5, 9, 0], g: "IV", f: "Subdominante" }, G7: { n: [7, 11, 2, 5], g: "V7", f: "Dominante" },
  G: { n: [7, 11, 2], g: "V", f: "Dominante" }, Dm: { n: [2, 5, 9], g: "ii", f: "Subdominante" }, Em: { n: [4, 7, 11], g: "iii", f: "Tónica" }
};
const PROG = ["C", "Am", "F", "G7", "C", "F", "G7", "C"];
const GRADOS = PROG.map(a => ACORDES[a].g);
const MELODIA = comp("c4:q d4:q e4:q g4:q | a4:q g4:q e4:q c4:q | f4:q a4:q c5:q a4:q | g4:q f4:q d4:q b4:q | c5:q g4:q e4:q g4:q | a4:q f4:q e4:q c4:q | d4:q f4:q g4:q b4:q | c5:w");
const HUELLA_MELODIA = JSON.stringify(MELODIA);

// Fragmentos exactos de las diapositivas 5 a 8 y 10
const EJEMPLOS = {
  bloque: { compas: [4, 4], acordes: ["C"], p: [{ clave: "bass", rol: "ac", c: comp("c3+e3+g3:w") }] },
  arpegio: { compas: [4, 4], acordes: ["C"], p: [{ clave: "bass", rol: "ac", c: comp("c3:8 e3:8 g3:8 c4:8 g3:8 e3:8 g3:8 e3:8") }] },
  alberti: { compas: [4, 4], acordes: ["C"], p: [{ clave: "bass", rol: "ac", c: comp("c3:8 g3:8 e3:8 g3:8 c3:8 g3:8 e3:8 g3:8") }] },
  bajoacorde: { compas: [3, 4], acordes: ["C"], p: [{ clave: "bass", rol: "ac", c: comp("c3:q e3+g3+c4:q e3+g3+c4:q") }] },
  ostinato: { compas: [4, 4], acordes: ["C"], p: [{ clave: "bass", rol: "ac", c: comp("c3:8 g3:8 c4:8 g3:8 c3:8 g3:8 c4:8 g3:8") }] },
  pedal: { compas: [4, 4], acordes: ["C", "F/C"], p: [{ clave: "bass", rol: "ac", c: comp("c3+e3+g3:w | c3+f3+a3:w") }] },
  contrapunto: { compas: [4, 4], acordes: ["C"], p: [{ clave: "treble", rol: "mel", c: comp("e4:q f4:q g4:q c5:q") }, { clave: "bass", rol: "ac", c: comp("c3:q d3:q e3:q c3:q") }] },
  voces: { compas: [4, 4], acordes: ["C (I)", "Am/C (vi6)"], p: [{ clave: "treble", rol: "ac", c: comp("c4+e4+g4:w | c4+e4+a4:w") }] }
};

// Patrones propios por género. perc: [pulso, sonido]
const PATRON = {
  barroco: { tempo: 84, inst: "clave", S: { compas: [4, 4], acordes: ["C", "F"], p: [{ clave: "treble", rol: "ac", c: comp("c5:8 b4:8 c5:q g4:8 f4:8 g4:q | a4:8 g4:8 f4:8 e4:8 d4:h") }, { clave: "bass", rol: "ac", c: comp("c3:q e3:q b2:q c3:q | f3:q a3:q g3:q b2:q") }] } },
  clasico: { tempo: 116, inst: "piano", S: { compas: [4, 4], acordes: ["C", "G/B"], p: [{ clave: "bass", rol: "ac", c: comp("c3:8 g3:8 e3:8 g3:8 c3:8 g3:8 e3:8 g3:8 | b2:8 g3:8 d3:8 g3:8 b2:8 g3:8 d3:8 g3:8") }] } },
  romantico: { tempo: 76, inst: "piano", S: { compas: [4, 4], acordes: ["C", "F"], p: [{ clave: "bass", rol: "ac", c: comp("c2:8 g2:8 e3:8 g3:8 c4:8 g3:8 e3:8 g2:8 | f2:8 c3:8 a3:8 c4:8 f4:8 c4:8 a3:8 c3:8") }] } },
  balada: { tempo: 72, inst: "guitarra", S: { compas: [4, 4], acordes: ["C", "Am"], p: [{ clave: "bass", rol: "ac", c: comp("c3:8 g3:8 c4:8 e4:8 g3:8 e4:8 c4:8 g3:8 | a2:8 e3:8 a3:8 c4:8 e3:8 c4:8 a3:8 e3:8") }] } },
  vals: { tempo: 150, inst: "piano", S: { compas: [3, 4], acordes: ["C", "G7"], p: [{ clave: "bass", rol: "ac", c: comp("c3:q e3+g3+c4:q e3+g3+c4:q | g2:q f3+g3+b3:q f3+g3+b3:q") }] } },
  pasillo: { tempo: 96, inst: "guitarra", S: { compas: [3, 4], acordes: ["Am", "E7"], p: [{ clave: "bass", rol: "ac", c: comp("a2:8 c3+e3+a3:8 r:8 c3+e3+a3:8 c3+e3+a3:q | e2:8 d3+g#3+b3:8 r:8 d3+g#3+b3:8 d3+g#3+b3:q") }] } },
  sanjuanito: { tempo: 104, inst: "guitarra", perc: [[0, "bombo"], [.5, "bombo"], [1, "bombo"], [2, "bombo"], [2.5, "bombo"], [3, "bombo"]], S: { compas: [2, 4], acordes: ["Am", "C"], p: [{ clave: "bass", rol: "ac", c: comp("a2:8 a2:8 c3+e3+a3:q | c3:8 c3:8 e3+g3+c4:q") }] } },
  bossa: { tempo: 126, inst: "guitarra", S: { compas: [4, 4], acordes: ["Cmaj7", ""], p: [{ clave: "treble", rol: "ac", c: comp("e4+g4+b4:8 r:8 e4+g4+b4:8 r:8 r:8 e4+g4+b4:8 r:q | r:8 e4+g4+b4:8 r:8 e4+g4+b4:8 r:8 e4+g4+b4:8 r:q") }, { clave: "bass", rol: "ac", c: comp("c3:qd g2:8 g2:qd c3:8 | c3:qd g2:8 g2:qd c3:8") }] } },
  jazz: { tempo: 138, inst: "bajo", perc: [0, 4, 8, 12].flatMap(b => [[b, "plato"], [b + 1, "plato"], [b + 1.67, "plato"], [b + 2, "plato"], [b + 3, "plato"], [b + 3.67, "plato"]]), S: { compas: [4, 4], acordes: ["Dm7", "G7", "Cmaj7", "Am7"], p: [{ clave: "bass", rol: "ac", c: comp("d3:q e3:q f3:q a3:q | g3:q f3:q d3:q b2:q | c3:q e3:q g3:q b3:q | a3:q g3:q e3:q c3:q") }] } },
  cine: { tempo: 100, inst: "cuerdas", S: { compas: [4, 4], acordes: ["Am", "F/A"], p: [{ clave: "treble", rol: "ac", c: comp("a4:8 e4:8 c4:8 e4:8 a4:8 e4:8 c4:8 e4:8 | a4:8 f4:8 c4:8 f4:8 a4:8 f4:8 c4:8 f4:8") }, { clave: "bass", rol: "ac", c: comp("a2:w | a2:w") }] } }
};

const BASE = { grave: 31, medio: 43, agudo: 55 };
// Acorde en posición cerrada con la nota `inv` en el bajo, desde `base` hacia arriba.
function voicing(ac, inv, base) {
  const pcs = ACORDES[ac].n, i = inv % pcs.length, out = [];
  let m = base; while (m % 12 !== pcs[i]) m++;
  out.push(m);
  for (let j = 1; j < pcs.length; j++) { const pc = pcs[(i + j) % pcs.length]; do m++; while (m % 12 !== pc); out.push(m); }
  return out;
}
const mov = (a, b) => b.reduce((s, x) => s + Math.min(...a.map(y => Math.abs(x - y))), 0);
// Inversiones que reducen el movimiento de cada voz respecto del acorde anterior.
function sugerirInversiones(acs, base) {
  let prev = voicing(acs[0], 0, base); const r = [0];
  for (let i = 1; i < acs.length; i++) {
    let mejor = 0, c = 1e9;
    ACORDES[acs[i]].n.forEach((_, v) => { const x = mov(prev, voicing(acs[i], v, base)); if (x < c) { c = x; mejor = v; } });
    r.push(mejor); prev = voicing(acs[i], mejor, base);
  }
  return r;
}
const FIGURAS = { redondas: "Redondas", blancas: "Blancas", negras: "Negras", corcheas: "Corcheas", sincopa: "Síncopa (corchea, negra, corchea)" };
const FIG_TIPO = {
  bloque: ["redondas", "blancas", "negras", "corcheas", "sincopa"], arpegio: ["corcheas", "negras"], alberti: ["corcheas", "negras"],
  bajoacorde: ["negras", "corcheas", "blancas"], ostinato: ["corcheas", "negras", "sincopa"], pedal: ["redondas", "blancas", "negras"], contrapunto: ["negras", "blancas"]
};
const CONTRA = {
  negras: "c3:q b2:q c3:q e3:q | c3:q e3:q c3:q a2:q | a2:q c3:q a2:q f2:q | g2:q d3:q b2:q d3:q | e3:q e3:q c3:q e3:q | f3:q a3:q g3:q a3:q | b3:q a3:q g3:q g3:q | c3:w",
  blancas: "c3:h g3:h | c4:w | a3:h f3:h | g3:h b3:h | e3:h c3:h | f3:h a3:h | b3:h g3:h | c3:w"
};
const slots = (fig, beats) => ({ redondas: [beats === 3 ? "hd" : "w"], blancas: beats === 3 ? ["h", "q"] : ["h", "h"], negras: Array(beats).fill("q"), corcheas: Array(beats * 2).fill("8"), sincopa: ["8", "q", "8", "8", "q", "8"] }[fig]);

// Genera los compases del acompañamiento para una lista de acordes.
function acompana(tipo, acs, { figura, inv = [], registro = "medio", beats = 4 } = {}) {
  const base = BASE[registro], oct = base - 43;
  figura = figura || FIG_TIPO[tipo][0];
  if (tipo === "contrapunto") return comp(CONTRA[figura] || CONTRA.negras).map(b => b.map(n => ({ ...n, k: n.k.map(m => m + oct) })));
  const sl = slots(figura, beats);
  return acs.map((ac, i) => {
    const v = voicing(ac, inv[i] || 0, base), x = v.length - 1, n = ACORDES[ac].n;
    const pon = f => sl.map((d, j) => ({ k: f(j), d }));
    if (tipo === "bloque") return pon(() => v);
    if (tipo === "arpegio") { const o = x === 3 ? [0, 1, 2, 3, 2, 1, 2, 1] : [0, 1, 2, 1, 0, 1, 2, 1]; return pon(j => [v[o[j % 8]]]); }
    if (tipo === "alberti") { const o = x === 3 ? [0, 3, 2, 3, 0, 3, 1, 3] : [0, 2, 1, 2]; return pon(j => [v[o[j % o.length]]]); }
    if (tipo === "pedal") {
      const p = 48 + oct, arr = { C: [52, 55], Am: [52, 57], F: [53, 57], G7: [53, 55, 59], G: [50, 55, 59], Dm: [50, 53, 57], Em: [52, 55, 59] }[ac];
      return pon(() => [p, ...arr.map(m => m + oct)]);
    }
    // bajo entre Fa2 y Mi3
    let b = 41 + oct; while (b % 12 !== n[(inv[i] || 0) % n.length]) b++;
    if (tipo === "ostinato") { let q = b + 1; const quinta = (inv[i] || 0) % n.length === 2 ? n[0] : n[2]; while (q % 12 !== quinta) q++; const o = [b, q, b + 12, q]; return pon(j => [o[figura === "sincopa" ? j % 3 : j % 4]]); }
    // bajo y acorde
    const tri = n.length === 4 ? [n[1], n[2], n[3]] : n; let mejor, md = 99;
    for (let s = b + 3; s < b + 20; s++) if (tri.includes(s % 12)) {
      const c = [s]; let m = s; while (c.length < 3) { m++; if (tri.includes(m % 12)) c.push(m); }
      const d = Math.abs((c[0] + c[1] + c[2]) / 3 - (53 + oct)); if (d < md) { md = d; mejor = c; }
    }
    let alt = b; { const q = (inv[i] || 0) % n.length === 2 ? n[0] : n[2]; while (alt % 12 !== q) alt++; if (alt - 12 >= 41 + oct) alt -= 12; }
    if (beats === 3) return [{ k: [b], d: "q" }, { k: mejor, d: "q" }, { k: mejor, d: "q" }];
    return pon(j => j % 2 ? mejor : [j % 4 === 2 ? alt : b]);
  });
}
const nombreAc = (ac, inv, tipo) => {
  if (tipo === "pedal") return ac === "C" ? "C" : ac + "/C";
  const n = ACORDES[ac].n, i = (inv || 0) % n.length; return i && tipo !== "contrapunto" ? ac + "/" + NOMB[n[i]].toUpperCase() : ac;
};
const LAB0 = { tipo: "bloque", figura: "redondas", inv: [0, 0, 0, 0, 0, 0, 0, 0], registro: "medio", inst: "piano", instMel: "flauta", tempo: 84, din: "mp", art: "normal" };
function partituraLab(c) {
  const ac = acompana(c.tipo, PROG, { figura: c.figura, inv: c.inv, registro: c.registro });
  return {
    compas: [4, 4], acordes: PROG.map((a, i) => nombreAc(a, c.inv[i], c.tipo)), grados: GRADOS, tempo: c.tempo, din: c.din, art: c.art,
    p: [{ clave: "treble", rol: "mel", c: MELODIA }, { clave: c.registro === "agudo" ? "treble" : "bass", rol: "ac", art: c.art, c: ac }]
  };
}
const DIN = { p: .38, mp: .52, mf: .68, f: .88 };
// Convierte la partitura en eventos sonoros. pistas: {mel:{inst,vol}, ac:{inst,vol}} ; vol 0 = silencio
function eventos(S, pistas = {}) {
  const ev = []; const bl = S.compas[0] * 4 / S.compas[1];
  S.p.forEach((p, pi) => {
    const o = { inst: "piano", vol: .7, ...(pistas[p.rol] || {}) };
    p.c.forEach((b, ci) => {
      let t = ci * bl;
      b.forEach((n, ni) => {
        const d = DUR[n.d], art = p.art || "normal";
        if (!n.r) ev.push({ t, d: d * ({ staccato: .42, legato: 1.04, acento: .9, normal: .94 }[art]), m: n.k, v: o.vol * (art === "acento" && t % bl === 0 ? 1.3 : 1), inst: o.inst, p: pi, c: ci, i: ni, rol: p.rol });
        t += d;
      });
    });
  });
  return ev.sort((a, b) => a.t - b.t);
}
const largo = S => S.p[0].c.length * S.compas[0] * 4 / S.compas[1];

// Observaciones formativas para el laboratorio (no reemplazan la rúbrica docente)
function analizaLab(c) {
  const S = partituraLab(c), ac = S.p[1].c, r = [];
  const ok = ac.every(b => Math.abs(b.reduce((s, n) => s + DUR[n.d], 0) - 4) < 1e-9);
  r.push([ok, ok ? "Los ocho compases suman cuatro tiempos." : "Hay compases incompletos."]);
  r.push([JSON.stringify(S.p[0].c) === HUELLA_MELODIA, "La melodía original se conserva intacta."]);
  const bajo = ac.map(b => Math.min(...b.flatMap(n => n.k))); const saltos = bajo.slice(1).map((x, i) => Math.abs(x - bajo[i]));
  const conj = saltos.filter(x => x <= 2).length, gran = saltos.filter(x => x > 7).length;
  if (c.tipo === "pedal") r.push([true, "El bajo permanece en Do: revisa que la tensión de G7/C sea intencional."]);
  else r.push([gran === 0, gran ? `El bajo da ${gran} salto(s) mayores que una quinta. Prueba otra inversión.` : conj >= 3 ? `Bajo muy cantable: ${conj} de 7 enlaces son conjuntos o repetidos.` : "El bajo no da saltos mayores que una quinta."]);
  const em = eventos({ ...S, p: [S.p[0]] }), ea = eventos({ ...S, p: [S.p[1]] }); let cruces = 0;
  em.forEach(m => { if (ea.some(a => a.t < m.t + m.d && a.t + a.d > m.t && Math.max(...a.m) > m.m[0])) cruces++; });
  r.push([cruces <= 3, cruces > 3 ? `El acompañamiento sube por encima de la melodía en ${cruces} notas. Baja el registro.` : "Los planos están separados: la melodía se distingue."]);
  if (c.registro === "grave" && c.tipo !== "contrapunto") r.push([false, "Registro grave: los acordes cerrados suenan densos. Funciona mejor con bajo y acorde u ostinato."]);
  if (c.din === "f") r.push([false, "Dinámica f: comprueba que no tape la melodía."]);
  return r;
}

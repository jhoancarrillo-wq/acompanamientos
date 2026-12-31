// Dibujo de partituras con VexFlow. Devuelve {svg, notas: "p-c-i" → elemento}
const VF_ = Vex.Flow;
function dibujar(el, S, op = {}) {
  const o = { ancho: 0, compasMin: 150, titulos: true, grados: false, oculto: null, escala: 1, tinta: "#1b2440", ...op };
  el.innerHTML = "";
  const nc = S.p[0].c.length, den = Math.max(...S.p.flatMap(p => p.c.map(b => b.length)));
  // En pantallas angostas se reduce el pentagrama para mostrar dos compases por renglón
  if (!op.escala && !op.ancho && nc >= 2 && el.clientWidth < 520 && !Estado.ajustes.grande) o.escala = den > 4 ? .62 : .82;
  const W = Math.max(230, (o.ancho || el.clientWidth || 640) / o.escala);
  const densidad = i => Math.max(...S.p.map(p => p.c[i].length));
  const minimo = i => Math.max(o.compasMin, 34 + densidad(i) * 25);
  const cab = 78, sist = []; let fila = [], usado = 0;
  for (let i = 0; i < nc; i++) {
    const m = minimo(i);
    if (fila.length && (usado + m > W - cab - 14 || (o.porSistema && fila.length >= o.porSistema))) { sist.push(fila); fila = []; usado = 0; }
    fila.push(i); usado += m;
  }
  sist.push(fila);
  // Sistemas equilibrados: 4, 2 o 1 compases por renglón, según la frase
  if (sist.length > 1 && !o.porSistema && nc % 2 === 0) { const c = Math.min(...sist.slice(0, -1).map(f => f.length)), n = c >= 4 ? 4 : c >= 2 ? 2 : 1; sist.length = 0; for (let i = 0; i < nc; i += n) sist.push(Array.from({ length: Math.min(n, nc - i) }, (_, k) => i + k)); }
  const doble = S.p.length > 1, altoS = doble ? 266 : (o.grados ? 158 : 138), extra = doble ? 6 : 0;
  const r = new VF_.Renderer(el, VF_.Renderer.Backends.SVG); r.resize(W, sist.length * altoS + extra + 6);
  const ctx = r.getContext(); ctx.setFillStyle(o.tinta); ctx.setStrokeStyle(o.tinta);
  const notas = {};
  sist.forEach((fil, si) => {
    let x = doble ? 14 : 4; const y = si * altoS + 18, util = W - x - 6;
    const tot = fil.reduce((s, i) => s + minimo(i), 0);
    const anchoB = fil.map((i, k) => (util - cab) * minimo(i) / tot + (k === 0 ? cab : 0));
    fil.forEach((ci, k) => {
      const staves = S.p.map((p, pi) => {
        const st = new VF_.Stave(x, y + pi * 104, anchoB[k]);
        if (k === 0) { st.addClef(p.clave); if (si === 0) st.addTimeSignature(S.compas.join("/")); }
        if (ci === nc - 1) st.setEndBarType(VF_.Barline.type.END);
        st.setStyle({ strokeStyle: "#7c849b", fillStyle: o.tinta });
        return st;
      });
      const xi = Math.max(...staves.map(s => s.getNoteStartX())); staves.forEach(s => { s.setNoteStartX(xi); s.setContext(ctx).draw(); });
      if (doble) {
        const con = t => new VF_.StaveConnector(staves[0], staves[1]).setType(t).setContext(ctx).draw();
        con(k === 0 ? "singleLeft" : "singleLeft"); if (k === 0) con("brace"); con(ci === nc - 1 ? "boldDoubleRight" : "singleRight");
      }
      const voces = S.p.map((p, pi) => {
        const ns = p.c[ci].map(n => {
          const punto = n.d.length > 1 && n.d.endsWith("d"), d = punto ? n.d.slice(0, -1) : n.d;
          const sn = new VF_.StaveNote({ clef: p.clave, keys: n.r ? [p.clave === "bass" ? "d/3" : "b/4"] : n.k.map(clave), duration: d + (n.r ? "r" : ""), dots: punto ? 1 : 0, auto_stem: true });
          if (punto) VF_.Dot.buildAndAttach([sn], { all: true });
          if (!n.r && p.art === "staccato" && DUR[n.d] <= 2) sn.addModifier(new VF_.Articulation("a.").setPosition(sn.getStemDirection() === 1 ? 4 : 3));
          return sn;
        });
        if (p.art === "acento" && ns[0] && !p.c[ci][0].r) ns[0].addModifier(new VF_.Articulation("a>").setPosition(ns[0].getStemDirection() === 1 ? 4 : 3));
        const v = new VF_.Voice({ num_beats: S.compas[0], beat_value: S.compas[1] }).setStrict(true).addTickables(ns);
        VF_.Accidental.applyAccidentals([v], "C");
        const vigas = VF_.Beam.generateBeams(ns, { groups: [new VF_.Fraction(1, 4)], beam_rests: false });
        return { v, ns, vigas, pi };
      });
      const f = new VF_.Formatter(); voces.forEach(z => f.joinVoices([z.v]));
      f.format(voces.map(z => z.v), Math.max(60, x + anchoB[k] - xi - 22));
      voces.forEach(z => {
        z.v.draw(ctx, staves[z.pi]); z.vigas.forEach(b => b.setContext(ctx).draw());
        z.ns.forEach((n, i) => { const g = n.getSVGElement(); if (g) { g.classList.add("nota"); g.dataset.k = `${z.pi}-${ci}-${i}`; notas[g.dataset.k] = g; } });
      });
      if (o.titulos && S.acordes && S.acordes[ci]) { ctx.save(); ctx.setFont("Arial, sans-serif", 14, "bold"); ctx.setFillStyle(o.tinta); ctx.fillText(S.acordes[ci], xi + 2, y + 14); ctx.restore(); }
      if (o.grados && S.grados) { ctx.save(); ctx.setFont("Arial, sans-serif", 12); ctx.setFillStyle("#52677b"); ctx.fillText(S.grados[ci], xi + 2, y + (doble ? 228 : 124)); ctx.restore(); }
      x += anchoB[k];
    });
    if (si === 0 && S.din) { ctx.save(); ctx.setFont("Times New Roman, serif", 17, "bold italic"); ctx.setFillStyle(o.tinta); ctx.fillText(S.din, 60, y + 124); ctx.restore(); }
  });
  const svg = el.querySelector("svg"), h = sist.length * altoS + extra + 6;
  svg.setAttribute("viewBox", `0 0 ${W} ${h}`); svg.setAttribute("width", "100%"); svg.removeAttribute("height"); svg.style.cssText = "display:block;width:100%;height:auto";
  svg.setAttribute("role", "img"); svg.setAttribute("aria-label", o.oculto || descripcion(S)); svg.dataset.w = W; svg.dataset.h = h;
  if (o.escala !== 1 && o.escala < 1) svg.style.maxWidth = "100%";
  return { svg, notas };
}
const descripcion = S => `Partitura en ${S.compas.join("/")}. ` + S.p.map(p => `Clave de ${p.clave === "bass" ? "Fa" : "Sol"}: ` + p.c.map(b => b.map(n => n.r ? "silencio" : n.k.map(m => solfeo(m)).join("-")).join(", ")).join("; ")).join(". ");
function iluminar(dib, ev, on) { const g = dib && dib.notas[`${ev.p}-${ev.c}-${ev.i}`]; if (g) g.classList.toggle("suena", on); }

// Representación visual del sonido (alternativa accesible): tiempo → horizontal, altura → vertical
function rollo(el, evs, dur) {
  const ms = evs.flatMap(e => e.m), lo = Math.min(...ms) - 2, hi = Math.max(...ms) + 2, H = 150, W = 640;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de alturas en el tiempo: ${evs.slice(0, 12).map(e => e.m.map(m => solfeo(m)).join("-")).join(", ")}…" class="rollo">` +
    Array.from({ length: Math.ceil(dur) }, (_, i) => `<line x1="${i / dur * W}" x2="${i / dur * W}" y1="0" y2="${H}" class="${i % 4 ? "" : "f"}"/>`).join("") +
    evs.flatMap((e, j) => e.m.map(m => `<rect data-j="${j}" class="${e.rol}" x="${e.t / dur * W + 1}" width="${Math.max(4, e.d / dur * W - 2)}" y="${H - (m - lo + 1) / (hi - lo) * H}" height="${Math.max(4, H / (hi - lo) - 1)}" rx="2"/>`)).join("") + "</svg>";
}

// Exportación real: WAV, MIDI, MusicXML y PDF
const Exportar = {
  bajar(datos, nombre, tipo) { const b = datos instanceof Blob ? datos : new Blob([datos], { type: tipo }), a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = nombre; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); },
  async wav(evs, dur, tempo) {
    const sr = 44100, seg = dur * 60 / tempo + 1.6, C = window.OfflineAudioContext || window.webkitOfflineAudioContext, ctx = new C(2, Math.ceil(sr * seg), sr), out = Audio_.cadena(ctx);
    evs.forEach(e => e.v > 0 && e.m.forEach(m => Audio_.nota(ctx, out, e.inst, m, .05 + e.t * 60 / tempo, e.d * 60 / tempo, e.v / Math.pow(e.m.length, .35))));
    const b = await ctx.startRendering(), n = b.length, dv = new DataView(new ArrayBuffer(44 + n * 4)), s = (o, t) => [...t].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
    s(0, "RIFF"); dv.setUint32(4, 36 + n * 4, true); s(8, "WAVEfmt "); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 2, true); dv.setUint32(24, sr, true); dv.setUint32(28, sr * 4, true); dv.setUint16(32, 4, true); dv.setUint16(34, 16, true); s(36, "data"); dv.setUint32(40, n * 4, true);
    const l = b.getChannelData(0), r = b.getChannelData(1); for (let i = 0; i < n; i++) { dv.setInt16(44 + i * 4, Math.max(-1, Math.min(1, l[i])) * 32767, true); dv.setInt16(46 + i * 4, Math.max(-1, Math.min(1, r[i])) * 32767, true); }
    return new Blob([dv], { type: "audio/wav" });
  },
  GM: { piano: 0, guitarra: 24, cuerdas: 48, flauta: 73, marimba: 12, bajo: 32, clave: 6 },
  midi(S, tempo, pistas) {
    const vlq = n => { const o = [n & 127]; while (n >>= 7) o.unshift(n & 127 | 128); return o; }, txt = t => [...unescape(encodeURIComponent(t))].map(c => c.charCodeAt(0)), PPQ = 480;
    const chunk = d => [77, 84, 114, 107, d.length >>> 24 & 255, d.length >> 16 & 255, d.length >> 8 & 255, d.length & 255, ...d], us = Math.round(6e7 / tempo);
    const tr = [chunk([0, 255, 81, 3, us >> 16 & 255, us >> 8 & 255, us & 255, 0, 255, 88, 4, S.compas[0], Math.log2(S.compas[1]), 24, 8, 0, 255, 47, 0])];
    S.p.forEach((p, ch) => {
      const pi = pistas[p.rol], E = []; eventos({ ...S, p: [p] }, pistas).forEach(e => e.m.forEach(m => { const a = Math.round(e.t * PPQ), b = Math.round((e.t + Math.min(e.d, 99)) * PPQ) - 1, v = Math.max(1, Math.min(127, Math.round(e.v * 120))); E.push([a, 1, 144 | ch, m, v], [b, 0, 128 | ch, m, 0]); }));
      E.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const nm = txt(p.rol === "mel" ? "Melodía" : "Acompañamiento"); let d = [0, 255, 3, nm.length, ...nm, 0, 192 | ch, this.GM[pi.inst] || 0], l = 0; E.forEach(([t, , s, m, v]) => { d.push(...vlq(t - l), s, m, v); l = t; }); d.push(0, 255, 47, 0); tr.push(chunk(d));
    });
    return new Uint8Array([77, 84, 104, 100, 0, 0, 0, 6, 0, 1, 0, tr.length, PPQ >> 8, PPQ & 255, ...tr.flat()]);
  },
  xml(S, tempo, titulo, autor) {
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])), T = { w: "whole", h: "half", q: "quarter", 8: "eighth", 16: "16th" };
    const arm = a => { const m = /^([A-G])(m7|maj7|m|7)?(?:\/([A-G]))?/.exec(a || ""); if (!m) return ""; const k = { "": "major", m: "minor", 7: "dominant", maj7: "major-seventh", m7: "minor-seventh" }[m[2] || ""]; return `<harmony><root><root-step>${m[1]}</root-step></root><kind text="${m[2] || ""}">${k}</kind>${m[3] ? `<bass><bass-step>${m[3]}</bass-step></bass>` : ""}</harmony>`; };
    const nota = (n, p, prim) => {
      const pt = n.d.length > 1 && n.d.endsWith("d"), d = pt ? n.d.slice(0, -1) : n.d, du = DUR[n.d] * 4, fin = `<duration>${du}</duration><voice>1</voice><type>${T[d]}</type>${pt ? "<dot/>" : ""}`;
      if (n.r) return `<note><rest/>${fin}</note>`; const ar = p.art === "staccato" ? "<staccato/>" : p.art === "acento" && prim ? "<accent/>" : "";
      return n.k.map((m, i) => { const s = NOMB[m % 12]; return `<note>${i ? "<chord/>" : ""}<pitch><step>${s[0].toUpperCase()}</step>${s[1] ? "<alter>1</alter>" : ""}<octave>${Math.floor(m / 12) - 1}</octave></pitch>${fin}${ar && !i ? `<notations><articulations>${ar}</articulations></notations>` : ""}</note>`; }).join("");
    };
    return `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n<score-partwise version="3.1"><work><work-title>${esc(titulo)}</work-title></work><identification><creator type="arranger">${esc(autor)}</creator></identification><part-list>${S.p.map((p, i) => `<score-part id="P${i + 1}"><part-name>${p.rol === "mel" ? "Melodía" : "Acompañamiento"}</part-name></score-part>`).join("")}</part-list>` +
      S.p.map((p, i) => `<part id="P${i + 1}">` + p.c.map((b, j) => `<measure number="${j + 1}">${j ? "" : `<attributes><divisions>4</divisions><key><fifths>0</fifths></key><time><beats>${S.compas[0]}</beats><beat-type>${S.compas[1]}</beat-type></time><clef><sign>${p.clave === "bass" ? "F" : "G"}</sign><line>${p.clave === "bass" ? 4 : 2}</line></clef></attributes>${i ? "" : `<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit><per-minute>${tempo}</per-minute></metronome></direction-type><sound tempo="${tempo}"/></direction>`}${i && S.din ? `<direction placement="below"><direction-type><dynamics><${S.din}/></dynamics></direction-type></direction>` : ""}`}${i ? "" : arm(S.acordes[j])}${b.map((n, z) => nota(n, p, z === 0)).join("")}${j === p.c.length - 1 ? '<barline location="right"><bar-style>light-heavy</bar-style></barline>' : ""}</measure>`).join("") + "</part>").join("") + "</score-partwise>";
  },
  // Partitura → imagen nítida para el PDF
  async imagen(S, op = {}) {
    const d = document.createElement("div"); d.style.cssText = "position:absolute;left:-9999px;top:0;width:1060px"; document.body.append(d);
    const { svg } = dibujar(d, S, { ancho: 1060, porSistema: 4, grados: true, ...op }), w = +svg.dataset.w, h = +svg.dataset.h; svg.setAttribute("width", w); svg.setAttribute("height", h); svg.style.cssText = "";
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg"); const u = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" })); d.remove();
    const im = new Image(); await new Promise((r, x) => { im.onload = r; im.onerror = x; im.src = u; }); const c = document.createElement("canvas"); c.width = w * 2; c.height = h * 2; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
    return { url: c.toDataURL("image/png"), prop: h / w };
  },
  limpio: s => String(s ?? "").replace(/[–—]/g, "-").replace(/→/g, "->").replace(/♯/g, "#").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/…/g, "...").replace(/[^\x09\x0a\x20-\x7e\xa1-\xff]/g, ""),
  async logo() { if (this._l) return this._l; const im = new Image(); im.src = "img/logo.png"; await im.decode(); const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; c.getContext("2d").drawImage(im, 0, 0); return this._l = c.toDataURL("image/png"); },
  // Pequeño maquetador de PDF
  async doc(titulo, sub) {
    const { jsPDF } = jspdf, P = new jsPDF({ unit: "mm", format: "a4" }), L = this.limpio, m = 18, W = 174, yo = this; let y = 0, lg = null; try { lg = await this.logo(); } catch (e) { }
    const cab = () => { P.setFillColor(40, 53, 90); P.rect(0, 0, 210, 5, "F"); if (lg) P.addImage(lg, "PNG", m, 9, 20, 20.5); P.setFont("helvetica", "bold").setFontSize(9).setTextColor(180, 10, 107); P.text(L(CONFIG.institucion.toUpperCase()), 44, 14); P.setFont("helvetica", "normal").setTextColor(70, 80, 100); P.text(L(CONFIG.asignatura + " | " + CONFIG.unidad), 44, 19); P.text(L("Docente: " + CONFIG.docente), 44, 24); y = 38; };
    const pie = () => { const n = P.getNumberOfPages(); for (let i = 1; i <= n; i++) { P.setPage(i); P.setDrawColor(180, 10, 107).line(m, 286, 192, 286); P.setFont("helvetica", "normal").setFontSize(8).setTextColor(90, 100, 120); P.text(L(CONFIG.tema), m, 291); P.text(`${i} / ${n}`, 192, 291, { align: "right" }); } };
    const D = {
      P, get y() { return y; }, nueva() { P.addPage(); cab(); }, cabe(h) { if (y + h > 280) this.nueva(); },
      h(t, s = 13) { this.cabe(16); P.setFont("helvetica", "bold").setFontSize(s).setTextColor(40, 53, 90); const l = P.splitTextToSize(L(t), W); P.text(l, m, y); y += l.length * s * .42 + 2.5; },
      t(t, { s = 10, b, c = [40, 48, 66] } = {}) { P.setFont("helvetica", b ? "bold" : "normal").setFontSize(s); P.splitTextToSize(L(t), W).forEach(l => { this.cabe(6); P.setFont("helvetica", b ? "bold" : "normal").setFontSize(s).setTextColor(...c); P.text(l, m, y); y += s * .47; }); y += 1.5; },
      tabla(cols, filas) { const fila = (f, k) => { P.setFont("helvetica", k ? "bold" : "normal").setFontSize(8.5); const cel = f.map((x, i) => P.splitTextToSize(L(x), cols[i].w - 3)), h = Math.max(...cel.map(c => c.length)) * 3.9 + 3; if (y + h > 280) { this.nueva(); fila(cols.map(c => c.n), true); P.setFont("helvetica", "normal").setFontSize(8.5); } let x = m; if (k) P.setFillColor(40, 53, 90); else P.setFillColor(...(par++ % 2 ? [248, 250, 252] : [235, 243, 244])); P.rect(m, y - 4, W, h, "F"); P.setTextColor(...(k ? [255, 255, 255] : [40, 48, 66])); cel.forEach((c, i) => { P.text(c, x + 1.5, y); x += cols[i].w; }); y += h; }; let par = 0; fila(cols.map(c => c.n), true); filas.forEach(f => fila(f)); y += 4; },
      img(i, w = W) { const h = w * i.prop; this.cabe(h + 2); P.addImage(i.url, "PNG", m, y - 3, w, h); y += h + 2; }, esp(n) { y += n; }, blob() { pie(); return P.output("blob"); }
    };
    cab(); D.h(titulo, 17); if (sub) D.t(sub, { c: [90, 100, 120] }); return D;
  }
};

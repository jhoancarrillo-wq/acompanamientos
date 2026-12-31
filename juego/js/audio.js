// Síntesis propia con Web Audio: no se usa ninguna grabación.
const Audio_ = {
  ctx: null, salida: null, activo: null, bufs: {},
  abrir() {
    if (!this.ctx) { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.salida = this.cadena(this.ctx); }
    if (this.ctx.state !== "running") this.ctx.resume();
    return this.ctx;
  },
  cadena(ctx) {
    const g = ctx.createGain(); g.gain.value = .55; const c = ctx.createDynamicsCompressor(); c.threshold.value = -16; c.ratio.value = 3;
    const L = ctx.sampleRate * 1.5 | 0, ir = ctx.createBuffer(2, L, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / L, 3.2); }
    const cv = ctx.createConvolver(); cv.buffer = ir; const w = ctx.createGain(); w.gain.value = .16;
    g.connect(c); g.connect(cv); cv.connect(w); w.connect(c); c.connect(ctx.destination); return g;
  },
  hz: m => 440 * Math.pow(2, (m - 69) / 12),
  cuerda(ctx, m) {
    const k = m + "@" + ctx.sampleRate; if (this.bufs[k]) return this.bufs[k];
    const sr = ctx.sampleRate, N = sr / this.hz(m), P = Math.floor(N - .5), fr = N - .5 - P, len = sr * 2.4 | 0, b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0);
    let l = 0; const ex = Array.from({ length: P + 2 }, () => l = l * .45 + (Math.random() * 2 - 1) * .55);
    for (let i = 0; i < len; i++) { if (i <= P + 1) d[i] = ex[i]; else { const y = i - P, a = d[y] * (1 - fr) + d[y - 1] * fr, c = d[y - 1] * (1 - fr) + (d[y - 2] || 0) * fr; d[i] = (a + c) * .4985; } }
    let mx = 0; for (let i = 0; i < len; i++) mx = Math.max(mx, Math.abs(d[i])); for (let i = 0; i < len; i++) d[i] /= mx || 1;
    return this.bufs[k] = b;
  },
  nota(ctx, out, inst, m, t, dur, vol) {
    const f = this.hz(m), g = ctx.createGain(), fin = [], osc = (tipo, fr, gan, det = 0) => { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = tipo; o.frequency.value = fr; o.detune.value = det; a.gain.value = gan; o.connect(a); fin.push(o); return a; };
    const fil = fr => { const q = ctx.createBiquadFilter(); q.type = "lowpass"; q.frequency.value = fr; return q; };
    let rel = .12, A = .004, V = vol * .3; g.gain.setValueAtTime(0, t);
    if (inst === "guitarra" || inst === "clave") {
      const s = ctx.createBufferSource(); s.buffer = this.cuerda(ctx, m); const q = ctx.createBiquadFilter(); q.type = inst === "clave" ? "highpass" : "lowpass"; q.frequency.value = inst === "clave" ? 500 : 3200;
      s.connect(q).connect(g); V = vol * (inst === "clave" ? .42 : .5); fin.push(s); g.gain.linearRampToValueAtTime(V, t + .003); g.gain.setValueAtTime(V, t + dur);
    } else if (inst === "cuerdas") {
      const q = fil(Math.min(2600, f * 5 + 500)); [-7, 0, 6].forEach(d => osc("sawtooth", f, .22, d).connect(q)); q.connect(g); A = Math.min(.09, dur * .3); rel = .28; V = vol * .34; g.gain.linearRampToValueAtTime(V, t + A); g.gain.setValueAtTime(V, t + dur);
    } else if (inst === "flauta") {
      const a = osc("sine", f, .9), b = osc("sine", f * 2, .16), c = osc("sine", f * 3, .05); [a, b, c].forEach(x => x.connect(g));
      const v = ctx.createOscillator(), vg = ctx.createGain(); v.frequency.value = 5; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * .005, t + .35); v.connect(vg); fin.slice().forEach(o => vg.connect(o.frequency)); fin.push(v);
      V = vol * .36; g.gain.linearRampToValueAtTime(V, t + .045); g.gain.setValueAtTime(V, t + dur); rel = .1;
    } else if (inst === "marimba") {
      osc("sine", f, .9).connect(g); const h = osc("sine", f * 4, .25); h.gain.setValueAtTime(.25, t); h.gain.exponentialRampToValueAtTime(.001, t + .1); h.connect(g); V = vol * .55; g.gain.linearRampToValueAtTime(V, t + .003); g.gain.exponentialRampToValueAtTime(.001, t + Math.max(.35, 1.4 - m / 90)); dur = 1.1;
    } else if (inst === "bajo") {
      const q = fil(700); osc("triangle", f, .9).connect(q); osc("sine", f, .5).connect(q); osc("sawtooth", f, .1).connect(q); q.connect(g); V = vol * .62; g.gain.linearRampToValueAtTime(V, t + .008); g.gain.exponentialRampToValueAtTime(V * .35, t + Math.max(.3, dur));
    } else { // piano
      const q = fil(5200); q.frequency.setValueAtTime(Math.min(7000, f * 9), t); q.frequency.exponentialRampToValueAtTime(Math.min(1800, f * 3) + 200, t + .9); [[1, .6], [2, .26], [3, .13], [4, .07], [5, .04], [6.03, .025]].forEach(([n, a], i) => osc("sine", f * n * (1 + n * n * .00012), a, i ? 0 : 2).connect(q)); osc("sine", f, .22, -3).connect(q); q.connect(g);
      V = vol * .42; const dec = 3.6 - (m - 36) / 26; g.gain.linearRampToValueAtTime(V, t + .005); g.gain.exponentialRampToValueAtTime(Math.max(.0008, V * Math.exp(-dur / dec * 2.2)), t + Math.max(.03, dur));
    }
    if (inst !== "marimba") { g.gain.setTargetAtTime(0, t + dur, rel / 3); }
    g.connect(out); fin.forEach(o => { o.start(t); o.stop(t + dur + rel * 2); }); return { g, fin };
  },
  perc(ctx, out, s, t, vol = .7) {
    const g = ctx.createGain(); g.connect(out);
    if (s === "bombo" || s === "click" || s === "clack") {
      const o = ctx.createOscillator(), b = s === "bombo"; o.type = b ? "sine" : "square"; o.frequency.setValueAtTime(b ? 130 : s === "click" ? 1500 : 1050, t); if (b) o.frequency.exponentialRampToValueAtTime(48, t + .14);
      g.gain.setValueAtTime(vol * (b ? 1 : .11), t); g.gain.exponentialRampToValueAtTime(.001, t + (b ? .32 : .04)); o.connect(g); o.start(t); o.stop(t + .4); return { g, fin: [o] };
    }
    const n = ctx.sampleRate * .12 | 0, k = "ruido" + ctx.sampleRate; if (!this.bufs[k]) { const b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.bufs[k] = b; }
    const z = ctx.createBufferSource(), q = ctx.createBiquadFilter(); z.buffer = this.bufs[k]; q.type = "highpass"; q.frequency.value = s === "plato" ? 7000 : 2500;
    g.gain.setValueAtTime(vol * .22, t); g.gain.exponentialRampToValueAtTime(.001, t + .1); z.connect(q).connect(g); z.start(t); return { g, fin: [z] };
  },
  // Reproduce con anticipación; tempo y bucle pueden cambiar en vivo.
  tocar({ evs, dur, tempo = 90, bucle = false, perc = [], metro = false, pulsos = 4, cadaPaso, alSonar, alFin }) {
    this.parar(); const ctx = this.abrir(), yo = { tempo, bucle, metro, viva: true, nodos: [], cola: [] };
    yo.lista = () => [...(typeof evs === "function" ? evs() : evs).map(e => ({ ...e, z: "n" })), ...(typeof perc === "function" ? perc() : perc).map(([t, s]) => ({ t, s, z: "p" })), ...(cadaPaso ? Array.from({ length: Math.round(dur * cadaPaso.por) }, (_, i) => ({ t: i / cadaPaso.por, paso: i, z: "x" })) : []), ...Array.from({ length: Math.ceil(dur) }, (_, i) => ({ t: i, z: "m", f: i % pulsos === 0 }))].sort((a, b) => a.t - b.t);
    let L = yo.lista(), i = 0, base = ctx.currentTime + .12, tb = 0; // base = instante del tiempo musical tb
    const cuando = t => base + (t - tb) * 60 / yo.tempo;
    yo.fijar = c => { if (c.tempo) { const a = ctx.currentTime; const mt = tb + (a - base) * yo.tempo / 60; base = a; tb = mt; yo.tempo = c.tempo; } if ("metro" in c) yo.metro = c.metro; if ("bucle" in c) yo.bucle = c.bucle; };
    const paso = () => {
      if (!yo.viva) return; const lim = ctx.currentTime + .18;
      while (true) {
        if (i >= L.length) { if (yo.bucle) { base = cuando(dur); tb = 0; i = 0; L = yo.lista(); if (base > lim) break; continue; } if (ctx.currentTime > cuando(dur) + .25) { yo.parar(); alFin && alFin(); return; } break; }
        const e = L[i], t = cuando(e.t); if (t > lim) break; i++; const tt = Math.max(t, ctx.currentTime);
        if (e.z === "n") { if (e.v > 0) e.m.forEach(m => yo.nodos.push(this.nota(ctx, this.salida, e.inst, m, tt, e.d * 60 / yo.tempo, e.v / Math.pow(e.m.length, .35)))); if (alSonar) yo.cola.push([tt, () => alSonar(e, true)], [tt + e.d * 60 / yo.tempo * .92, () => alSonar(e, false)]); }
        else if (e.z === "p") yo.nodos.push(this.perc(ctx, this.salida, e.s, tt)); else if (e.z === "x") yo.cola.push([tt, () => cadaPaso.fn(e.paso)]); else if (yo.metro) yo.nodos.push(this.perc(ctx, this.salida, e.f ? "click" : "clack", tt));
      }
      if (yo.nodos.length > 200) yo.nodos.splice(0, 100);
    };
    const pinta = () => { const a = ctx.currentTime; yo.cola = yo.cola.filter(([t, f]) => { if (t <= a) { f(); return false; } return true; }); if (yo.viva || yo.cola.length) yo.raf = requestAnimationFrame(pinta); };
    yo.parar = () => { if (!yo.viva) return; yo.viva = false; clearInterval(yo.id); const a = ctx.currentTime; yo.nodos.forEach(n => { try { n.g.gain.cancelScheduledValues(a); n.g.gain.setTargetAtTime(0, a, .025); n.fin.forEach(o => o.stop(a + .15)); } catch (e) { } }); yo.cola.forEach(([, f]) => 0); if (alSonar) yo.lista().forEach(e => e.z === "n" && alSonar(e, false)); yo.cola = []; cancelAnimationFrame(yo.raf); if (this.activo === yo) this.activo = null; yo.alParar && yo.alParar(); };
    yo.id = setInterval(paso, 30); paso(); pinta(); this.activo = yo; return yo;
  },
  parar() { if (this.activo) this.activo.parar(); },
  suelta(m, inst = "piano", d = .7) { const c = this.abrir(); [].concat(m).forEach(x => this.nota(c, this.salida, inst, x, c.currentTime + .01, d, .6)); },
  efecto(tipo) {
    if (!Estado.ajustes.efectos) return; const c = this.abrir(), t = c.currentTime + .01;
    const s = { ok: [[79, 0], [84, .09]], mal: [[55, 0], [54, .12]], fin: [[72, 0], [76, .1], [79, .2], [84, .3]], clic: [[84, 0]] }[tipo] || [];
    s.forEach(([m, x]) => this.nota(c, this.salida, tipo === "mal" ? "bajo" : "marimba", m, t + x, .15, tipo === "clic" ? .15 : .4));
  }
};

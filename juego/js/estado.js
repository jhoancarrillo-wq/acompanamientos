// Progreso, calificación, insignias y guardado
const Almacen = { m: {}, get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return this.m[k] ?? null; } }, set(k, v) { this.m[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } } };
const FACTOR = { 1: 1, 2: 1.25, 3: 1.5 }, NIV = { 1: "Básico", 2: "Intermedio", 3: "Avanzado" };
const Estado = {
  s: null, ajustes: { grande: false, contraste: false, simple: false, visual: false, efectos: true, texto: 100, calma: false, ...(Almacen.get("csnm41:ajustes") || {}) },
  huella: e => (e.nombre + "|" + e.nivel + "|" + e.paralelo).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim(),
  entrar(e) {
    const k = "csnm41:e:" + this.huella(e), prev = Almacen.get(k);
    this.s = prev || { v: 1, id: (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 12)), est: e, creado: new Date().toISOString(), act: {}, xp: 0, insignias: [] };
    Almacen.set("csnm41:actual", k); this.k = k; this.guardar(false); return !!prev;
  },
  retomar() { const k = Almacen.get("csnm41:actual"), s = k && Almacen.get(k); if (s) { this.s = s; this.k = k; } return !!s; },
  salir() { this.enviarYa(); this.s = null; Almacen.set("csnm41:actual", null); },
  guardar(envia = true) { if (!this.s) return; this.s.actualizado = new Date().toISOString(); Almacen.set(this.k, this.s); if (envia) this.enviar(); },
  aj(k, v) { this.ajustes[k] = v; Almacen.set("csnm41:ajustes", this.ajustes); this.aplicar(); },
  aplicar() { const a = this.ajustes, r = document.documentElement; r.classList.toggle("grande", a.grande); r.classList.toggle("contraste", a.contraste); r.classList.toggle("simple", a.simple); r.classList.toggle("calma", a.calma); r.style.fontSize = a.texto + "%"; },
  a(id) { return this.s.act[id] || (this.s.act[id] = { intentos: 0, hecha: false, mejor: null, ok: 0, mal: 0, seg: 0, xp: 0 }); },
  hechas() { return ACTIVIDADES.filter(a => this.s.act[a.id]?.hecha); },
  progreso() { return Math.round(this.hechas().length / ACTIVIDADES.length * 100); },
  nivel(xp = this.s.xp) { let i = 0; NIVELES.forEach((n, j) => { if (xp >= n.xp) i = j; }); return i; },
  // Nota global: promedio de las actividades objetivas. Las no realizadas cuentan 0 en "total".
  notas() { const ob = ACTIVIDADES.filter(a => a.objetiva), h = ob.filter(a => this.s.act[a.id]?.hecha), sm = h.reduce((x, a) => x + this.s.act[a.id].mejor, 0); return { total: +(sm / ob.length).toFixed(2), realizadas: h.length ? +(sm / h.length).toFixed(2) : null, n: h.length, de: ob.length }; },
  tiempo(id, seg) { if (this.s && seg > 0) { this.a(id).seg += Math.round(seg); this.guardar(false); } },
  registrar(act, r) { // r: {nota, ok, mal, nivel, datos, errores}
    const a = this.a(act.id), antes = this.nivel(); a.intentos++; a.ok += r.ok || 0; a.mal += r.mal || 0; a.fecha = new Date().toISOString(); a.hecha = true;
    a.ultima = r.nota ?? null; if (act.objetiva) { if (a.mejor === null || r.nota > a.mejor) { a.mejor = +r.nota.toFixed(2); a.nivel = r.nivel; } } else a.pendiente = true;
    if (r.errores) a.errores = r.errores.slice(0, 12); if (r.datos) a.datos = r.datos;
    const v = Math.round((50 + (act.objetiva ? r.nota : 10) * 10) * (FACTOR[r.nivel] || 1)), gana = Math.max(0, v - a.xp) || 5; a.xp = Math.max(a.xp, v); this.s.xp += gana;
    const nuevas = INSIGNIAS.filter(i => !this.s.insignias.includes(i.id) && i.si(this.s, this)); nuevas.forEach(i => this.s.insignias.push(i.id));
    this.guardar(); return { gana, nuevas, sube: this.nivel() > antes ? NIVELES[this.nivel()] : null };
  },
  resumen() { const n = this.notas(), s = this.s; return { v: 1, id: s.id, est: s.est, creado: s.creado, actualizado: s.actualizado, xp: s.xp, nivel: NIVELES[this.nivel()].n, progreso: this.progreso(), nota: n.total, notaRealizadas: n.realizadas, seg: Object.values(s.act).reduce((x, a) => x + a.seg, 0), insignias: s.insignias, act: s.act }; },
  envio: "", enviar() { if (!CONFIG.urlResultados) return; clearTimeout(this._t); this._t = setTimeout(() => this.enviarYa(), 1500); },
  async enviarYa() {
    if (!CONFIG.urlResultados || !this.s) return; const c = JSON.stringify({ accion: "guardar", registro: this.resumen() });
    try { const r = await fetch(CONFIG.urlResultados, { method: "POST", body: c, headers: { "Content-Type": "text/plain;charset=utf-8" } }), j = await r.json(); if (!j.ok) throw 0; this.envio = "ok"; } catch (e) { this.envio = "error"; }
    document.dispatchEvent(new Event("envio"));
  }
};
const hecha = (s, ...ids) => ids.every(i => s.act[i]?.hecha), nota = (s, i) => s.act[i]?.mejor ?? 0;
const INSIGNIAS = [
  { id: "primera", n: "Primer compás", d: "Completa tu primera actividad", g: "𝄞", si: s => Object.values(s.act).some(a => a.hecha) },
  { id: "vocab", n: "Vocabulario afinado", d: "Completa la sopa, el crucigrama y las parejas", g: "Aa", si: s => hecha(s, "sopa", "cruci", "parejas") },
  { id: "oido", n: "Oído atento", d: "8 o más en Detective musical", g: "◉", si: s => nota(s, "detective") >= 8 },
  { id: "lector", n: "Lectura a primera vista", d: "9 o más en Identifica la partitura", g: "♫", si: s => nota(s, "partitura") >= 9 },
  { id: "cadencia", n: "Cadencia perfecta", d: "10 en Construye la progresión", g: "V–I", si: s => nota(s, "progresion") >= 9.99 },
  { id: "raices", n: "Raíces sonoras", d: "8 o más en la rueda de los géneros", g: "3/4", si: s => nota(s, "ruleta") >= 8 },
  { id: "pulso", n: "Pulso firme", d: "8 o más en el desafío rítmico", g: "♩", si: s => nota(s, "ritmo") >= 8 },
  { id: "voces", n: "Voces que se encuentran", d: "8 o más en conducción de voces", g: "⇄", si: s => nota(s, "voces") >= 8 },
  { id: "arreglista", n: "Tres versiones", d: "Entrega el laboratorio del arreglista", g: "A B C", si: s => hecha(s, "laboratorio") },
  { id: "escape", n: "Archivo recuperado", d: "Resuelve el escape room", g: "⚿", si: s => hecha(s, "escape") },
  { id: "avanzado", n: "Virtuosismo", d: "Supera con 8 una actividad en nivel avanzado", g: "ff", si: s => Object.values(s.act).some(a => a.nivel === 3 && a.mejor >= 8) },
  { id: "todo", n: "Obra completa", d: "Completa las 15 actividades", g: "𝄂", si: (s, E) => E.hechas().length === ACTIVIDADES.length }
];

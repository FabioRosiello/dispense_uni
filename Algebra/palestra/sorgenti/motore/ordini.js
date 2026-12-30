/* Insiemi ordinati finiti: coperture, inf e sup, reticoli, sottoreticoli trirettangoli e pentagonali,
   complementi, disegno del diagramma di Hasse. Funzioni pure: le usa la pagina e le prova lo script di verifica. */
const ORD = (() => {
  // el: elementi; le(a, b): a precede b; et(a): etichetta da mostrare
  function crea(el, le, et) {
    const n = el.length;
    return { el, n, L: el.map(a => el.map(b => !!le(a, b))), et: el.map(et || String) };
  }
  const idx = P => [...Array(P.n).keys()];
  const eOrdine = P => idx(P).every(i => P.L[i][i]) &&
    idx(P).every(i => idx(P).every(j => i === j || !(P.L[i][j] && P.L[j][i]))) &&
    idx(P).every(i => idx(P).every(j => !P.L[i][j] || idx(P).every(k => !P.L[j][k] || P.L[i][k])));
  const confr = (P, i, j) => P.L[i][j] || P.L[j][i];
  const coperture = P => {
    const c = [];
    for (const i of idx(P)) for (const j of idx(P))
      if (i !== j && P.L[i][j] && !idx(P).some(k => k !== i && k !== j && P.L[i][k] && P.L[k][j])) c.push([i, j]);
    return c;
  };
  const minimali = (P, S = idx(P)) => S.filter(i => !S.some(j => j !== i && P.L[j][i]));
  const massimali = (P, S = idx(P)) => S.filter(i => !S.some(j => j !== i && P.L[i][j]));
  const minimo = (P, S = idx(P)) => { const m = S.find(i => S.every(j => P.L[i][j])); return m === undefined ? -1 : m; };
  const massimo = (P, S = idx(P)) => { const m = S.find(i => S.every(j => P.L[j][i])); return m === undefined ? -1 : m; };
  const minoranti = (P, X) => idx(P).filter(i => X.every(x => P.L[i][x]));
  const maggioranti = (P, X) => idx(P).filter(i => X.every(x => P.L[x][i]));
  const inf = (P, X) => massimo(P, minoranti(P, X));
  const sup = (P, X) => minimo(P, maggioranti(P, X));
  const totale = P => idx(P).every(i => idx(P).every(j => confr(P, i, j)));

  function reticolo(P) {
    for (const i of idx(P)) for (const j of idx(P)) if (i < j && !confr(P, i, j)) {
      if (sup(P, [i, j]) < 0) { const m = maggioranti(P, [i, j]); return { ok: false, i, j, tipo: "sup", tutti: m, estremi: minimali(P, m) }; }
      if (inf(P, [i, j]) < 0) { const m = minoranti(P, [i, j]); return { ok: false, i, j, tipo: "inf", tutti: m, estremi: massimali(P, m) }; }
    }
    return { ok: P.n > 0 };
  }
  // in un reticolo: cerca un sottoreticolo trirettangolo o pentagonale (criterio di distributività)
  function distributivo(P) {
    const I = idx(P), F = I.map(i => I.map(j => inf(P, [i, j]))), S = I.map(i => I.map(j => sup(P, [i, j])));
    for (const a of I) for (const b of I) if (a !== b && P.L[a][b]) for (const c of I)
      if (!confr(P, a, c) && !confr(P, b, c) && F[a][c] === F[b][c] && S[a][c] === S[b][c]) return { ok: false, tipo: "pentagonale", m: F[a][c], M: S[a][c], a, b, c };
    for (const a of I) for (const b of I) for (const c of I)
      if (a < b && b < c && !confr(P, a, b) && !confr(P, b, c) && !confr(P, a, c) && F[a][b] === F[b][c] && F[b][c] === F[a][c] && S[a][b] === S[b][c] && S[b][c] === S[a][c])
        return { ok: false, tipo: "trirettangolo", m: F[a][b], M: S[a][b], a, b, c };
    return { ok: true };
  }
  function complementi(P) {
    const m = minimo(P), M = massimo(P);
    return idx(P).map(i => idx(P).filter(j => inf(P, [i, j]) === m && sup(P, [i, j]) === M));
  }

  // ---------- spiegazioni a parole ----------
  const ins = (P, X) => X.length ? "{" + X.map(i => P.et[i]).join(", ") + "}" : "∅";
  function analisi(P) {
    const mi = minimali(P), ma = massimali(P), m = minimo(P), M = massimo(P), R = reticolo(P), o = { mi, ma, m, M, R };
    o.tMin = m >= 0 ? `Il minimo è <b>${P.et[m]}</b>, quindi è anche l'unico elemento minimale.` : `Gli elementi minimali sono ${ins(P, mi)}: sono più di uno, quindi non c'è minimo.`;
    o.tMax = M >= 0 ? `Il massimo è <b>${P.et[M]}</b>, quindi è anche l'unico elemento massimale.` : `Gli elementi massimali sono ${ins(P, ma)}: sono più di uno, quindi non c'è massimo.`;
    if (!R.ok) {
      const coppia = `{${P.et[R.i]}, ${P.et[R.j]}}`, su = R.tipo === "sup";
      o.tRet = R.tutti.length
        ? `<b>Non è un reticolo</b>: ${coppia} non ha ${su ? "estremo superiore" : "estremo inferiore"}. I ${su ? "maggioranti" : "minoranti"} comuni sono ${ins(P, R.tutti)} e tra questi ${su ? "i minimali" : "i massimali"} sono ${ins(P, R.estremi)}, non confrontabili tra loro: non c'è ${su ? "un minimo" : "un massimo"}.`
        : `<b>Non è un reticolo</b>: ${coppia} non ha ${su ? "maggioranti" : "minoranti"} comuni, quindi non ha ${su ? "estremo superiore" : "estremo inferiore"}.`;
      return o;
    }
    o.D = distributivo(P); o.C = complementi(P);
    o.tRet = "<b>È un reticolo</b>: ogni coppia di elementi non confrontabili ha inf e sup (per le coppie confrontabili sono il più piccolo e il più grande dei due).";
    const D = o.D, molti = idx(P).find(i => o.C[i].length > 1);
    o.tDis = D.ok ? "<b>È distributivo</b>: non contiene sottoreticoli isomorfi al trirettangolo o al pentagonale."
      : `<b>Non è distributivo</b>: {${[D.m, D.a, D.b, D.c, D.M].map(i => P.et[i]).join(", ")}} è un sottoreticolo ${D.tipo}${D.tipo === "pentagonale" ? ` (${P.et[D.a]} precede ${P.et[D.b]}, e ${P.et[D.c]} ha con tutti e due inf ${P.et[D.m]} e sup ${P.et[D.M]})` : ` (${[D.a, D.b, D.c].map(i => P.et[i]).join(", ")} hanno a due a due inf ${P.et[D.m]} e sup ${P.et[D.M]})`}.` +
        (molti !== undefined ? ` Si vede anche dai complementi: ${P.et[molti]} ne ha più di uno, ${ins(P, o.C[molti])}.` : "");
    const senza = idx(P).find(i => !o.C[i].length);
    o.compl = senza === undefined;
    o.tCom = o.compl ? `<b>È complementato</b>: ogni elemento ha almeno un complemento (${idx(P).filter(i => i !== m && i !== M).map(i => `${P.et[i]}: ${o.C[i].map(j => P.et[j]).join(", ")}`).join("; ") || "ci sono solo minimo e massimo"}).`
      : `<b>Non è complementato</b>: ${P.et[senza]} non ha complementi. ${(() => { const z = idx(P).filter(j => inf(P, [senza, j]) === m); return `Gli elementi che hanno inf ${P.et[m]} con ${P.et[senza]} sono ${ins(P, z)}, e nessuno di questi ha sup ${P.et[M]} con lui.`; })()}`;
    o.bool = D.ok && o.compl;
    o.tBoo = o.bool ? `<b>È booleano</b>: è distributivo e complementato (infatti ha ${P.n} elementi, una potenza di 2).` : `<b>Non è booleano</b>: ${!D.ok && !o.compl ? "non è né distributivo né complementato" : D.ok ? "non è complementato" : "non è distributivo"}.`;
    return o;
  }

  // ---------- disegno ----------
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function livelli(P) {
    const c = coperture(P), su = Array(P.n).fill(0), giu = Array(P.n).fill(0);
    for (let k = 0; k < P.n; k++) for (const [i, j] of c) { su[j] = Math.max(su[j], su[i] + 1); giu[i] = Math.max(giu[i], giu[j] + 1); }
    const H = Math.max(0, ...su), mi = new Set(minimali(P)), ma = new Set(massimali(P));
    return idx(P).map(i => mi.has(i) || ma.has(i) ? su[i] : (su[i] + H - giu[i]) / 2);
  }
  const FATTE = new Map();                                                // disegni già calcolati
  function posizioni(P) {
    const k = P.L.map(r => r.map(Number).join("")).join(); if (!FATTE.has(k)) FATTE.set(k, calcola(P));
    const p = FATTE.get(k); return { x: p.x.slice(), y: p.y.slice() };
  }
  function calcola(P) {
    const c = coperture(P), y = livelli(P), R = rng(7 + P.n * 31 + c.length), n = P.n;
    const per = {}; y.forEach((v, i) => (per[v] = per[v] || []).push(i));
    let x = Array(n).fill(0); for (const v in per) per[v].forEach((i, k) => { x[i] = k - (per[v].length - 1) / 2; });
    const seg = (ax, ay, bx, by, px, py) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(px - ax - t * dx, (py - ay - t * dy)); };
    const inc = (a, b, p, q) => { const o = (u, v, w) => Math.sign((v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0])); return o(a, b, p) * o(a, b, q) < 0 && o(p, q, a) * o(p, q, b) < 0; };
    const costo = x => {
      let s = 0;
      for (let i = 0; i < n; i++) { s += 0.03 * x[i] * x[i]; for (let j = i + 1; j < n; j++) if (Math.abs(y[i] - y[j]) < 0.8) { const d = Math.abs(x[i] - x[j]); if (d < 1) s += 60 * (1 - d) * (1 - Math.abs(y[i] - y[j])); } }
      c.forEach(([i, j], a) => {
        s += 0.5 * (x[i] - x[j]) ** 2 / Math.max(1, y[j] - y[i]);
        for (let k = 0; k < n; k++) if (k !== i && k !== j) { const d = seg(x[i], y[i], x[j], y[j], x[k], y[k]); if (d < 0.42) s += 45 * (0.42 - d) + 14; }
        for (let b = a + 1; b < c.length; b++) { const [p, q] = c[b]; if (p !== i && p !== j && q !== i && q !== j && inc([x[i], y[i]], [x[j], y[j]], [x[p], y[p]], [x[q], y[q]])) s += 6; }
      });
      return s;
    };
    let best = x.slice(), cb = costo(x), cur = x.slice(), cc = cb;
    const giri = 700 + 450 * n;
    for (let g = 0; g < giri; g++) {
      const t = 6 * (1 - g / giri) ** 2 + 0.02, z = cur.slice(), i = Math.floor(R() * n);
      if (R() < 0.4) { const j = Math.floor(R() * n); [z[i], z[j]] = [z[j], z[i]]; } else z[i] = Math.round((z[i] + (R() - 0.5) * 3) * 2) / 2;
      const cz = costo(z);
      if (cz < cc || R() < Math.exp((cc - cz) / t)) { cur = z; cc = cz; if (cz < cb) { cb = cz; best = z.slice(); } }
    }
    const a = Math.min(...best), b = Math.max(...best); best = best.map(v => v - (a + b) / 2);
    return { x: best, y };
  }
  const larg = s => { let w = 0; for (const ch of String(s)) w += /[ilj.,:;|!'() ]/.test(ch) ? 0.34 : /[mwMW]/.test(ch) ? 0.85 : 0.58; return w * 15; };
  function svg(P, opt = {}) {
    const p = opt.pos || posizioni(P), c = coperture(P), w = Math.max(30, ...P.et.map(s => larg(s) + 16)), ux = Math.max(58, w + 14), uy = opt.uy || 60, h = 28, m = 10;
    const X = p.x.map(v => v * ux), Y = p.y.map(v => -v * uy), x0 = Math.min(...X) - w / 2 - m, x1 = Math.max(...X) + w / 2 + m, y0 = Math.min(...Y) - h / 2 - m, y1 = Math.max(...Y) + h / 2 + m;
    const W = x1 - x0, H = y1 - y0, ev = new Set(opt.evid || []);
    return `<svg class="hs" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${W.toFixed(1)} ${H.toFixed(1)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="Diagramma di Hasse">${c.map(([i, j]) => `<line x1="${X[i].toFixed(1)}" y1="${Y[i].toFixed(1)}" x2="${X[j].toFixed(1)}" y2="${Y[j].toFixed(1)}"/>`).join("")}${P.et.map((s, i) => { const l = Math.max(30, larg(s) + 16); return `<g${ev.has(i) ? ' class="ev"' : ""}><rect x="${(X[i] - l / 2).toFixed(1)}" y="${(Y[i] - h / 2).toFixed(1)}" width="${l.toFixed(1)}" height="${h}" rx="7"/><text x="${X[i].toFixed(1)}" y="${(Y[i] + 5).toFixed(1)}" text-anchor="middle">${String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text></g>`; }).join("")}</svg>`;
  }
  return { crea, idx, eOrdine, confr, coperture, minimali, massimali, minimo, massimo, minoranti, maggioranti, inf, sup, totale, reticolo, distributivo, complementi, analisi, livelli, posizioni, svg, larg, rng, ins };
})();

/* Lettore della dispensa: il PDF vero dentro la pagina, con indice a salti e salvaposto.
   Il PDF e pdf.js stanno in fondo al file come testo e si aprono la prima volta che servono.
   I punti dove saltare (PDFI) li ricava strumenti/segnalibri.mjs dal PDF a ogni costruzione: altezze in punti dal bordo alto.
   Indirizzi: #pdf (riprende da dove eri), #pdf-p27 (pagina), #pdf-c6 (capitolo), #pdf-s6.2 (sezione), #pdf-6.5 (enunciato),
   #pdf-6.5d (la sua dimostrazione), #pdf-m… (un salvaposto). Riceve da app.js gli attrezzi comuni (K). */
const LETTORE = K => {
  const { $, $$, tx, esc, render, I, S, save, SIGLA, piano, cercaDisp } = K, { pagine: N, w: W, h: H } = PDFI, GAP = 14, ZOOM = [0.5, 0.67, 0.8, 1, 1.25, 1.5, 2, 2.5, 3];
  const M = () => { const m = S.pdf; if (!Array.isArray(m.segni)) m.segni = []; return m; }, salva = () => save("pdf", S.pdf);   // { id del PDF, pos: posto, segni: [posto con id e t (nome)], z, scura, chiuso }; un posto è { p: pagina, y: altezza, k: enunciato vicino, d: distanza }
  const tra = (a, x, b) => Math.max(a, Math.min(b, x)), dentro = window.top !== window.self;
  let R = null;                                                      // il lettore sulla pagina: { box, lista, barra, ind, LP, AP (larghezza e altezza di una pagina) }
  const scura = () => (typeof M().scura === "boolean" ? M().scura : (document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "")) === "dark");
  const tinta = () => { const s = M().scura, b = $('[data-act="lscura"]', R.box); R.lista.classList.toggle("scura", s === true); R.lista.classList.toggle("chiara", s === false); b.setAttribute("aria-pressed", scura()); };   // senza una scelta segue il tema del sito
  const montato = () => R && R.box.isConnected;

  // ---------- i punti dove saltare, nell'ordine della dispensa ----------
  const nudo = t => t.replace(/\\operatorname\{(\w+)\}/g, "$1").replace(/\\Z(?![a-zA-Z]) ?/g, "ℤ").replace(/\\wedge/g, "∧").replace(/\\vee/g, "∨").replace(/\\rho/g, "ρ").replace(/[$\\{}_]/g, "");
  const PUNTI = [], META = {}, metti = x => { META[x.k] = x; PUNTI.push(x); }, SEZK = [];
  Object.entries(PDFI.capitoli).forEach(([c, [p, t]]) => metti({ k: "c" + c, tipo: "cap", c, p, y: 0, nome: c === "0" ? t : `Cap. ${c}, ${t}` }));
  Object.entries(PDFI.sezioni).forEach(([c, xs]) => xs.forEach(([t, p, y], i) => { metti({ k: `s${c}.${i + 1}`, tipo: "sez", c, p, y, t, nome: t.replace(/<[^>]*>/g, "") }); SEZK.push(`s${c}.${i + 1}`); }));
  Object.entries(PDFI.en).forEach(([n, r]) => metti({ k: n, tipo: "en", c: String(DISP[n].c), p: r[0], y: r[1], rr: [r], nome: `${SIGLA[DISP[n].k]} ${n}, ${nudo(DISP[n].t)}` }));
  Object.entries(PDFI.dim).forEach(([n, rr]) => metti({ k: n + "d", tipo: "dim", c: String(DISP[n].c), p: rr[0][0], y: rr[0][1], rr, nome: `Dim. del ${SIGLA[DISP[n].k]} ${n}, ${nudo(DISP[n].t)}` }));
  PUNTI.sort((a, b) => a.p - b.p || a.y - b.y);
  const meta = k => META[k] || (/^p\d+$/.test(k) ? { p: tra(1, +k.slice(1), N), y: 0 } : /^m\d+$/.test(k) ? M().segni.find(s => "m" + s.id === k) : null);

  // ---------- apertura del documento, una volta sola ----------
  const testoDi = id => document.getElementById(id).textContent, esegui = codice => { const s = document.createElement("script"); s.textContent = codice; document.head.append(s); s.remove(); };
  const byte = () => { const s = atob(testoDi("pdf-dati").trim()), d = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) d[i] = s.charCodeAt(i); return d; };
  const operaio = () => new Promise(ok => {                          // un processo a parte per il lavoro pesante; dove il browser non lo permette si fa tutto qui
    let w; const no = e => { if (e && e.preventDefault) e.preventDefault(); if (w) w.terminate(); ok(null); };
    try { w = new Worker(URL.createObjectURL(new Blob([testoDi("pdf-worker")], { type: "text/javascript" }))); } catch (e) { return no(); }
    const t = setTimeout(no, 5000); w.onerror = e => { clearTimeout(t); no(e); }; w.onmessage = () => { clearTimeout(t); w.onmessage = w.onerror = null; ok(w); };
  });
  let DOC = null;
  const apri = () => DOC || (DOC = (async () => {
    if (document.readyState === "loading") await new Promise(r => document.addEventListener("DOMContentLoaded", r, { once: true }));
    esegui(testoDi("pdf-lib")); const L = window.pdfjsLib || window["pdfjs-dist/build/pdf"], w = await operaio();
    if (!w) esegui(testoDi("pdf-worker"));
    return { L, pdf: await L.getDocument({ data: byte(), isEvalSupported: false, verbosity: 0, worker: w ? new L.PDFWorker({ port: w }) : undefined }).promise };
  })().catch(e => { DOC = null; throw e; }));

  // ---------- misure e posizione ----------
  const zoom = () => M().z || 1, foglio = p => R.lista.children[p - 1], ass = (p, y) => (p - 1) * H + y;
  function misura() {
    R.LP = Math.round(Math.min(R.lista.clientWidth, 900) * zoom()); R.AP = Math.round(R.LP * H / W);
    const t = $(".top"), s = R.box.style; s.setProperty("--testa", (t && getComputedStyle(t).position === "sticky" ? t.offsetHeight : 0) + "px"); s.setProperty("--lp", R.LP + "px"); s.setProperty("--ap", R.AP + "px"); s.setProperty("--scale-factor", R.LP / W);
  }
  const alto = () => R.barra.getBoundingClientRect().bottom;         // dove comincia la zona di lettura
  function vista() { const y = alto() - R.lista.getBoundingClientRect().top, p = tra(1, Math.floor(y / (R.AP + GAP)) + 1, N); return { p, y: tra(0, (y - (p - 1) * (R.AP + GAP)) / R.AP * H, H) }; }
  function vai({ p, y }, marg = 10) {
    const fissa = parseFloat(R.box.style.getPropertyValue("--testa")) + R.barra.offsetHeight;
    window.scrollTo(0, Math.round(R.lista.getBoundingClientRect().top + window.scrollY + (p - 1) * (R.AP + GAP) + y / H * R.AP - fissa - marg)); aggiorna();
  }
  const qui = v => { let a = null; for (const x of PUNTI) { if (ass(x.p, x.y) <= ass(v.p, v.y) + 30) a = x; else break; } return a; };
  const posto = v => { const x = qui(v); return { p: v.p, y: Math.round(v.y), k: x ? x.k : "", d: x ? Math.round(ass(v.p, v.y) - ass(x.p, x.y)) : 0 }; };
  function riallinea() {                                             // se la dispensa è cambiata, ogni salvaposto segue l'enunciato a cui era vicino
    const m = M(), sposta = s => { const x = META[s.k], a = x ? ass(x.p, x.y) + s.d : ass(s.p, s.y); s.p = tra(1, Math.floor(a / H) + 1, N); s.y = tra(0, Math.round(a - (s.p - 1) * H), H); };
    if (m.id && m.id !== PDFI.id) { m.segni.forEach(sposta); if (m.pos) sposta(m.pos); } if (m.id !== PDFI.id) { m.id = PDFI.id; salva(); }
  }
  function nomeQui(v) {                                              // il primo titolo o riquadro che comincia in alto, altrimenti quello che si sta leggendo
    const a = ass(v.p, v.y), b = a + (innerHeight - alto()) * 0.35 / R.AP * H, x = PUNTI.find(x => ass(x.p, x.y) >= a - 24 && ass(x.p, x.y) <= b) || qui(v);
    return x ? x.nome : `Pagina ${v.p}`;
  }

  // ---------- disegno delle pagine: solo quelle in vista e le vicine ----------
  const FATTE = new Map(); let LAVORO = false;                       // pagina -> larghezza a cui è stata disegnata
  const svuota = p => { FATTE.delete(p); const f = foglio(p); if (f) f.firstElementChild.replaceChildren(); };
  function daFare() {
    const passo = R.AP + GAP, t = R.lista.getBoundingClientRect().top, a = tra(1, Math.floor(-t / passo) + 1, N), b = tra(a, Math.floor((innerHeight - t) / passo) + 1, N), g = zoom() > 1.6 ? 1 : 2, xs = [];
    for (let p = a; p <= b; p++) xs.push(p); for (let d = 1; d <= g; d++) xs.push(b + d, a - d);
    [...FATTE.keys()].forEach(p => { if (p < a - g - 1 || p > b + g + 1) svuota(p); });
    return xs.find(p => p >= 1 && p <= N && FATTE.get(p) !== R.LP);
  }
  async function disegna() {
    if (LAVORO) return; LAVORO = true;
    try { await apri(); for (let p; montato() && (p = daFare()); ) await una(p); } catch (e) { guasto(e); } finally { LAVORO = false; }
  }
  const daDest = d => { let m; if ((m = /^chapter\.(\d+)$/.exec(d))) return "c" + m[1]; if ((m = /^section\*\.(\d+)$/.exec(d))) return SEZK[m[1] - 2]; if ((m = /^tcb@cnt@\w+\.(\d+\.\d+)$/.exec(d))) return m[1]; if ((m = /^part\.(\d+)$/.exec(d))) return "p" + PDFI.parti[m[1] - 1][2]; return null; };
  async function una(p) {
    const r = R, { L, pdf } = await apri(), pag = await pdf.getPage(p), larga = r.LP, k = Math.min(larga / W * tra(1, window.devicePixelRatio || 1, 3), Math.sqrt(13e6 / (W * H)));   // al più 13 milioni di punti per foglio
    const vp = pag.getViewport({ scale: k }), c = document.createElement("canvas"); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
    await pag.render({ canvasContext: c.getContext("2d", { alpha: false }), viewport: vp }).promise;
    if (!montato() || r !== R) return;
    const box = foglio(p).firstElementChild, tl = document.createElement("div"); tl.className = "textLayer"; box.replaceChildren(c, tl); FATTE.set(p, larga);
    const pc = (x, t) => (x / t * 100).toFixed(3) + "%";
    for (const a of await pag.getAnnotations()) {                    // i rimandi del PDF (indice, teoremi citati) restano cliccabili
      const d = typeof a.dest === "string" && daDest(a.dest); if (a.subtype !== "Link" || !(d || a.url)) continue;
      const [x0, y0, x1, y1] = a.rect, l = document.createElement("a"); l.className = "lt-l"; l.href = d ? "#pdf-" + d : a.url; if (!d) { l.target = "_blank"; l.rel = "noopener"; } l.setAttribute("aria-label", d ? "Vai a " + (META[d] ? META[d].nome : "pagina " + d.slice(1)) : a.url);
      l.style.cssText = `left:${pc(x0, W)};top:${pc(H - y1, H)};width:${pc(x1 - x0, W)};height:${pc(y1 - y0, H)}`; box.append(l);
    }
    try { const testo = await pag.getTextContent(); if (tl.isConnected && R.LP === larga) await L.renderTextLayer({ textContentSource: testo, container: tl, viewport: pag.getViewport({ scale: larga / W }) }).promise; } catch (e) { /* senza strato del testo la pagina si legge lo stesso */ }
  }
  function guasto() {
    if (!montato() || $(".lt-no", R.box)) return;
    R.lista.insertAdjacentHTML("beforebegin", `<p class="banner lt-no">Questo browser non riesce a mostrare il PDF qui dentro. <a href="${K.PDFD}" target="_blank" rel="noopener">Apri la dispensa a parte</a>.</p>`);
  }

  // ---------- indice ----------
  const riga = x => x.tipo === "sez" ? `<a class="lr sez" href="#pdf-${x.k}" data-k="${x.k}"><span>${x.t}</span><i>${x.p}</i></a>`
    : `<div class="lr"><a href="#pdf-${x.k}" data-k="${x.k}"><b>${SIGLA[DISP[x.k].k]} ${x.k}</b> ${tx(DISP[x.k].t)}</a>${META[x.k + "d"] ? `<a class="d" href="#pdf-${x.k}d" data-k="${x.k}d" aria-label="Dimostrazione di ${x.k}">dim.</a>` : ""}<i>${x.p}</i></div>`;
  const capitolo = c => `<details class="lt-cap" data-c="${c}"><summary>${c === "0" ? "" : `<b>${c}</b>`}<span>${PDFI.capitoli[c][1]}</span><i>${PDFI.capitoli[c][0]}</i></summary>${PUNTI.filter(x => x.c === c && (x.tipo === "sez" || x.tipo === "en")).map(riga).join("")}</details>`;
  const albero = () => capitolo("0") + PDFI.parti.map(([num, t, , cs]) => `<div class="group-title">Parte ${num}: ${t}</div>${cs.map(c => capitolo(String(c))).join("")}`).join("");
  function evidenzia(v) {                                            // segna nell'indice il punto in cui si è, aprendo il suo capitolo
    const x = qui(v); if (!x || R.qui === x.k) return; R.qui = x.k;
    $(".lt-dove", R.box).textContent = x.tipo === "cap" ? x.nome : (PUNTI.filter(y => y.tipo === "sez" && ass(y.p, y.y) <= ass(x.p, x.y)).pop() || x).nome;
    $$(".qua", R.ind).forEach(e => e.classList.remove("qua")); const d = $(`.lt-cap[data-c="${x.c}"]`, R.ind), l = $(`[data-k="${x.k}"]`, d), e = l ? l.closest(".lr") : $("summary", d); e.classList.add("qua"); if (x.tipo === "dim") l.classList.add("qua");
    if (R.cap && R.cap !== d && R.cap.open && !R.cap.dataset.io) R.cap.open = false; if (!d.open) { d.open = true; R.cap = d; }
    if (!R.ind.matches(":hover") || K.stretto()) inVista(e);
  }
  const inVista = e => { const s = $(".lt-alb", R.ind), a = e.getBoundingClientRect(), b = s.getBoundingClientRect(); if (b.height && (a.top < b.top + 30 || a.bottom > b.bottom - 30)) s.scrollTop += a.top - b.top - b.height / 3; };

  // ---------- salvaposto ----------
  const vicino = v => M().segni.find(s => Math.abs(ass(s.p, s.y) - ass(v.p, v.y)) < 45);
  function segni() {
    const xs = M().segni.sort((a, b) => a.p - b.p || a.y - b.y);
    $("#lsegni").innerHTML = xs.length ? xs.map(s => `<div class="lr mio"><a href="#pdf-m${s.id}">${I.nastro}<span>${esc(s.t)}</span></a><i>${s.p}</i><button type="button" data-act="lnome" data-id="${s.id}" aria-label="Cambia nome">${I.pen}</button><button type="button" data-act="ltogli" data-id="${s.id}" aria-label="Togli">${I.via}</button></div>`).join("") : `<p class="mut">Tocca «Salva il posto» mentre leggi: lo ritrovi qui.</p>`;
    $$(".lt-nas", R.lista).forEach(e => e.remove());
    xs.forEach(s => foglio(s.p).lastElementChild.insertAdjacentHTML("beforeend", `<span class="lt-nas" style="top:${(s.y / H * 100).toFixed(2)}%" title="${esc(s.t)}">${I.nastro}</span>`)); stella(vista());
  }
  function stella(v) { const b = $("#lsg"), s = !!vicino(v); if (b.classList.contains("on") !== s) { b.classList.toggle("on", s); b.setAttribute("aria-pressed", s); $("span", b).textContent = s ? "Posto salvato" : "Salva il posto"; } }
  const togli = id => { M().segni = M().segni.filter(s => s.id !== id); salva(); segni(); };
  let tAvv = null;
  function avviso(h) { let a = $("#lavv"); if (!a) { R.box.insertAdjacentHTML("beforeend", '<div id="lavv" class="lt-avv" role="status"></div>'); a = $("#lavv"); } a.innerHTML = h; a.hidden = false; const via = () => { clearTimeout(tAvv); tAvv = setTimeout(() => { if (a.contains(document.activeElement)) via(); else a.hidden = true; }, 6000); }; via(); }

  // ---------- ricerca: enunciati, sezioni e parole nel testo ----------
  let TESTI = null, giro = 0;                                        // per ogni pagina: { s: testo, n: testo semplificato, m: posizioni di n in s, a: [[inizio, pezzo]] }
  async function testi() {
    if (TESTI) return TESTI; const { pdf } = await apri(), out = [];
    for (let p = PDFI.capitoli[0][0]; p <= N; p++) {
      const a = [], m = []; let s = "", n = "";
      for (const t of (await (await pdf.getPage(p)).getTextContent()).items) { if (t.transform[5] < 22 || /^[\uFFFD\uE000-\uF8FF]+$/.test(t.str)) continue; a.push([s.length, t]); s += t.str; if (t.hasEOL) { if (/[a-zà-ú]-$/.test(s)) s = s.slice(0, -1); else s += " "; } }   // piè di pagina e icone non contano; le parole spezzate a fine riga si ricompongono
      for (let i = 0; i < s.length; i++) for (const c of semplice(s[i])) { if (c === " " && n.endsWith(" ")) continue; n += c; m.push(i); }
      out.push({ p, s, n, m, a });
    }
    return (TESTI = out);
  }
  const semplice = c => c.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/’/g, "'").replace(/\s/g, " ");
  const posti = (T, q) => { const out = []; for (let i = T.n.indexOf(q); i >= 0; i = T.n.indexOf(q, i + q.length)) out.push([T.m[i], T.m[i + q.length - 1] + 1]); return out; };
  let metro = null; const lungo = s => { if (!metro) { metro = document.createElement("canvas").getContext("2d"); metro.font = "40px serif"; } return metro.measureText(s).width; };
  const zone = (T, [da, fino]) => T.a.filter(([i, t]) => i < fino && i + t.str.length > da && t.str.trim()).map(([i, t]) => { const u = t.width / lungo(t.str), x = u * lungo(t.str.slice(0, Math.max(0, da - i))), z = u * lungo(t.str.slice(0, fino - i)); return [t.transform[4] + x, H - t.transform[5] - t.height * 0.95, z - x, t.height * 1.25]; });
  async function cerca(testo) {
    const q = semplice(testo).trim().replace(/\s+/g, " "), out = $("#lris"), alb = $("#lalb"), io = ++giro; alb.hidden = q.length > 0; if (!q) { out.innerHTML = ""; return; }
    const num = /^\d+$/.test(q) && +q >= 1 && +q <= N ? `<a class="lr" href="#pdf-p${+q}"><span>Vai a pagina ${+q}</span></a>` : "";
    const en = q.length < 2 ? [] : cercaDisp(q), sz = q.length < 2 ? [] : PUNTI.filter(x => x.tipo === "sez" && piano(x.nome).includes(q)), base = num + (sz.length ? `<div class="group-title">Sezioni</div>${sz.slice(0, 6).map(riga).join("")}` : "") + (en.length ? `<div class="group-title">Enunciati</div>${en.slice(0, 12).map(n => riga(META[n])).join("")}${en.length > 12 ? `<p class="mut">e altri ${en.length - 12}: aggiungi una parola</p>` : ""}` : "");
    out.innerHTML = base + (q.length > 2 ? '<p class="mut">Cerco nel testo…</p>' : ""); if (q.length < 3) return;
    let T; try { T = await testi(); } catch (e) { out.innerHTML = base; return; } if (io !== giro || !montato()) return;
    const xs = T.map(t => [t, posti(t, q)]).filter(x => x[1].length), tot = xs.reduce((s, x) => s + x[1].length, 0);
    out.innerHTML = base + `<div class="group-title">${tot ? `Nel testo: ${tot} ${tot === 1 ? "volta" : "volte"}` : "Nel testo non c'è"}</div>` + xs.slice(0, 40).map(([t, v]) => { const [a, b] = v[0]; return `<a class="lr tr" href="#pdf-p${t.p}" data-act="ltrova" data-p="${t.p}" data-q="${esc(q)}"><span>…${esc(t.s.slice(Math.max(0, a - 34), a))}<mark>${esc(t.s.slice(a, b))}</mark>${esc(t.s.slice(b, b + 44))}…${v.length > 1 ? ` <em>+${v.length - 1}</em>` : ""}</span><i>${t.p}</i></a>`; }).join("");
  }
  function trovato(p, q) {                                           // evidenzia le parole trovate nella pagina e va alla prima
    const T = TESTI.find(t => t.p === p), zz = posti(T, q).flatMap(x => zone(T, x)); $$(".lt-tro", R.lista).forEach(e => e.remove());
    foglio(p).lastElementChild.insertAdjacentHTML("beforeend", zz.map(([x, y, l, a]) => `<i class="lt-tro" style="left:${(x / W * 100).toFixed(2)}%;top:${(y / H * 100).toFixed(2)}%;width:${(l / W * 100).toFixed(2)}%;height:${(a / H * 100).toFixed(2)}%"></i>`).join(""));
    indice(false); vai({ p, y: Math.max(0, (zz[0] ? zz[0][1] : 0) - 70) });
  }

  // ---------- pagina ----------
  function monta() {
    riallinea(); const pag = Array.from({ length: N }, (_, i) => `<div class="lt-p" role="group" aria-label="Pagina ${i + 1}"><div class="lt-d"></div><div class="lt-s"></div></div>`).join("");
    render(`<h1 class="sr">La dispensa in PDF</h1><div class="lt${M().chiuso ? " solo" : ""}"><div class="lt-velo" data-act="lchiudi"></div>
<aside class="lt-ind" aria-label="Indice e salvaposto"><div class="lt-tit"><h2>Algebra per Informatica</h2><button type="button" class="icon-btn" data-act="lchiudi" aria-label="Chiudi l'indice">${I.via}</button></div>
<div class="cerca"><input type="search" id="lq" placeholder="Cerca: nucleo, Bézout, 9.8…" aria-label="Cerca nella dispensa" autocomplete="off"></div>
<div class="lt-alb"><div id="lris"></div><div id="lalb"><div class="group-title">I tuoi salvaposto</div><div id="lsegni"></div><div class="group-title">Indice</div>${albero()}</div></div>
<div class="lt-pie"><button type="button" class="btn sm" data-act="lscura">${I.theme} Pagina scura</button>${dentro ? `<a class="btn sm" href="${K.PDFD}" target="_blank" rel="noopener">${I.giu} PDF</a>` : `<button type="button" class="btn sm" data-act="lscarica">${I.giu} Scarica</button>`}</div></aside>
<div class="lt-c"><div class="lt-bar" role="toolbar" aria-label="Comandi della dispensa"><button type="button" class="btn sm" data-act="lindice">${I.lista} Indice</button><label class="lt-num"><input id="lnum" type="text" inputmode="numeric" aria-label="Pagina" value="1"> / ${N}</label><span class="lt-dove"></span><span class="lt-z"><button type="button" class="btn sm quadro" data-act="lzoom" data-d="-1" aria-label="Rimpicciolisci">−</button><button type="button" class="btn sm quadro" data-act="lzoom" data-d="1" aria-label="Ingrandisci">+</button></span><button type="button" class="btn sm" id="lsg" data-act="lsegna" aria-pressed="false">${I.nastro}<span>Salva il posto</span></button></div>
<div class="lt-pp">${pag}</div></div></div>`, "pdf", "Dispensa");
    const box = $(".lt"); R = { box, lista: $(".lt-pp", box), barra: $(".lt-bar", box), ind: $(".lt-ind", box) }; FATTE.clear(); $("#main").classList.add("m-lt"); misura(); tinta(); segni();
    let t = null; $("#lq").addEventListener("input", e => { clearTimeout(t); t = setTimeout(() => cerca(e.target.value), 180); });
    const num = $("#lnum"), va = () => { const p = parseInt(num.value, 10); if (p >= 1 && p <= N) salta("p" + p); else aggiorna(); }; num.addEventListener("focus", () => num.select()); num.addEventListener("change", va);
    R.ind.addEventListener("click", e => { const s = e.target.closest("summary"); if (s) { const d = s.parentNode; if (d.open) delete d.dataset.io; else d.dataset.io = 1; } });
  }
  function aggiorna() {
    if (!montato()) return; const v = vista(), n = $("#lnum"); if (document.activeElement !== n) n.value = tra(1, Math.floor((alto() + (innerHeight - alto()) * 0.3 - R.lista.getBoundingClientRect().top) / (R.AP + GAP)) + 1, N);
    evidenzia(v); stella(v); disegna(); clearTimeout(R.t); R.t = setTimeout(ricorda, 350);
  }
  function ricorda() { if (!montato()) return null; const v = vista(); M().pos = posto(v); salva(); return v; }   // l'ultimo punto letto
  function lampo(rr) {                                               // fa vedere per un momento il riquadro cercato
    $$(".lt-luce", R.lista).forEach(e => e.remove());
    (rr || []).forEach(([p, a, b]) => { foglio(p).lastElementChild.insertAdjacentHTML("beforeend", `<i class="lt-luce" style="top:${((a - 5) / H * 100).toFixed(2)}%;height:${((b - a + 9) / H * 100).toFixed(2)}%"></i>`); const e = foglio(p).lastElementChild.lastElementChild; setTimeout(() => e.remove(), 2600); });
  }
  document.addEventListener("input", e => { const c = e.target.closest && e.target.closest("[data-nome]"), s = c && M().segni.find(s => s.id === +c.dataset.nome); if (s && c.value.trim()) { s.t = c.value.trim(); salva(); } });
  document.addEventListener("change", e => { if (montato() && e.target.closest("#lavv [data-nome]")) segni(); });
  const lindice = () => { if (K.stretto()) return indice(true); const v = vista(); M().chiuso = !M().chiuso; salva(); R.box.classList.toggle("solo", M().chiuso); misura(); vai(v, 0); };
  const indice = su => {                                             // il cassetto dell'indice, sugli schermi stretti
    const era = R.box.classList.contains("su"); R.box.classList.toggle("su", su); document.documentElement.classList.toggle("fermo", su);
    if (su) { const e = $(".qua", R.ind); if (e) inVista(e); setTimeout(() => $(".lt-tit button", R.ind).focus({ preventScroll: true }), 80); } else if (era) $('[data-act="lindice"]', R.barra).focus({ preventScroll: true });
  };
  function pagLettore(k) {
    if (!montato()) monta(); indice(false);
    const m = k && meta(k), pos = S.pdf.pos, t = K.torna(); if (t && t.v) return vai(t.v, 0);   // tornando indietro si ritrova il punto lasciato
    if (m && !K.ricarica()) { vai(m, /^m/.test(k) ? 0 : 10); lampo(m.rr); } else if (pos) vai(pos, 0); else vai({ p: 1, y: 0 });
  }
  const salta = k => { if (location.hash === "#pdf-" + k) pagLettore(k); else location.hash = "#pdf-" + k; };
  document.addEventListener("click", e => { const a = montato() && e.target.closest('a[href^="#pdf-"]'); if (a && a.hash === location.hash && !a.dataset.act) { e.preventDefault(); pagLettore(a.hash.slice(5)); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && montato() && R.box.classList.contains("su")) indice(false); });
  let af = 0; window.addEventListener("scroll", () => { if (!af && montato()) af = requestAnimationFrame(() => { af = 0; aggiorna(); }); }, { passive: true });
  window.addEventListener("pagehide", ricorda); riallinea();
  let tr = null; window.addEventListener("resize", () => { if (!montato()) return; clearTimeout(tr); const v = R.v || (R.v = vista()); tr = setTimeout(() => { if (!montato()) return; R.v = null; const l = R.LP; misura(); if (R.LP !== l) vai(v, 0); else aggiorna(); }, 150); });

  return {
    rotta: h => h === "pdf" ? () => pagLettore() : h.startsWith("pdf-") ? () => pagLettore(h.slice(4)) : null,
    lascia: ricorda, ripresa: () => { const p = S.pdf.pos; return p && p.p > 1 ? p.p : 0; }, apri, punti: PUNTI, segni: () => M().segni, tema: () => { if (montato()) tinta(); },
    azioni: {
      lindice, lchiudi: () => { if (K.stretto()) indice(false); else lindice(); },
      lzoom: b => { const v = vista(), i = ZOOM.indexOf(zoom()), z = ZOOM[tra(0, (i < 0 ? 3 : i) + +b.dataset.d, ZOOM.length - 1)]; if (z === zoom()) return; M().z = z; salva(); misura(); R.lista.scrollLeft = (R.lista.scrollWidth - R.lista.clientWidth) / 2; vai(v, 0); },
      lsegna: () => { const v = vista(), s = vicino(v); if (s) { togli(s.id); avviso(`Salvaposto tolto. <button type="button" class="btn sm" data-act="lrimetti">Rimettilo</button>`); R.tolto = s; return; } const n = Object.assign({ id: Date.now(), t: nomeQui(v) }, posto(v)); M().segni.push(n); salva(); segni(); avviso(`<label>Posto salvato <input type="text" data-nome="${n.id}" value="${esc(n.t)}" aria-label="Nome del salvaposto" maxlength="90"></label>`); },
      lrimetti: () => { if (R.tolto) { M().segni.push(R.tolto); R.tolto = null; salva(); segni(); } $("#lavv").hidden = true; }, ltogli: b => { R.tolto = M().segni.find(s => s.id === +b.dataset.id); togli(+b.dataset.id); avviso(`Salvaposto tolto. <button type="button" class="btn sm" data-act="lrimetti">Rimettilo</button>`); },
      lnome: b => { const s = M().segni.find(s => s.id === +b.dataset.id), r = b.closest(".lr"); r.innerHTML = `<input type="text" data-nome="${s.id}" value="${esc(s.t)}" aria-label="Nome del salvaposto" maxlength="90">`; const c = $("input", r); c.focus(); c.select(); c.addEventListener("blur", () => segni()); c.addEventListener("keydown", e => { if (e.key === "Enter") c.blur(); }); },
      ltrova: b => { R.poi = [+b.dataset.p, b.dataset.q]; setTimeout(() => { if (R.poi) { const [p, q] = R.poi; R.poi = null; if (montato()) trovato(p, q); } }, 60); },
      lscura: () => { M().scura = !scura(); salva(); tinta(); },
      lscarica: () => { const a = document.createElement("a"), u = URL.createObjectURL(new Blob([byte()], { type: "application/pdf" })); a.href = u; a.download = "DispensaAlgebra.pdf"; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); }
    }
  };
};

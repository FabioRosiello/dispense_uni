/* Palestra Algebra: pagine, domande, spazio di lavoro, diagrammi di Hasse, simulazioni. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // ---------- formule ----------
  const MACRO = {
    "\\N": "\\mathbb{N}", "\\Z": "\\mathbb{Z}", "\\Q": "\\mathbb{Q}", "\\R": "\\mathbb{R}", "\\pw": "\\mathcal{P}", "\\im": "\\overrightarrow{#1}", "\\ant": "\\overleftarrow{#1}",
    "\\ba": "\\overline{#1}", "\\meno": "\\smallsetminus", "\\sse": "\\iff", "\\mcd": "\\operatorname{MCD}", "\\mcm": "\\operatorname{mcm}", "\\id": "\\operatorname{id}", "\\Id": "\\operatorname{id}" };
  const CK = new Map();
  // una formula lunga può andare a capo dopo le virgole che non stanno dentro un gruppo
  function spezza(s) {
    if (s.replace(/\\[a-zA-Z]+/g, "x").length < 24 || /\\(left|begin)/.test(s)) return s;                 // le formule corte non si spezzano
    let d = 0, out = "";
    for (let i = 0; i < s.length; i++) {
      if (s[i] === "\\") { const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i))[0]; out += m; i += m.length - 1; continue; }
      if (s[i] === "{") d++; else if (s[i] === "}") d--;
      out += s[i]; if (s[i] === "," && d === 0) out += "\\allowbreak ";
    }
    return out;
  }
  function formula(t, d) {
    const k = (d ? "$$" : "$") + t;
    if (!CK.has(k)) { let o; try { o = katex.renderToString((d ? t : spezza(t)).replace(/\\triangle/g, "\\mathbin{\\triangle}"), { displayMode: d, throwOnError: false, strict: false, macros: Object.assign({}, MACRO) }); } catch (e) { o = `<code>${esc(t)}</code>`; }
      // a capo: mai dopo l'ultimo pezzo; le formule corte (fino a 14 segni, 8 nelle tabelle) restano intere
      const pezzo = '<span class="base">', a = o.indexOf(pezzo), z = o.lastIndexOf(pezzo), conta = x => x.replace(/\\[a-zA-Z]+/g, "x").replace(/[{}\s^_\\]/g, "").length, segni = conta(t.replace(/\\[{}]/g, "x")) > 22 ? 99 : conta(t);   // le graffe contano solo se sono tante
      if (!d && a > 0) o = o.slice(0, a) + `<span class="${segni <= 8 ? "nb" : segni <= 14 ? "corta" : ""}">` + o.slice(a, z) + '<span class="nb">' + o.slice(z, -14) + "</span></span>" + o.slice(-14);
      CK.set(k, o); }
    return CK.get(k);
  }
  // la punteggiatura attaccata a una formula resta con lei: il gruppo .nb non va a capo, le formule lunghe al suo interno sì
  function tx(h) {
    return String(h == null ? "" : h).replace(/\$\$([\s\S]+?)\$\$|(?:[(«'’–-]*\$[^$]+?\$[,.;:)»?!–-]*)+/g, (m, d) => {
      if (d) return formula(d, true);
      const o = m.replace(/\$([^$]+?)\$([–-]?)/g, (_, t, l) => formula(t, false) + (l && `\u2060${l}\u2060`));   // U+2060: niente a capo intorno al trattino
      return m[0] === "$" && m.indexOf("$", 1) === m.length - 1 ? o : `<span class="nb">${o}</span>`;
    });
  }

  // ---------- memoria (solo per questo browser) ----------
  const KEY = "palestra-algebra-v1:";
  const load = (k, d) => { try { const v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { /* memoria non disponibile */ } };
  const S = { done: load("done", {}), chk: load("chk", {}), dom: load("dom", {}), seen: load("seen", {}), gen: load("gen", {}), gym: load("gym", {}), storia: load("storia", []), arc: load("arc", {}), pdf: load("pdf", {}) };

  const EX = {}, DQ = {};
  ESE.forEach(e => { EX[e.id] = e; });
  DOM.forEach(q => { DQ[q.id] = q; });
  const diSez = (xs, k) => xs.filter(x => x.sez === k);
  const nuovo = x => typeof x.src === "string" && /^\d/.test(x.src) && x.src >= "26-06-16";
  const COL = k => [`var(--${k})`, `var(--${k}-soft)`];

  // ---------- icone ----------
  const ic = (d, w) => `<svg viewBox="0 0 24 24"${w ? ` width="${w}" height="${w}"` : ""} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    pen: ic('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>'), eraser: ic('<path d="M20 20H9l-5-5a2 2 0 010-2.8L13.2 3a2 2 0 012.8 0L21 8a2 2 0 010 2.8L11 20"/>'),
    undo: ic('<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 010 11H11"/>'), trash: ic('<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>'), expand: ic('<path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5"/>'),
    bulb: ic('<path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7V17h8v-2.3A7 7 0 0012 2z"/>'), eye: ic('<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>'),
    left: ic('<path d="M15 18l-6-6 6-6"/>'), right: ic('<path d="M9 18l6-6-6-6"/>'), check: ic('<path d="M20 6L9 17l-5-5"/>', 13), chev: ic('<path d="M9 18l6-6-6-6"/>', 20), clock: ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 18),
    theme: ic('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 010 18z" fill="currentColor"/>'), tidy: ic('<path d="M12 3v6M12 9l-6 6M12 9l6 6M6 15l6 6M18 15l-6 6"/>'),
    lista: ic('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'), nastro: ic('<path d="M18 21l-6-4.5L6 21V5a2 2 0 012-2h8a2 2 0 012 2z"/>'), giu: ic('<path d="M12 3v12M7 11l5 5 5-5M4 21h16"/>'), via: ic('<path d="M6 6l12 12M18 6L6 18"/>'),
    logo: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 4.5L5.5 12 12 19.5 18.5 12z"/><g fill="#fff" stroke="none"><circle cx="12" cy="4.5" r="2.3"/><circle cx="5.5" cy="12" r="2.3"/><circle cx="18.5" cy="12" r="2.3"/><circle cx="12" cy="19.5" r="2.3"/></g></svg>'
  };

  // ---------- fonti ----------
  const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  const URLP = "https://www.dma.unina.it/cutolo/didattica/AlgInfo/compiti/";
  const data = s => { const [a, m, g] = s.replace("initinere-", "").split("-").map(Number); return `${g} ${MESI[m - 1]} ${2000 + a}`; };
  const pdf = (s, t) => `<a href="${URLP}${s}.pdf" target="_blank" rel="noopener">${t || "testo originale (PDF)"}</a>`;
  function fonte(x, cosa) {                                            // cosa: "domanda" o "es."
    if (x.src === "gen") return `<span class="badge gen">Generata a caso</span>`;
    if (Array.isArray(x.src)) return `<span class="badge anni">Da ${x.src.length} prove</span>`;
    if (!x.src) return `<span class="badge">Nuova</span>`;
    if (x.src[0] === "~") { const s = x.src.slice(1); return `<span class="badge anni">Adattata: ${s.startsWith("init") ? "prova in itinere del " : "prova del "}${data(s)}</span>`; }
    const n = x.n || (PROVE.find(p => p.id === x.src) || { dom: [] }).dom.indexOf(x.id) + 1;
    return `<span class="badge ${nuovo(x) ? "nuova" : "anni"}">Prova del ${data(x.src)}${n ? `, ${cosa} ${n}` : ""}</span>`;
  }
  const linkFonte = x => (Array.isArray(x.src) ? x.src : x.src && x.src !== "gen" ? [x.src.replace("~", "")] : []).map((s, i, v) => pdf(s, v.length > 1 ? `PDF del ${data(s)}` : "")).join(" · ");
  const LIV = ["", "●○○ di base", "●●○ da esame", "●●● impegnativo"];
  const rom = (ex, i) => (ex.nomi ? ex.nomi[i] : ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"][i]);
  const badges = e => `${fonte(e, "es.")}<span class="badge liv">${LIV[e.liv]}</span><span class="badge">circa ${e.min} min</span>${S.done[e.id] ? `<span class="badge done">${I.check} Fatto</span>` : ""}`;
  const capitoli = cs => `cap. ${cs.map(c => `<a href="#pdf-c${c}">${c}</a>`).join(", ")}`;

  // ---------- struttura della pagina ----------
  const app = $("#app");
  let TICK = [], RESIZE = [];
  function header(active) {
    const items = [["home", "Home"], ["teoria", "Teoria"], ["pdf", "Dispensa"], ...ORDINE.map(k => [k, SEZ[k].nome]), ["sim", "Simulazione"]];
    return `<header class="top"><div class="top-in"><a class="brand" href="#home" aria-label="Palestra Algebra, home"><span class="logo">${I.logo}</span><span>Palestra <span class="full">Algebra</span></span></a>
<nav class="nav" aria-label="Sezioni">${items.map(([h, t]) => `<a href="#${h}"${active === h ? ' class="on" aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
<button class="icon-btn" type="button" data-act="theme" aria-label="Tema chiaro o scuro">${I.theme}</button></div></header>`;
  }
  const footer = () => `<footer class="foot"><p>Domande ed esercizi con una data vengono dalle prove scritte di Algebra pubblicate sul sito del dipartimento, trascritte qui; il link al PDF originale è in ogni traccia. <b>Le soluzioni sono proposte, non ufficiali</b>: le risposte sono state ricalcolate al computer, ma se qualcosa non ti torna fidati del ragionamento e chiedi. I capitoli citati sono quelli di «Algebra per Informatica», la <a href="#pdf">dispensa degli appunti</a>. Polinomi e grafi non ci sono: sulle tracce sono riservati a chi si è immatricolato prima del 2024/25.</p><p>I progressi restano solo in questo dispositivo. <button type="button" class="lnk" data-act="azzera">Azzera i progressi</button></p></footer>`;
  function render(html, active, titolo) {
    app.innerHTML = header(active) + `<main id="main" tabindex="-1">${html}</main>` + footer();
    document.title = (titolo ? titolo + " · " : "") + "Palestra Algebra";
    window.scrollTo(0, 0);
    const nav = $(".nav"), on = $(".nav .on");
    if (nav && on) nav.scrollLeft += on.getBoundingClientRect().left - nav.getBoundingClientRect().left - 60;
  }
  const short = t => (t.length > 30 ? t.slice(0, 28).trim() + "…" : t);
  function secHead(k, tab) {
    const xs = [[k, "Guida"], [k + "-teo", "Teoria"], [k + "-dom", "Domande"]];
    if (diSez(ESE, k).length) xs.push([k + "-es", "Esercizi"]);
    if (k === "or") xs.push(["or-hasse", "Hasse senza fine"]);
    if (k === "ar") xs.push(["ar-congr", "Congruenze senza fine"]);
    return `<div class="sec-head"><h1><span class="sec-dot" style="background:${COL(k)[0]}"></span>${SEZ[k].lungo}</h1><span class="badge"><span>Dispensa: ${capitoli(SEZ[k].cap)}</span></span></div>
<div class="tabs">${xs.map(([h, t]) => `<a href="#${h}"${tab === h ? ' class="on" aria-current="page"' : ""}>${t}</a>`).join("")}</div>`;
  }

  let TORNA = null, RICARICA = false;                                // si sta tornando indietro; la pagina è stata ricaricata
  const TP = PAGINE_TEORIA({ $, $$, tx, esc, render, secHead, I, data, pdf, COL, EX, DQ, rom, S, save, torna: () => TORNA });
  const LP = LETTORE({ $, $$, tx, esc, render, I, S, save, SIGLA: TP.SIGLA, nudo: TP.nudo, piano: TP.piano, cercaDisp: TP.cercaDisp, torna: () => TORNA, ricarica: () => RICARICA, stretto: () => matchMedia("(max-width: 900px)").matches,
    PDFD: /\/Algebra\/palestra\/[^/]*$/.test(location.pathname) ? "../DispensaAlgebraNuova.pdf" : "https://github.com/FabioRosiello/dispense_uni/blob/main/Algebra/DispensaAlgebraNuova.pdf" });

  // ---------- home ----------
  function avanzamento(k) {
    const es = diSez(ESE, k), dq = diSez(DOM, k), e = es.filter(x => S.done[x.id]).length, d = dq.filter(q => S.dom[q.id]).length, n = es.length + dq.length;
    return { e, ne: es.length, d, nd: dq.length, p: n ? Math.round((e + d) / n * 100) : 0 };
  }
  function prossimo() {
    // si parte dagli argomenti più frequenti: guida, domande delle prove nuove, un esercizio delle prove nuove, poi si passa al successivo
    const giro = ["or", "op", "eq", "fn", "ar", "lg", "ct", "in"];
    for (const k of giro) {
      if (!S.seen[k]) return { t: `Leggi la guida: ${SEZ[k].lungo}`, s: `${SEZ[k].freq[0] === 5 ? "È in tutte le prove nuove" : `È in ${SEZ[k].freq[0]} prove nuove su 5`}. Circa 10 minuti, poi passi alle domande.`, h: "#" + k, b: "Apri la guida" };
      const dq = diSez(DOM, k).filter(nuovo).filter(q => !S.dom[q.id]);
      if (dq.length) return { t: `Domande vere: ${SEZ[k].lungo}`, s: `${dq.length === 1 ? "Ne resta una" : `Ne restano ${dq.length}`} dalle prove nuove, con la correzione subito.`, h: `#${k}-dom`, b: "Vai alle domande", m: [k, "prove"] };
      const ex = diSez(ESE, k).filter(e => !S.done[e.id]).sort((a, b) => nuovo(b) - nuovo(a) || a.liv - b.liv), fatti = diSez(ESE, k).filter(e => S.done[e.id]).length;
      if (ex.length && fatti < 1) return { t: ex[0].tit, s: `${SEZ[k].lungo}, circa ${ex[0].min} minuti.`, h: "#ex-" + ex[0].id, b: "Inizia l'esercizio" };
    }
    if (!S.storia.length) return { t: "Una simulazione completa", s: "Hai visto tutti gli argomenti almeno una volta: prova una traccia intera, a tempo.", h: "#sim", b: "Vai alla simulazione" };
    const resto = giro.map(k => ({ k, ex: diSez(ESE, k).filter(e => !S.done[e.id]).sort((a, b) => a.liv - b.liv)[0], p: avanzamento(k).p })).filter(x => x.ex).sort((a, b) => a.p - b.p);
    if (resto.length) return { t: resto[0].ex.tit, s: `${SEZ[resto[0].k].lungo}: è l'argomento dove hai fatto meno.`, h: "#ex-" + resto[0].ex.id, b: "Inizia l'esercizio" };
    return { t: "Un'altra simulazione", s: "Hai fatto tutti gli esercizi: ora conta il tempo.", h: "#sim", b: "Vai alla simulazione" };
  }
  function secCard(k) {
    const p = avanzamento(k), [c, cs] = COL(k);
    return `<a class="card sec-card" href="#${k}" style="--c:${c};--cs:${cs}"><span class="pill">${SEZ[k].pill}</span><h3>${SEZ[k].lungo}</h3><div class="meta">${SEZ[k].breve}</div><div class="progress"><i style="width:${p.p}%"></i></div><div class="meta">${p.d} di ${p.nd} domande${p.ne ? `, ${p.e} di ${p.ne} esercizi` : ""}</div></a>`;
  }
  const carta = (h, pill, t, d, act) => `<a class="card sec-card" href="${h}"${act || ""} style="--c:var(--accent);--cs:var(--accent-soft)"><span class="pill">${pill}</span><h3>${t}</h3><div class="meta">${d}</div></a>`;
  function pagHome() {
    const nx = prossimo(), ko = DOM.filter(q => fatta(q) === "ko"), rip = LP.ripresa(), er = TP.errori().filter(x => x.n[0] !== "s");
    render(`<section class="hero"><div><h1>Palestra Algebra</h1>
<p class="lead">Allenamento per la prova scritta: teoria collegata alla dispensa, guide con il metodo, domande e ${ESE.length} esercizi delle prove vere, soluzioni punto per punto, diagrammi di Hasse da costruire e simulazioni a tempo.</p>
<div class="card next"><div class="label">Prossimo passo</div><h3>${esc(nx.t)}</h3><p class="mut">${nx.s}</p><a class="btn primary" href="${nx.h}"${nx.m ? ` data-act="modo" data-k="${nx.m[0]}" data-m="${nx.m[1]}"` : ""}>${nx.b} ${I.right}</a></div></div>
<div class="card info"><div class="tag">Dal 16 giugno 2026</div><h3>Com'è la prova</h3><ul>
<li><b>Prima parte, 6 domande</b> sul foglio: vero o falso, «marcare tutte e sole», classificare. Si risponde senza giustificare.</li>
<li><b>Seconda parte, 2 esercizi</b> con molti punti, «giustificando pienamente tutte le risposte», più uno schema sintetico con le sole risposte.</li>
<li>Le ${PROVE.length} prove in questo formato sono tutte qui. Gli altri esercizi vengono dalle prove dal 2012 in poi, scelti e graduati guardandole tutte e 115.</li></ul>
<a class="btn sm" href="#prova">Che cosa esce, argomento per argomento</a></div></section>
${ko.length ? `<a class="card ex-item" href="#errori" style="margin-bottom:20px"><div><h3 style="margin:0 0 2px">Domande da rifare: ${ko.length}</h3><span class="mut">Quelle con almeno una riga sbagliata, da tutti gli argomenti.</span></div><span class="chev">${I.chev}</span></a>` : ""}<a class="card ex-item" href="#studio" style="margin-bottom:20px"><div><h3 style="margin:0 0 2px">Che cosa studiare</h3><span class="mut">${er.length ? `Dai tuoi errori: ${er.slice(0, 3).map(x => `${TP.SIGLA[DISP[x.n].k]} ${x.n}, ${esc(TP.nudo(DISP[x.n].t))}`).join("; ")}${er.length > 3 ? ` e altri ${er.length - 3}` : ""}.` : "I teoremi e i capitoli che servono di più nelle prove; poi, man mano che ti alleni, quelli su cui sbagli."}</span></div><span class="chev">${I.chev}</span></a><h2>Argomenti</h2><div class="grid4">${ORDINE.map(secCard).join("")}</div>
<h2 style="margin-top:24px">Teoria e archivio</h2><div class="grid4">${carta("#pdf", rip ? `Riprendi da pagina ${rip}` : `PDF, ${PDFI.pagine} pagine`, "La dispensa", "Il PDF intero, con l'indice per saltare a ogni teorema e dimostrazione e i tuoi salvaposto.")}${carta("#teoria", `${TIPI.length} tipi`, "Come si fa ogni esercizio", "Gli esercizi delle prove raggruppati per tipo: teoria della dispensa, metodo, esempio e spiegazioni una per una.")}${carta("#archivio", `${PROVE_TUTTE.length} prove`, "Prova per prova", "Scegli una data e trovi ogni esercizio spiegato, punto per punto.")}${carta("#dispensa", `${Object.keys(DISP).length} enunciati`, "Definizioni e teoremi", "Gli enunciati della dispensa con le dimostrazioni, da cercare e da leggere anche sul telefono.")}</div>${LP.segni().length ? `<div class="tchips" style="margin-top:12px"><span class="mut">I tuoi salvaposto:</span>${LP.segni().slice(0, 8).map(s => `<a class="tchip" href="#pdf-m${s.id}" style="--c:var(--accent);--cs:var(--accent-soft)">${esc(short(s.t))}</a>`).join("")}</div>` : ""}
<h2 style="margin-top:24px">Simulazioni a tempo</h2><div class="grid3">
${carta("#sim", "6 domande + 2 esercizi", "Prova a caso", "Domande ed esercizi presi da argomenti diversi, come nelle prove nuove.", ' data-act="simmodo" data-m="caso"')}
${carta("#sim", "5 prove", "Prova vera", "Una delle prove dal 16 giugno 2026, intera e a tempo.", ' data-act="simmodo" data-m="vera"')}
${carta("#sim", "Mezz'ora", "Solo domande", "Sei domande e la correzione riga per riga.", ' data-act="simmodo" data-m="dom"')}</div>
<h2 style="margin-top:24px">Allenamenti senza fine</h2><div class="grid3">
${carta("#or-hasse", "Ordini", "Diagrammi di Hasse", "Un insieme ordinato nuovo ogni volta: costruisci il diagramma e di' che reticolo è.")}
${carta("#ar-congr", "Aritmetica", "Congruenze", "Equazioni congruenziali con lo svolgimento passo per passo.")}
${carta("#or-dom", "Tutti gli argomenti", "Domande generate", "In ogni sezione, alla voce «Senza fine», domande nello stile della prima parte.", ' data-act="modo" data-k="or" data-m="gen"')}</div>
<div class="card how" style="margin-top:18px"><h3>Come si usa</h3><ol><li>Leggi la <b>guida</b> dell'argomento: metodo, tabelle, errori tipici.</li><li>Fai le <b>domande</b> delle prove nuove; quelle sbagliate restano segnate in rosso.</li><li>Fai gli <b>esercizi</b> su carta, scrivendo anche le giustificazioni. Nello schema metti solo le risposte brevi.</li><li>Apri la soluzione, confronta punto per punto e spunta quello che era giusto <b>e</b> giustificato: resta l'elenco dei teoremi da ripassare.</li></ol></div>`, "home");
  }

  // ---------- com'è la prova ----------
  function pagProva() {
    const t = n => `${n} su 5`, pc = n => Math.round(n / 115 * 100), dot = k => `<span class="badge" style="background:${COL(k)[1]};color:${COL(k)[0]}">${SEZ[k].nome}</span>`;
    render(tx(`<div class="crumb"><a href="#home">Home</a><span>›</span><span>Com'è la prova</span></div><h1>Che cosa esce, argomento per argomento</h1>
<section class="g"><h3>Le cinque prove nel nuovo formato</h3><div class="tw"><table class="t"><thead><tr><th>Prova</th><th>6 domande</th><th>2 esercizi</th></tr></thead><tbody>${PROVE.map(p => `<tr><td>${data(p.id)}<br>${pdf(p.id, "PDF")}</td><td><div class="row" style="gap:5px">${p.dom.map(i => dot(DQ[i].sez)).join("")}</div></td><td><div class="row" style="gap:5px">${p.es.map(i => dot(EX[i].sez)).join("")}</div></td></tr>`).join("")}</tbody></table></div>
<p class="mut">Sono esclusi gli esercizi e le domande su polinomi e grafi, riservati agli immatricolati prima del 2024/25. Per questo del 9 luglio ci sono gli esercizi 2 e 3.</p></section>
<section class="g"><h3>Quanto spesso esce ogni argomento</h3><div class="tw"><table class="t"><thead><tr><th>Argomento</th><th>Prove nuove</th><th>Tutte le 115 dal 2012</th></tr></thead><tbody>${ORDINE.slice().sort((a, b) => SEZ[b].freq[1] - SEZ[a].freq[1]).map(k => `<tr><td><a href="#${k}">${SEZ[k].lungo}</a></td><td>${t(SEZ[k].freq[0])}</td><td><div style="display:flex;gap:9px;align-items:center"><div class="progress" style="flex:1;min-width:70px"><i style="width:${pc(SEZ[k].freq[1])}%;background:${COL(k)[0]}"></i></div><span style="min-width:3.2em">${pc(SEZ[k].freq[1])}%</span></div></td></tr>`).join("")}</tbody></table></div>
<p class="mut">La terza colonna viene da una ricerca automatica di parole chiave nei testi delle prove: prendila come ordine di grandezza. La logica è bassa perché fino al 2019 quasi non compariva; dal 2020 c'è in più di metà delle prove.</p></section>
<section class="g"><h3>Che cosa ne segue</h3><ul><li><b>Ordini e reticoli</b> è la prima cosa da preparare: è in 110 prove su 115, spesso come esercizio più lungo.</li><li>Nella seconda parte, finora, sono usciti solo ordini, operazioni o anelli, equivalenze, applicazioni e conteggi. <b>Logica, insiemi e aritmetica</b> stanno tra le domande.</li><li>L'aritmetica però serve dentro gli esercizi: gli inversi e le equazioni in $\\Z_n$ arrivano da lì.</li></ul></section>
<section class="g"><h3>Come sono stati scelti i livelli</h3><ul><li><b>●○○ di base</b>: pochi punti, un solo metodo. Era il tipo di esercizio breve frequente prima del 2026.</li><li><b>●●○ da esame</b>: il livello normale di un esercizio, sia nelle prove nuove sia in quelle degli altri anni.</li><li><b>●●● impegnativo</b>: molti punti, oppure un passaggio che va inventato.</li></ul><p class="mut">I minuti sono una stima. La durata della prova non è scritta sulle tracce.</p></section>`), "home", "Com'è la prova");
  }

  // ---------- guide ed elenchi ----------
  function pagGuida(k) {
    S.seen[k] = 1; save("seen", S.seen);
    render(secHead(k, k) + tx(GUIDE[k]()) + `<div class="pager"><a class="btn" href="#${k}-teo">Teoria ed esercizi dell'archivio</a><a class="btn primary" href="#${k}-dom">Vai alle domande ${I.right}</a></div>`, k, SEZ[k].lungo);
  }
  function pagElenco(k) {
    const xs = diSez(ESE, k), blocco = (t, v) => v.length ? `<div class="group-title">${t}</div><div class="ex-list">${v.map(e => `<a class="card ex-item" href="#ex-${e.id}"><div><h3>${esc(e.tit)}</h3><div class="row">${badges(e)}</div></div><span class="chev">${I.chev}</span></a>`).join("")}</div>` : "";
    render(secHead(k, k + "-es") + blocco("Prove nel nuovo formato", xs.filter(nuovo)) + blocco("Dagli anni precedenti", xs.filter(e => !nuovo(e)).sort((a, b) => a.liv - b.liv)), k, "Esercizi: " + SEZ[k].lungo);
  }

  // ==================== DOMANDE ====================
  const genere = q => q.tipo === "segna" ? "segna" : q.tipo === "aperta" ? "aperta" : q.tipo.col ? "griglia" : "scelta";
  const opzioni = q => q.tipo === "vf" ? ["V", "F"] : q.tipo === "sn" ? ["sì", "no"] : q.tipo;
  const stato = q => { const g = genere(q); return { a: g === "aperta" ? "" : q.righe.map(x => g === "griglia" ? x[1].map(() => 0) : g === "segna" ? 0 : null), v: false, io: null }; };
  const iniziata = (q, st) => { const g = genere(q); return g === "aperta" ? true : g === "griglia" ? st.a.some(x => x.some(Boolean)) : g === "segna" ? st.a.some(Boolean) : st.a.some(x => x != null); };
  function correggi(q, st) {
    const g = genere(q); if (g === "aperta") return { g: st.io === 1 ? 1 : 0, t: 1, righe: [st.io === 1] };
    const righe = q.righe.map((x, i) => g === "griglia" ? x[1].every((v, c) => !!v === !!st.a[i][c]) : g === "segna" ? !!x[1] === !!st.a[i] : st.a[i] === x[1]);
    return { g: righe.filter(Boolean).length, t: righe.length, righe };
  }
  function qHTML(q, st, senzaTesto) {
    const g = genere(q), v = st.v, esito = v ? correggi(q, st) : null, sv = q.gen ? [(SERVE_GEN[q.gen] || "").split(" ").filter(Boolean)] : TP.serve("dom-" + q.id);
    const per = (i, x) => v ? `<div class="qr-p ${esito.righe[i] ? "ok" : "ko"}"><b class="esito">${esito.righe[i] ? "Giusto." : g === "scelta" ? (st.a[i] == null ? `Senza risposta: era «${x[1]}».` : `No, era «${x[1]}».`) : g === "segna" ? (x[1] ? "Andava marcata." : "Non andava marcata.") : "Non tutto giusto."}</b>${tx(x[2])}${esito.righe[i] || q.gen ? "" : TP.rif(sv[i], "dom-" + q.id + "." + i)}</div>` : "";
    const dis = v ? " disabled" : "";
    let corpo;
    if (g === "aperta") corpo = `<textarea class="tx" style="min-height:90px" data-qt="1" aria-label="La tua risposta" placeholder="Scrivi qui o su carta"${dis}>${esc(st.a)}</textarea>` +
      (v ? `<div class="fb neutro"><b>Risposta modello</b>${tx(q.nota)}</div><div class="row"><span>La tua era giusta?</span><button type="button" class="chip${st.io === 1 ? " right" : ""}" data-qio="1">Sì</button><button type="button" class="chip${st.io === 0 ? " wrong" : ""}" data-qio="0">No</button></div>` : "");
    else corpo = q.righe.map((x, i) => {
      if (g === "segna") { const on = !!st.a[i], ok = !!x[1], cl = !v ? (on ? "on" : "") : on ? (ok ? "right" : "wrong") : ok ? "miss" : ""; return `<div class="qr"><button type="button" class="qs ${cl}" data-qs="${i}" aria-pressed="${on}"${dis}><i>${v && on && !ok ? "✗" : "✓"}</i><span>${tx(x[0])}</span></button>${per(i, x)}</div>`; }
      if (g === "griglia") return `<div class="qr"><div class="qr-t">${tx(x[0])}</div><div class="gr">${q.tipo.col.map((c, j) => { const on = !!st.a[i][j], ok = !!x[1][j], cl = !v ? (on ? "on" : "") : on ? (ok ? "right" : "wrong") : ok ? "miss" : ""; return `<button type="button" class="chip ${cl}" data-qg="${i}|${j}" aria-pressed="${on}"${dis}>${tx(c)}${v && (on || ok) ? (on && ok ? " ✓" : on ? " ✗" : " (mancava)") : ""}</button>`; }).join("")}</div>${per(i, x)}</div>`;
      return `<div class="qr"><div class="qr-in"><div class="qr-t">${tx(x[0])}</div><div class="seg" role="group" aria-label="Risposta">${opzioni(q).map(o => { const on = st.a[i] === o, cl = !v ? (on ? "on" : "") : o === x[1] ? "right" : on ? "wrong" : ""; return `<button type="button" class="${cl}" data-qa="${i}|${esc(o)}" aria-pressed="${on}"${dis}>${o}</button>`; }).join("")}</div></div>${per(i, x)}</div>`;
    }).join("");
    return (senzaTesto ? "" : `<div class="q-t">${tx(q.testo)}</div>`) + corpo + (v && q.nota && g !== "aperta" ? `<div class="fb neutro">${tx(q.nota)}</div>` : "") + (v ? TP.rif(TP.insieme(sv), "dom-" + q.id).replace("Serve:", "Per questa domanda serve:") : "");
  }
  function montaDom(el, q, st, cambia) {
    const dis = () => { el.innerHTML = qHTML(q, st); };
    el.onclick = e => {
      const b = e.target.closest("button"); if (!b || !el.contains(b)) return;
      if (b.dataset.qio != null) { st.io = +b.dataset.qio; dis(); if (cambia) cambia("io"); return; }
      if (st.v) return;
      if (b.dataset.qa) { const [i, ...o] = b.dataset.qa.split("|"), v = o.join("|"); st.a[+i] = st.a[+i] === v ? null : v; $$("button", b.parentNode).forEach(x => { const on = st.a[+i] != null && x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); }
      else if (b.dataset.qs) { const i = +b.dataset.qs; st.a[i] = st.a[i] ? 0 : 1; b.classList.toggle("on", !!st.a[i]); b.setAttribute("aria-pressed", !!st.a[i]); }
      else if (b.dataset.qg) { const [i, j] = b.dataset.qg.split("|").map(Number); st.a[i][j] = st.a[i][j] ? 0 : 1; b.classList.toggle("on", !!st.a[i][j]); b.setAttribute("aria-pressed", !!st.a[i][j]); }
      else return;
      if (cambia) cambia("a");
    };
    el.oninput = e => { if (e.target.dataset.qt) { st.a = e.target.value; if (cambia) cambia("a"); } };
    dis(); return { dis };
  }

  let Q = null;
  const esitoDom = z => ({ g: z.g, t: z.t, k: z.righe.map((x, i) => (x ? -1 : i)).filter(i => i >= 0) });   // giuste, totali, quali righe sono sbagliate
  const fatta = q => S.dom[q.id] ? (S.dom[q.id].g === S.dom[q.id].t ? "ok" : "ko") : "";
  function pagDomande(k) {
    const tutte = diSez(DOM, k), prove = tutte.filter(nuovo), anni = tutte.filter(q => !nuovo(q)), modo = load("dm:" + k, "prove");
    const lista = modo === "gen" ? null : modo === "anni" ? anni : prove;
    if (!Q || Q.k !== k || Q.modo !== modo) { const p = lista ? lista.findIndex(q => !S.dom[q.id]) : 0; Q = { k, modo, lista, pos: p < 0 ? 0 : p, st: {}, q: null, fine: false }; }
    const chip = (m, t) => `<button type="button" class="chip${m === modo ? " on" : ""}" data-act="dmodo" data-m="${m}">${t}</button>`;
    render(secHead(k, k + "-dom") + `<div class="modi">${chip("prove", `Prove nuove (${prove.length})`)}${chip("anni", `Altri anni e nuove (${anni.length})`)}${chip("gen", "Senza fine")}</div><div class="card" id="qc"></div>`, k, "Domande: " + SEZ[k].lungo);
    cartaDom();
  }
  function pagErrori() {
    const lista = DOM.filter(q => fatta(q) === "ko"); Q = { k: null, modo: "err", lista, pos: 0, st: {}, q: null, fine: false };
    render(`<div class="crumb"><a href="#home">Home</a><span>›</span><span>Domande da rifare</span></div><h1>Domande da rifare</h1><p class="lead">Quelle in cui almeno una riga era sbagliata. Quando le rifai tutte giuste spariscono da qui.</p><div class="card" id="qc">${lista.length ? "" : `<h2>Non ce ne sono</h2><p>Tutte le domande fatte finora erano giuste.</p><a class="btn primary" href="#home">Torna alla home</a>`}</div>`, "home", "Domande da rifare");
    if (lista.length) cartaDom();
  }
  function cartaDom() {
    const c = $("#qc"); if (!c || !Q) return;
    const gen = Q.modo === "gen", G = S.gen[Q.k] || { d: 0, g: 0, t: 0 };
    if (!gen && Q.fine) {
      const no = Q.lista.filter(q => fatta(q) !== "ok"), si = Q.lista.length - no.length;
      c.innerHTML = `<h2>Fine del giro: ${si} su ${Q.lista.length} tutte giuste</h2><p>${no.length ? "Rifai subito quelle con almeno una riga sbagliata, finché sono fresche." : "Tutte giuste. Passa agli esercizi, o alle domande senza fine."}</p><div class="row">${no.length ? `<button class="btn primary" type="button" data-act="qrifai">Rifai le ${no.length} sbagliate</button>` : diSez(ESE, Q.k).length ? `<a class="btn primary" href="#${Q.k}-es">Vai agli esercizi ${I.right}</a>` : ""}${Q.k ? `<button class="btn" type="button" data-act="dmodo" data-m="gen">Domande senza fine</button>` : `<a class="btn" href="#home">Torna alla home</a>`}</div>`;
      return;
    }
    if (gen && !Q.q) Q.q = GEN.domanda(Q.k);
    const q = gen ? Q.q : Q.lista[Q.pos], st = Q.st[q.id] || (Q.st[q.id] = stato(q));
    const testa = gen ? `<b>Domanda generata</b><span class="mut">Fatte: ${G.d}${G.t ? ` · righe giuste ${G.g} su ${G.t}` : ""}</span>`
      : `<b>Domanda ${Q.pos + 1} di ${Q.lista.length}</b><div class="dots" role="group" aria-label="Vai alla domanda">${Q.lista.map((x, i) => `<button type="button" class="${fatta(x)}${i === Q.pos ? " cur" : ""}" data-act="qvai" data-n="${i}" aria-label="Domanda ${i + 1}${fatta(x) === "ok" ? ", giusta" : fatta(x) === "ko" ? ", con errori" : ""}">${i + 1}</button>`).join("")}</div>`;
    c.innerHTML = `<div class="qhead">${testa}</div><div class="q-src">${fonte(q, "domanda")}${linkFonte(q)}</div><div id="qx"></div><div id="qe" role="status"></div><div class="row" id="qb" style="margin-top:12px"></div>`;
    const aperta = genere(q) === "aperta";
    const piede = () => {
      const b = $("#qb"), e = $("#qe");
      if (!st.v) { e.innerHTML = ""; b.innerHTML = `<button class="btn primary" type="button" data-act="qver"${iniziata(q, st) ? "" : " disabled"}>${aperta ? "Mostra la risposta" : "Verifica"}</button><button class="btn ghost" type="button" data-act="qavanti">${gen ? "Un'altra" : "Salta"}</button>`; return; }
      const z = correggi(q, st);
      e.innerHTML = aperta ? "" : `<div class="fb ${z.g === z.t ? "ok" : "ko"}"><b>${z.g === z.t ? "Tutta giusta." : `${z.g} ${z.g === 1 ? "riga giusta" : "righe giuste"} su ${z.t}.`}</b></div>`;
      b.innerHTML = `<button class="btn primary" type="button" data-act="qavanti">${gen ? "Un'altra" : Q.pos + 1 < Q.lista.length ? "Avanti" : "Fine del giro"} ${I.right}</button>${gen ? "" : `<button class="btn ghost" type="button" data-act="qri">Rifalla</button>`}`;
    };
    Q.ver = () => { st.v = true; m.dis(); if (!aperta) registra(); piede(); };
    const registra = () => {
      const z = correggi(q, st);
      if (gen) { S.gen[Q.k] = { d: G.d + 1, g: G.g + z.g, t: G.t + z.t }; save("gen", S.gen); }
      else { S.dom[q.id] = esitoDom(z); save("dom", S.dom); const d = $$(".dots button")[Q.pos]; if (d) { d.classList.remove("ok", "ko"); d.classList.add(fatta(q)); } }
    };
    const m = montaDom($("#qx"), q, st, w => { if (w === "io") registra(); if (!st.v) piede(); });
    piede();
  }

  // ==================== ESERCIZI ====================
  const traccia = ex => tx(`${ex.testo}<ol class="punti">${ex.punti.map((p, i) => `<li><span class="rn">(${rom(ex, i)})</span><span>${p}</span></li>`).join("")}</ol>`);
  const poset = ex => ORD.crea(ex.hasse.el, ex.hasse.le, ex.hasse.et || (x => String(x).replace("-", "−")));
  function pagEsercizio(id) {
    const ex = EX[id]; if (!ex) return pagHome();
    const k = ex.sez, xs = diSez(ESE, k), ord = [...xs.filter(nuovo), ...xs.filter(e => !nuovo(e)).sort((a, b) => a.liv - b.liv)], i = ord.indexOf(ex), prev = ord[i - 1], next = ord[i + 1];
    render(`<div class="crumb"><a href="#${k}-es">${SEZ[k].lungo}</a><span>›</span><span>${esc(short(ex.tit))}</span></div>
<div class="ex-head"><h1>${esc(ex.tit)}</h1><div class="row">${badges(ex)}<span class="timer" data-timer="${id}"></span></div></div>
<div class="ex-grid"><section class="card trace"><h3>Traccia</h3>${traccia(ex)}<p class="mut" style="margin:12px 0 0;font-size:.88rem">${linkFonte(ex)}</p>${TIPI_ESE[id] ? `<div class="group-title">Come si fa</div><div class="tchips">${TP.chips(TIPI_ESE[id].split(" "))}</div>` : ""}${TP.scheda(id)}</section>
<section class="card work"><h3>Lavora qui</h3><div class="hints" data-hints="${id}"><button class="btn sm" type="button" data-act="hint">${I.bulb} Mostra un aiuto (0/${ex.aiuti.length})</button></div><div class="lv" data-lv="${id}"></div>
<p class="pad-note">Scrivi le giustificazioni su carta, come all'esame. «Schema»: solo le risposte brevi, le ritrovi accanto alla soluzione.${ex.hasse ? " «Diagramma»: trascina gli elementi e tocca due elementi per collegarli." : ""} Tutto resta salvato su questo dispositivo, tranne «A mano», che resta finché la pagina è aperta.</p></section></div>
<div class="solbar"><button class="btn primary" type="button" data-act="sol">${I.eye} Ho finito: mostra la soluzione</button><button class="btn" type="button" data-act="done" data-id="${id}">${S.done[id] ? "Segnato come fatto" : "Segna come fatto"}</button></div>
<section class="card sol" id="sol" hidden></section>
<div class="pager">${prev ? `<a class="btn" href="#ex-${prev.id}">${I.left} ${esc(short(prev.tit))}</a>` : "<span></span>"}${next ? `<a class="btn" href="#ex-${next.id}">${esc(short(next.tit))} ${I.right}</a>` : `<a class="btn" href="#${k}-es">Tutti gli esercizi</a>`}</div>`, k, ex.tit);
    montaTimer($(`[data-timer="${id}"]`), id);
    montaLavoro($(`[data-lv="${id}"]`), id, ex);
  }
  function soluzione(ex, key) {
    const mie = (load("lv:" + key, null) || {}).sch || [], st = S.chk[ex.id] || [], n = ex.sol.length, c = ex.sol.filter((_, j) => st[j]).length;
    const fig = ex.hasse && ex.sol.findIndex(s => s.fig), sv = TP.serve("ex-" + ex.id);
    return `<h2>Soluzione <span class="lbl">Proposta, non ufficiale</span></h2><p class="mut">Confronta punto per punto. La spunta va messa solo se la risposta era giusta <b>e</b> giustificata. Punti a posto: <span class="score" data-score="${ex.id}">${c}/${n}</span></p>` +
      ex.sol.map((s, i) => `<div class="sv"><div class="ris"><span class="rn">(${rom(ex, i)})</span><span>${tx(s.r)}</span></div>${mie[i] ? `<div class="tua"><b>La tua: </b>${esc(mie[i])}</div>` : ""}${i === fig ? `<div class="dgbox" style="margin-bottom:10px">${ORD.svg(poset(ex))}</div>` : ""}${tx(s.h)}${TP.rif(sv[i], "ex-" + ex.id + "." + i)}<label class="chkl"><input type="checkbox" data-chk="${ex.id}" data-j="${i}"${st[i] ? " checked" : ""}><span>Giusto e giustificato</span></label></div>`).join("") +
      `<h3 style="margin-top:18px">Errori tipici</h3><ul class="errs">${ex.err.map(x => `<li>${tx(x)}</li>`).join("")}</ul><h3 style="margin-top:18px">Da ripassare</h3><div data-rip="${ex.id}" data-zona="rip-${ex.id}">${TP.daRipassare(ex.id)}</div><p class="mut" style="margin-top:12px">Il metodo è nella <a href="#${ex.sez}">guida ${esc(SEZ[ex.sez].lungo)}</a>. ${linkFonte(ex)}</p>`;
  }

  function apriSol() { const s = $("#sol"), id = location.hash.slice(4); s.innerHTML = soluzione(EX[id], id); s.hidden = false; $("[data-act=sol]").hidden = true; }

  // ---------- spazio di lavoro: schema, diagramma, appunti, a mano ----------
  const SIMB = ["∈", "∉", "⊆", "∪", "∩", "∖", "△", "∅", "∀", "∃", "¬", "∧", "∨", "→", "↔", "≡", "≤", "≥", "≠", "·", "ℕ", "ℤ", "ℚ", "²", "³", "ⁿ", "{ }", "[ ]", "( )"];
  function montaLavoro(el, key, ex) {
    if (!el) return;
    const st = load("lv:" + key, null) || {}; st.sch = st.sch || []; st.note = st.note || "";
    const tabs = [["sch", "Schema"], ex.hasse && ["hs", "Diagramma"], ["note", "Appunti"], ["pad", "A mano"]].filter(Boolean);
    let w = tabs.some(t => t[0] === st.w) ? st.w : "sch", t = null, ultimo = null, padOn = false, hsOn = false;
    const store = () => save("lv:" + key, st);
    el.innerHTML = `<div class="ws-tabs" role="group" aria-label="Spazio di lavoro">${tabs.map(([a, b]) => `<button type="button" data-w="${a}"${a === w ? ' class="on"' : ""}>${b}</button>`).join("")}</div>
<div class="simboli" aria-label="Simboli da inserire">${SIMB.map(s => `<button type="button" data-s="${s}" aria-label="Inserisci ${s}">${s}</button>`).join("")}</div>
<div data-p="sch"><div class="sch">${ex.punti.map((p, i) => `<label class="rn" for="s-${key}-${i}">(${rom(ex, i)})</label><textarea id="s-${key}-${i}" rows="1" data-i="${i}" spellcheck="false">${esc(st.sch[i] || "")}</textarea>`).join("")}</div></div>
${ex.hasse ? `<div data-p="hs"></div>` : ""}<div data-p="note"><textarea class="tx" data-note="1" spellcheck="false" aria-label="Appunti" placeholder="Conti, controesempi, frasi da scrivere…">${esc(st.note)}</textarea></div><div data-p="pad"><div class="pad"></div></div>`;
    const alza = a => { a.style.height = "auto"; a.style.height = Math.max(44, a.scrollHeight + 2) + "px"; };
    const mostra = () => {
      $$("[data-p]", el).forEach(p => { p.hidden = p.dataset.p !== w; }); $(".simboli", el).hidden = w === "pad" || w === "hs";
      if (w === "pad" && !padOn) { montaPad($(".pad", el), key); padOn = true; }
      if (w === "hs" && !hsOn) { montaHasse($('[data-p="hs"]', el), key, poset(ex)); hsOn = true; }
      if (w === "sch") $$(".sch textarea", el).forEach(alza);
      RESIZE.forEach(f => f());
    };
    el.addEventListener("input", e => { const a = e.target; if (a.dataset.i != null) { st.sch[+a.dataset.i] = a.value; alza(a); } else if (a.dataset.note) st.note = a.value; else return; clearTimeout(t); t = setTimeout(store, 250); });
    el.addEventListener("focusin", e => { if (e.target.tagName === "TEXTAREA") ultimo = e.target; });
    el.addEventListener("pointerdown", e => { if (e.target.closest("[data-s]")) e.preventDefault(); });
    el.addEventListener("click", e => {
      const b = e.target.closest("[data-w]"); if (b) { w = st.w = b.dataset.w; store(); $$(".ws-tabs button", el).forEach(x => x.classList.toggle("on", x === b)); mostra(); return; }
      const s = e.target.closest("[data-s]"); if (!s) return;
      const a = ultimo && ultimo.offsetParent ? ultimo : $(w === "note" ? "[data-note]" : ".sch textarea", el), v = s.dataset.s, copp = v.length === 3, ins = copp ? v[0] + v[2] : v, p = a.selectionStart == null ? a.value.length : a.selectionStart, f = a.selectionEnd == null ? p : a.selectionEnd;
      a.value = a.value.slice(0, p) + ins + a.value.slice(f); a.focus(); const c = p + (copp ? 1 : ins.length); a.setSelectionRange(c, c); a.dispatchEvent(new Event("input", { bubbles: true }));
    });
    mostra();
  }

  // ---------- costruttore di diagrammi di Hasse ----------
  function montaHasse(el, key, P, esito) {
    const n = P.n, per = Math.ceil(n / 2), et = P.et.map(esc);
    const inizio = () => ({ p: P.et.map((_, i) => [((i % per) + 0.5) / per, i < per ? 0.8 : 0.93]), e: [] });
    let st = key ? load("hb:" + key, null) : null; if (!st || !st.p || st.p.length !== n) st = inizio();
    let sel = null, drag = null, segni = null, storia = [];
    el.innerHTML = `<div class="hb"><div class="hb-bar"><button class="btn sm primary" type="button" data-h="ver">Verifica</button><button class="btn sm" type="button" data-h="ord">${I.tidy} Riordina</button><button class="btn sm" type="button" data-h="undo">${I.undo} Annulla</button><button class="btn sm quadro" type="button" data-h="zero" aria-label="Ricomincia da capo" title="Ricomincia da capo">${I.trash}</button></div>
<div class="hb-area"><svg aria-hidden="true"></svg>${et.map((t, i) => `<button type="button" class="hn" data-i="${i}">${t}</button>`).join("")}</div><div class="hb-res" hidden role="status"></div><div class="hb-note">Trascina gli elementi per sistemarli: chi è più piccolo va più in basso. Tocca due elementi per collegarli, di nuovo per togliere la linea.</div></div>`;
    const area = $(".hb-area", el), svg = $("svg", area), nodi = $$(".hn", area), res = $(".hb-res", el);
    const salva = () => { if (key) save("hb:" + key, st); };
    const foto = () => { storia.push(JSON.stringify(st)); if (storia.length > 60) storia.shift(); };
    const disegna = () => {
      nodi.forEach((b, i) => { b.style.left = st.p[i][0] * 100 + "%"; b.style.top = st.p[i][1] * 100 + "%"; b.classList.toggle("sel", sel === i); b.setAttribute("aria-pressed", sel === i); });
      svg.innerHTML = st.e.map(([i, j]) => `<line class="${segni ? segni[i + "," + j] || "" : ""}" x1="${st.p[i][0] * 100}%" y1="${st.p[i][1] * 100}%" x2="${st.p[j][0] * 100}%" y2="${st.p[j][1] * 100}%"/>`).join("");
    };
    const pulisci = () => { segni = null; res.hidden = true; };
    const collega = (a, b) => { foto(); const k = st.e.findIndex(([i, j]) => (i === a && j === b) || (i === b && j === a)); if (k >= 0) st.e.splice(k, 1); else st.e.push([a, b]); pulisci(); salva(); };
    const tocca = i => { if (sel === null) sel = i; else { if (sel !== i) collega(sel, i); sel = null; } disegna(); };
    const lim = (v, a, b) => Math.max(a, Math.min(b, v));
    area.addEventListener("pointerdown", e => {
      const b = e.target.closest(".hn"); if (!b) { if (sel !== null) { sel = null; disegna(); } return; }
      if (e.button > 0) return; e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) { /* niente */ }
      drag = { i: +b.dataset.i, x: e.clientX, y: e.clientY, p: st.p[+b.dataset.i].slice(), id: e.pointerId, mosso: false };
    });
    area.addEventListener("pointermove", e => {
      if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.mosso) { if (Math.hypot(dx, dy) < 7) return; drag.mosso = true; foto(); if (segni) pulisci(); }
      const w = area.clientWidth, h = area.clientHeight, m = nodi[drag.i].offsetWidth / 2 / w;
      st.p[drag.i] = [lim(drag.p[0] + dx / w, m, 1 - m), lim(drag.p[1] + dy / h, 22 / h, 1 - 22 / h)]; disegna();
    });
    const su = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (d.mosso) salva(); else if (e.type === "pointerup") tocca(d.i); };
    area.addEventListener("pointerup", su); area.addEventListener("pointercancel", su);
    area.addEventListener("click", e => { const b = e.target.closest(".hn"); if (b && e.detail === 0) tocca(+b.dataset.i); });
    area.addEventListener("keydown", e => { const b = e.target.closest(".hn"), d = { ArrowUp: [0, -0.05], ArrowDown: [0, 0.05], ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0] }[e.key]; if (!b || !d) return; e.preventDefault(); const i = +b.dataset.i; st.p[i] = [lim(st.p[i][0] + d[0], 0.07, 0.93), lim(st.p[i][1] + d[1], 0.06, 0.94)]; pulisci(); salva(); disegna(); });
    function riordina() {
      foto(); const R = P.et.map((_, i) => P.et.map((_, j) => i === j)); st.e.forEach(([i, j]) => { const [a, b] = st.p[i][1] >= st.p[j][1] ? [i, j] : [j, i]; R[a][b] = true; });
      for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (R[i][k] && R[k][j]) R[i][j] = true;
      const q = ORD.posizioni(ORD.crea([...Array(n).keys()], (i, j) => R[i][j])), ax = Math.min(...q.x), bx = Math.max(...q.x), ay = Math.min(...q.y), by = Math.max(...q.y);
      const mg = Math.max(...nodi.map(b => b.offsetWidth)) / 2 / area.clientWidth + 0.01;
      st.p = q.x.map((x, i) => [bx > ax ? mg + (x - ax) / (bx - ax) * (1 - 2 * mg) : 0.5, by > ay ? 0.91 - (q.y[i] - ay) / (by - ay) * 0.82 : 0.5]); pulisci(); salva(); disegna();
    }
    function verifica() {
      const C = ORD.coperture(P), cs = new Set(C.map(c => c.join())), no = [], w = area.clientWidth, h = area.clientHeight; segni = {}; sel = null;
      st.e.forEach(([i, j]) => {
        const dy = (st.p[i][1] - st.p[j][1]) * h, [a, b] = dy >= 0 ? [i, j] : [j, i], v = cs.has(a + "," + b), z = cs.has(b + "," + a);
        if ((v || z) && Math.abs(dy) < 12) no.push(`<b>${et[i]}</b> e <b>${et[j]}</b> vanno collegati, ma sono alla stessa altezza: metti più in alto il più grande.`);
        else if (z) no.push(`<b>${et[a]}</b> e <b>${et[b]}</b> vanno collegati, ma al contrario: <b>${et[b]}</b> deve stare sotto.`);
        else if (!v && ORD.confr(P, a, b)) { const [u, t] = P.L[a][b] ? [a, b] : [b, a], m = ORD.idx(P).find(x => x !== u && x !== t && P.L[u][x] && P.L[x][t]); no.push(`<b>${et[u]}</b>–<b>${et[t]}</b>: sono in relazione, ma la linea è di troppo, perché in mezzo c'è <b>${et[m]}</b>.`); }
        else if (!v) no.push(`<b>${et[a]}</b>–<b>${et[b]}</b>: non sono in relazione.`);
        else {
          segni[i + "," + j] = "ok"; const [x1, y1, x2, y2] = [st.p[i][0] * w, st.p[i][1] * h, st.p[j][0] * w, st.p[j][1] * h], L2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
          ORD.idx(P).forEach(q => { if (q === i || q === j) return; const X = st.p[q][0] * w, Y = st.p[q][1] * h, t = lim(((X - x1) * (x2 - x1) + (Y - y1) * (y2 - y1)) / L2, 0, 1); if (Math.hypot(X - x1 - t * (x2 - x1), Y - y1 - t * (y2 - y1)) < 14) no.push(`La linea <b>${et[i]}</b>–<b>${et[j]}</b> passa sopra <b>${et[q]}</b>: sposta <b>${et[q]}</b>, altrimenti si legge male.`); });
          return;
        }
        segni[i + "," + j] = "ko";
      });
      const manca = C.filter(([i, j]) => !st.e.some(([u, v]) => (u === i && v === j) || (u === j && v === i)));
      if (manca.length) no.push(`${manca.length === 1 ? "Manca una linea" : `Mancano ${manca.length} linee`}. Un indizio: chi copre <b>${et[manca[0][0]]}</b>?`);
      const ok = !no.length; res.className = "hb-res " + (ok ? "ok" : "ko"); res.hidden = false;
      res.innerHTML = ok ? `<b>Diagramma giusto.</b> ${C.length} linee, tutte coperture.` : `<b>Non ancora.</b><ul>${no.map(x => `<li>${x}</li>`).join("")}</ul>`;
      disegna(); if (esito) esito(ok); return ok;
    }
    el.addEventListener("click", e => { const b = e.target.closest("[data-h]"); if (!b) return; const a = b.dataset.h; if (a === "ver") verifica(); else if (a === "ord") riordina(); else if (a === "undo") { if (storia.length) { st = JSON.parse(storia.pop()); sel = null; pulisci(); salva(); disegna(); } } else if (a === "zero") { foto(); st = inizio(); sel = null; pulisci(); salva(); disegna(); } });
    disegna(); return { verifica };
  }

  // ---------- Hasse senza fine ----------
  let H = null;
  function pagHasse(nuova) {
    const liv = load("hliv", 2); if (!H || nuova) H = { q: GEN.hasse(liv), a: { mi: [], ma: [], ret: null, dis: null, com: null, boo: null }, v: false, d: null };
    const G = S.gym.hasse || { f: 0, g: 0 };
    render(secHead("or", "or-hasse") + `<div class="modi">${[[1, "Facile, 5 elementi"], [2, "Medio, 6 o 7"], [3, "Difficile, 8"]].map(([l, t]) => `<button type="button" class="chip${l === liv ? " on" : ""}" data-act="hliv" data-l="${l}">${t}</button>`).join("")}</div>
<div class="ex-grid"><section class="card"><div class="qhead"><h3 style="margin:0">1. Costruisci il diagramma</h3><span class="mut">Fatti ${G.f}, senza errori ${G.g}</span></div><p>${tx(H.q.testo)}</p><div id="hx"></div><div class="row" style="margin-top:10px"><button class="btn sm ghost" type="button" data-act="hmostra">${I.eye} Mostra il diagramma</button></div><div id="hs"></div></section>
<section class="card"><h3>2. Rispondi</h3><div id="hd"></div>${TP.rif(SERVE_GEN.hasse.split(" "), "hasse")}</section></div><div class="pager"><span></span><button class="btn" type="button" data-act="hnuovo">Un altro insieme ${I.right}</button></div>`, "or", "Hasse senza fine");
    montaHasse($("#hx"), null, H.q.P, ok => { if (H.d === null) H.d = ok; }); domHasse(); if (H.vis) mostraHasse();
  }
  function mostraHasse() { H.vis = true; $("#hs").innerHTML = `<div class="dgbox" style="margin-top:10px">${ORD.svg(H.q.P)}</div>`; }
  function domHasse() {
    const el = $("#hd"); if (!el) return; const P = H.q.P, A = ORD.analisi(P), a = H.a, v = H.v, dis = v ? " disabled" : "";
    const multi = (k, t, giusti) => `<div class="qr"><div class="qr-t">${t}</div><div class="gr">${P.et.map((e, i) => { const on = a[k].includes(i), ok = giusti.includes(i), cl = !v ? (on ? "on" : "") : on ? (ok ? "right" : "wrong") : ok ? "miss" : ""; return `<button type="button" class="chip ${cl}" data-hm="${k}|${i}" aria-pressed="${on}"${dis}>${esc(e)}</button>`; }).join("")}</div>${v ? `<div class="qr-p ${a[k].slice().sort().join() === giusti.slice().sort().join() ? "ok" : "ko"}">${k === "mi" ? A.tMin : A.tMax}</div>` : ""}</div>`;
    const sn = (k, t, giusto, sp) => `<div class="qr"><div class="qr-in"><div class="qr-t">${t}</div><div class="seg">${["sì", "no"].map(o => { const x = o === "sì", on = a[k] === x, cl = !v ? (on ? "on" : "") : x === giusto ? "right" : on ? "wrong" : ""; return `<button type="button" class="${cl}" data-hs="${k}|${o}" aria-pressed="${on}"${dis}>${o}</button>`; }).join("")}</div></div>${v ? `<div class="qr-p ${a[k] === giusto ? "ok" : "ko"}">${sp}</div>` : ""}</div>`;
    const ret = A.R.ok, oltre = v ? ret : a.ret === true;
    el.innerHTML = multi("mi", "Elementi minimali", A.mi) + multi("ma", "Elementi massimali", A.ma) + sn("ret", "È un reticolo?", ret, A.tRet) + (oltre ? sn("dis", "È distributivo?", ret && A.D.ok, A.tDis) + sn("com", "È complementato?", !!A.compl, A.tCom) + sn("boo", "È booleano?", !!A.bool, A.tBoo) : "") +
      (v ? "" : `<div class="row" style="margin-top:12px"><button class="btn primary" type="button" data-act="hver"${a.ret === null || !a.mi.length || !a.ma.length || (a.ret && [a.dis, a.com, a.boo].includes(null)) ? " disabled" : ""}>Verifica le risposte</button></div>`);
  }
  function verHasse() {
    const A = ORD.analisi(H.q.P), a = H.a, uguali = (x, y) => x.slice().sort().join() === y.slice().sort().join(), ret = A.R.ok;
    const ok = uguali(a.mi, A.mi) && uguali(a.ma, A.ma) && a.ret === ret && (!ret || (a.dis === A.D.ok && a.com === A.compl && a.boo === A.bool));
    H.v = true; const G = S.gym.hasse || { f: 0, g: 0 }; S.gym.hasse = { f: G.f + 1, g: G.g + (ok ? 1 : 0) }; save("gym", S.gym); domHasse(); mostraHasse();
  }

  // ---------- congruenze senza fine ----------
  let C = null;
  function pagCongr(nuova) {
    const liv = load("cliv", 1); if (!C || nuova) C = { q: GEN.congruenza(liv), r: "", m: "", v: null, vis: false, prove: 0 };
    const G = S.gym.congr || { f: 0, g: 0 }, q = C.q;
    render(secHead("ar", "ar-congr") + `<div class="modi">${[[1, "Facile"], [2, "Da esame"], [3, "Numeri grandi"]].map(([l, t]) => `<button type="button" class="chip${l === liv ? " on" : ""}" data-act="cliv" data-l="${l}">${t}</button>`).join("")}</div>
<section class="card"><div class="qhead"><b>Trova tutti gli interi $n$ tali che</b><span class="mut">Giuste al primo colpo: ${G.g} su ${G.f}</span></div>
<div class="q-t" style="font-size:1.25rem;margin:14px 0">$${q.testo}$</div>
<div class="row" style="margin-bottom:12px"><span class="inl">$n\\in$ [<input id="cr" type="text" inputmode="numeric" aria-label="Rappresentante della classe" value="${esc(C.r)}"${C.v && C.v[0] ? " disabled" : ""}>] modulo <input id="cm" type="text" inputmode="numeric" aria-label="Modulo della classe" value="${esc(C.m)}"${C.v && C.v[0] ? " disabled" : ""}></span></div>
<div class="row"><button class="btn primary" type="button" data-act="cver"${C.v && C.v[0] ? " disabled" : ""}>${C.prove && !C.v[0] ? "Riprova" : "Verifica"}</button><button class="btn" type="button" data-act="cno"${C.v && C.v[0] ? " disabled" : ""}>Nessuna soluzione</button><button class="btn ghost" type="button" data-act="cvis">${I.eye} Svolgimento</button></div>
<div id="cf" role="status">${C.v ? `<div class="fb ${C.v[0] ? "ok" : "ko"}">${C.v[1]}</div>` : ""}</div><div id="cp">${C.vis ? svolgi() : ""}</div>${TP.rif(SERVE_GEN.congruenza.split(" "), "congr")}</section><div class="pager"><span></span><button class="btn" type="button" data-act="cnuova">Un'altra equazione ${I.right}</button></div>`.replace(/\$([^$]+?)\$/g, m => tx(m)), "ar", "Congruenze senza fine");
  }
  const svolgi = () => `<h3 style="margin-top:14px">Svolgimento</h3><ol class="steps">${C.q.passi.map(p => `<li>${tx(p)}</li>`).join("")}</ol><p><b>Risposta:</b> ${C.q.sol ? tx(`$[${C.q.sol.r}]_{${C.q.sol.m}}$`) : "nessuna soluzione"}.</p>`;
  function verCongr(no) {
    const q = C.q, s = q.sol; C.r = $("#cr").value.trim(); C.m = $("#cm").value.trim();
    let ok = false, t;
    if (no) { ok = !s; t = ok ? "<b>Giusto.</b> Il MCD non divide il termine noto." : "<b>No:</b> le soluzioni ci sono. Controlla se il MCD divide il termine noto."; }
    else {
      const x = parseInt(C.r, 10), m = Math.abs(parseInt(C.m, 10)); if (!Number.isInteger(x) || !Number.isInteger(m) || !m) { $("#cf").innerHTML = `<div class="fb neutro">Scrivi due numeri interi: un rappresentante e il modulo.</div>`; return; }
      const va = y => GEN.mod(q.c * y + q.b0 - q.e * y - q.b1, q.m) === 0;
      if (!s) t = "<b>No:</b> questa equazione non ha soluzioni.";
      else if (m === s.m && GEN.mod(x - s.r, m) === 0) { ok = true; t = "<b>Giusto.</b>"; }
      else if (!va(x)) t = tx(`<b>No:</b> $n=${x}$ non è una soluzione. Prova a sostituirlo.`);
      else if (m % s.m === 0) t = tx(`<b>Quasi:</b> quelli che hai scritto sono soluzioni, ma non sono tutte. Quando si dividono i due membri si divide anche il modulo.`);
      else t = tx(`<b>Quasi:</b> $${x}$ è una soluzione, ma nella tua classe ci sono anche numeri che non lo sono: il modulo non è quello giusto.`);
    }
    C.v = [ok, t]; if (ok) C.vis = true; if (!C.prove++ && !C.visto) { const G = S.gym.congr || { f: 0, g: 0 }; S.gym.congr = { f: G.f + 1, g: G.g + (ok ? 1 : 0) }; save("gym", S.gym); } const y = window.scrollY; pagCongr(); window.scrollTo(0, y);
  }

  // ==================== SIMULAZIONE ====================
  let SIM = load("sim", null);
  const salvaSim = () => { const s = SIM && Object.assign({}, SIM, { dom: SIM.dom.map(q => typeof q === "string" ? q : Object.assign({}, q, { hasse: undefined, dati: undefined })) }); save("sim", s); };
  const qSim = q => typeof q === "string" ? DQ[q] : q;
  const MODI = { caso: { t: "Prova a caso", d: "6 domande di argomenti diversi e 2 esercizi, come nelle prove dal 16 giugno 2026.", dur: 150 }, vera: { t: "Prova vera", d: "Una delle cinque prove nel nuovo formato, nell'ordine originale.", dur: 150 }, dom: { t: "Solo domande", d: "La prima parte da sola: 6 domande, correzione riga per riga.", dur: 30 } };
  function pagSim() {
    const m = MODI[load("simModo", "caso")] ? load("simModo", "caso") : "caso", M = MODI[m], corso = SIM && !SIM.t1;
    const st = S.storia.slice(-6).reverse();
    render(`<div class="sec-head"><h1>Simulazione della prova</h1></div>${corso ? `<div class="card next" style="margin-bottom:14px"><div class="label">In corso</div><h3>${esc(SIM.nome)}</h3><p class="mut">È rimasta aperta: il tempo continua a scorrere.</p><div class="row"><a class="btn primary" href="#sim-run">Riprendi</a><button class="btn" type="button" data-act="simbutta">Lascia perdere</button></div></div>` : ""}
<div class="modi">${Object.entries(MODI).map(([id, x]) => `<button type="button" class="chip${id === m ? " on" : ""}" data-act="simmodo" data-m="${id}">${x.t}</button>`).join("")}</div>
<div class="grid2"><div class="card"><h3>${M.t}</h3><p class="mut">${M.d}</p>
${m === "vera" ? `<label class="opt">Quale prova <select id="s-pr">${PROVE.map(p => `<option value="${p.id}">${data(p.id)}</option>`).join("")}</select></label>` : ""}
<label class="opt">Durata <select id="s-min">${[20, 30, 45, 60, 90, 120, 150, 180].map(d => `<option value="${d}"${d === M.dur ? " selected" : ""}>${d} minuti</option>`).join("")}<option value="0">Senza limite</option></select></label>
<button class="btn primary" type="button" data-act="simvia">Inizia la simulazione</button></div>
<div class="card how"><h3>Come funziona</h3><ol><li>Prima tutte le domande, poi gli esercizi: è quello che chiede il foglio.</li><li>Le risposte non vengono corrette finché non termini.</li><li>Alla fine le domande si correggono da sole; gli esercizi li confronti tu con la soluzione, punto per punto.</li></ol><p class="mut">La durata non è scritta sulle tracce: ${M.dur} minuti è un'ipotesi, cambiala se sai quella vera.</p></div></div>
${st.length ? `<h2 style="margin-top:22px">Le ultime simulazioni</h2><div class="card"><div class="tw"><table class="t"><thead><tr><th>Quando</th><th>Prova</th><th>Domande</th><th>Esercizi</th><th>Tempo</th></tr></thead><tbody>${st.map(x => `<tr><td>${new Date(x.q).toLocaleDateString("it-IT")}</td><td>${esc(x.n)}</td><td>${x.g} righe su ${x.t}</td><td>${(x.es || []).length ? (x.es || []).map(id => EX[id] ? `${(S.chk[id] || []).filter(Boolean).length}/${EX[id].sol.length} punti` : "").join(", ") : "–"}</td><td>${x.m} min</td></tr>`).join("")}</tbody></table></div></div>` : ""}`, "sim", "Simulazione");
  }
  const scegli = xs => xs[Math.floor(Math.random() * xs.length)];
  function pescaDom(k) { const b = diSez(DOM, k), n = b.filter(q => !S.dom[q.id]); if (Math.random() < 0.4) { const g = GEN.domanda(k); if (g) return g; } return scegli(n.length ? n : b).id; }
  function pescaPesi(pesi, n) { const v = Object.entries(pesi), out = []; while (out.length < n && v.length) { let x = Math.random() * v.reduce((s, y) => s + y[1], 0), i = 0; while (x > v[i][1]) { x -= v[i][1]; i++; } out.push(v.splice(i, 1)[0][0]); } return out; }
  function viaSim() {
    const m = load("simModo", "caso"), dur = +$("#s-min").value * 60000; let dom, es = [], nome = MODI[m].t;
    if (m === "vera") { const p = PROVE.find(x => x.id === $("#s-pr").value); dom = p.dom.slice(); es = p.es.slice(); nome = "Prova del " + data(p.id); }
    else {
      const ks = ["lg", "ar", "or", "op", ...pescaPesi({ fn: 4, eq: 4, in: 3, ct: 4 }, 2)]; dom = GEN.mescola(Math.random, ks).map(pescaDom);
      if (m === "caso") es = pescaPesi({ or: 4, op: 4, eq: 4, fn: 2, ct: 2 }, 2).map(k => { const b = diSez(ESE, k), n = b.filter(e => !S.done[e.id]); return scegli(n.length ? n : b).id; });
    }
    es.forEach(id => { delete PADS["sim-" + id]; ["lv", "hb"].forEach(p => { try { localStorage.removeItem(KEY + p + ":sim-" + id); } catch (e) { /* niente */ } }); });
    SIM = { m, nome, dom, st: dom.map(q => stato(qSim(q))), es, tab: 0, t0: Date.now(), dur, t1: null }; salvaSim(); location.hash = "#sim-run";
  }
  const fmt = ms => { const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), p = x => String(x).padStart(2, "0"); return (h ? h + ":" : "") + p(Math.floor(s / 60) % 60) + ":" + p(s % 60); };
  function pagSimRun() {
    if (!SIM || SIM.t1) return pagSim();
    const tabs = ["Domande", ...SIM.es.map((_, i) => `Esercizio ${i + 1}`)];
    render(`<div class="card simbar"><div><div class="mut" style="font-size:.85rem">${SIM.dur ? "Tempo rimasto" : "Tempo trascorso"}</div><div class="clock" id="clock">--:--</div></div><button class="btn primary" type="button" data-act="simfine">Termina e correggi</button></div>
<div id="timeup" class="banner" hidden>Tempo scaduto. Finisci la frase che stai scrivendo e passa alla correzione.</div>
<div class="modi">${tabs.map((t, i) => `<button type="button" class="chip${i === SIM.tab ? " on" : ""}" data-act="simtab" data-n="${i}">${t}</button>`).join("")}</div>
<div class="simp" data-n="0"${SIM.tab ? " hidden" : ""}><section class="card"><h2>Domande</h2><p class="mut">Rispondi a tutte. La correzione arriva alla fine.</p>${SIM.dom.map((q, i) => `<div class="qbox"><div class="qnum">Domanda ${i + 1}</div><div data-sq="${i}"></div></div>`).join("")}</section></div>
${SIM.es.map((id, i) => `<div class="simp" data-n="${i + 1}"${SIM.tab === i + 1 ? "" : " hidden"}><div class="ex-grid"><section class="card trace"><h3>Esercizio ${i + 1}</h3>${traccia(EX[id])}</section><section class="card work"><h3>Schema sintetico delle risposte</h3><div class="lv" data-lv="sim-${id}"></div></section></div></div>`).join("")}`, "sim", "Simulazione in corso");
    SIM.dom.forEach((q, i) => montaDom($(`[data-sq="${i}"]`), qSim(q), SIM.st[i], () => salvaSim()));
    SIM.es.forEach(id => montaLavoro($(`[data-lv="sim-${id}"]`), "sim-" + id, EX[id]));
    const tick = () => { const el = $("#clock"); if (!el || !SIM) return; if (SIM.dur) { const l = SIM.t0 + SIM.dur - Date.now(); el.textContent = fmt(l); el.classList.toggle("low", l < 5 * 60000); if (l <= 0) $("#timeup").hidden = false; } else el.textContent = fmt(Date.now() - SIM.t0); };
    tick(); TICK.push(setInterval(tick, 1000));
  }
  function fineSim() {
    SIM.t1 = Date.now(); let g = 0, t = 0;
    SIM.dom.forEach((d, i) => { const q = qSim(d), st = SIM.st[i]; st.v = true; const z = correggi(q, st); g += z.g; t += z.t; if (typeof d === "string") S.dom[d] = esitoDom(z); });
    save("dom", S.dom); S.storia.push({ q: SIM.t1, n: SIM.nome, g, t, es: SIM.es, m: Math.max(1, Math.round((SIM.t1 - SIM.t0) / 60000)) }); if (S.storia.length > 30) S.storia.shift(); save("storia", S.storia); salvaSim(); location.hash = "#sim-fine";
  }
  function pagSimFine() {
    if (!SIM || !SIM.t1) return pagSim();
    const conta = () => SIM.dom.reduce((s, d, i) => { const z = correggi(qSim(d), SIM.st[i]); return [s[0] + z.g, s[1] + z.t, s[2] + (z.g === z.t ? 1 : 0)]; }, [0, 0, 0]), z = conta();
    render(`<div class="sec-head"><h1>Correzione</h1><span class="badge">${esc(SIM.nome)}, tempo usato ${fmt(SIM.t1 - SIM.t0)}</span></div>
<section class="card"><h2>Domande: <span id="simr">${z[0]} righe giuste su ${z[1]}</span></h2><p class="mut">Domande tutte giuste: <span id="simd">${z[2]}</span> su ${SIM.dom.length}. Quanto vale ogni riga non è scritto sulle tracce.</p>${SIM.dom.map((q, i) => `<div class="qbox"><div class="qnum">Domanda ${i + 1} · <a href="#${qSim(q).sez}">${SEZ[qSim(q).sez].nome}</a></div><div data-sq="${i}"></div></div>`).join("")}</section>
${SIM.es.map((id, i) => `<section class="card sol" style="margin-top:14px"><div class="crumb">Esercizio ${i + 1}: ${SEZ[EX[id].sez].lungo}</div><details style="margin-bottom:12px"><summary style="cursor:pointer;font-weight:600">Rileggi la traccia: ${esc(EX[id].tit)}</summary>${traccia(EX[id])}</details>${soluzione(EX[id], "sim-" + id)}<div class="row" style="margin-top:10px"><button class="btn" type="button" data-act="done" data-id="${id}">${S.done[id] ? "Segnato come fatto" : "Segna come fatto"}</button><a class="btn ghost" href="#ex-${id}">Apri l'esercizio</a></div></section>`).join("")}
<div class="row" style="margin-top:16px"><a class="btn primary" href="#sim">Nuova simulazione</a><a class="btn" href="#home">Torna alla home</a></div>`, "sim", "Correzione");
    SIM.dom.forEach((d, i) => montaDom($(`[data-sq="${i}"]`), qSim(d), SIM.st[i], () => { const y = conta(); $("#simr").textContent = `${y[0]} righe giuste su ${y[1]}`; $("#simd").textContent = y[2]; if (typeof d === "string") { S.dom[d] = esitoDom(correggi(DQ[d], SIM.st[i])); save("dom", S.dom); } const u = S.storia[S.storia.length - 1]; if (u && u.q === SIM.t1) { u.g = y[0]; save("storia", S.storia); } salvaSim(); }));
  }

  // ---------- cronometro ----------
  const TIM = {};
  function montaTimer(el, key) {
    if (!el) return; const t = TIM[key] || (TIM[key] = { acc: 0, t0: null });
    el.innerHTML = `${I.clock}<span class="tval">00:00</span><button class="btn sm" type="button" data-tt="go">Avvia</button><button class="btn sm ghost" type="button" data-tt="zero">Azzera</button>`;
    const upd = () => { const ms = t.acc + (t.t0 ? Date.now() - t.t0 : 0); $(".tval", el).textContent = fmt(ms); $("[data-tt=go]", el).textContent = t.t0 ? "Pausa" : ms > 999 ? "Riprendi" : "Avvia"; };
    el.addEventListener("click", ev => { const b = ev.target.closest("[data-tt]"); if (!b) return; if (b.dataset.tt === "go") { if (t.t0) { t.acc += Date.now() - t.t0; t.t0 = null; } else t.t0 = Date.now(); } else { t.acc = 0; if (t.t0) t.t0 = Date.now(); } upd(); });
    upd(); TICK.push(setInterval(upd, 1000));
  }

  // ---------- blocco per scrivere a mano ----------
  const PADS = {};
  function montaPad(el, key) {
    const P = PADS[key] || (PADS[key] = { strokes: [], tall: false }), cols = ["#14232B", "#1A6FD0", "#C0392B"];
    el.innerHTML = `<div class="pad-tools"><button type="button" data-p2="pen" class="on">${I.pen}Penna</button><button type="button" data-p2="eraser">${I.eraser}Gomma</button><span class="sep"></span>${cols.map((c, i) => `<button type="button" class="col${i ? "" : " on"}" data-c="${c}" style="--c:${c}" aria-label="Colore ${i + 1}"><i></i></button>`).join("")}<span class="sep"></span><button type="button" data-p2="undo">${I.undo}Annulla</button><button type="button" data-p2="clear">${I.trash}Pulisci</button><button type="button" data-p2="tall"${P.tall ? ' class="on"' : ""}>${I.expand}Più spazio</button></div><div class="pad-wrap"><canvas aria-label="Area per scrivere a mano"></canvas></div>`;
    const wrap = $(".pad-wrap", el), cv = $("canvas", el), ctx = cv.getContext("2d"); let tool = "pen", color = cols[0], cur = null;
    const alt = () => (P.tall ? 820 : 440), stile = s => { ctx.globalCompositeOperation = s.e ? "destination-out" : "source-over"; ctx.strokeStyle = s.c; ctx.lineWidth = s.w; ctx.lineCap = "round"; ctx.lineJoin = "round"; };
    const tratto = s => { ctx.save(); stile(s); ctx.beginPath(); s.p.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); if (s.p.length === 1) ctx.lineTo(s.p[0][0] + 0.1, s.p[0][1] + 0.1); ctx.stroke(); ctx.restore(); };
    const tutto = () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.restore(); P.strokes.forEach(tratto); };
    const misura = () => { const w = wrap.clientWidth; if (!w) return; const d = Math.min(window.devicePixelRatio || 1, 3); cv.width = Math.round(w * d); cv.height = Math.round(alt() * d); cv.style.width = w + "px"; cv.style.height = alt() + "px"; ctx.setTransform(d, 0, 0, d, 0, 0); tutto(); };
    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener("pointerdown", e => { if (e.button > 0) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* niente */ } cur = { c: color, w: tool === "eraser" ? 24 : 2.2, e: tool === "eraser", p: [pos(e)] }; P.strokes.push(cur); tratto(cur); });
    cv.addEventListener("pointermove", e => { if (!cur) return; const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : []; ctx.save(); stile(cur); ctx.beginPath(); const l = cur.p[cur.p.length - 1]; ctx.moveTo(l[0], l[1]); for (const x of ev.length ? ev : [e]) { const q = pos(x); cur.p.push(q); ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.restore(); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(t => cv.addEventListener(t, () => { cur = null; }));
    $(".pad-tools", el).addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return; const pg = () => $$("[data-p2=pen],[data-p2=eraser]", el).forEach(x => x.classList.toggle("on", x.dataset.p2 === tool));
      if (b.dataset.c) { color = b.dataset.c; tool = "pen"; $$(".col", el).forEach(x => x.classList.toggle("on", x === b)); pg(); return; }
      const p = b.dataset.p2; if (p === "pen" || p === "eraser") { tool = p; pg(); } else if (p === "undo") { P.strokes.pop(); tutto(); } else if (p === "clear") { P.strokes.length = 0; tutto(); } else if (p === "tall") { P.tall = !P.tall; b.classList.toggle("on", P.tall); misura(); }
    });
    misura(); RESIZE.push(misura);
  }

  // ---------- tema ----------
  function applicaTema() { const t = load("theme", null); if (t) document.documentElement.setAttribute("data-theme", t); }
  function cambiaTema() { const c = document.documentElement.getAttribute("data-theme") || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); const n = c === "dark" ? "light" : "dark"; save("theme", n); document.documentElement.setAttribute("data-theme", n); }

  // ---------- azioni ----------
  const AZ = {
    theme: () => { cambiaTema(); LP.tema(); },
    modo: b => { save("dm:" + b.dataset.k, b.dataset.m); Q = null; },
    simmodo: b => { save("simModo", b.dataset.m); if (location.hash === "#sim") pagSim(); },
    dmodo: b => { save("dm:" + Q.k, b.dataset.m); pagDomande(Q.k); },
    qver: () => { Q.ver(); const no = $("#qx .qr-p.ko"), e = no ? no.closest(".qr") : $("#qe"); if (e) e.scrollIntoView({ block: no ? "center" : "nearest", behavior: "smooth" }); },
    qvai: b => { Q.pos = +b.dataset.n; Q.fine = false; cartaDom(); },
    qavanti: () => { if (Q.modo === "gen") Q.q = null; else if (Q.pos + 1 < Q.lista.length) Q.pos++; else Q.fine = true; cartaDom(); const c = $("#qc"); if (c && c.getBoundingClientRect().top < 0) c.scrollIntoView({ block: "start" }); },
    qri: () => { delete Q.st[Q.lista[Q.pos].id]; cartaDom(); },
    qrifai: () => { const no = Q.lista.map((q, i) => [q, i]).filter(([q]) => fatta(q) !== "ok"); no.forEach(([q]) => delete Q.st[q.id]); Q.lista = no.map(x => x[0]); Q.pos = 0; Q.fine = false; cartaDom(); },
    hint: b => { const box = b.closest("[data-hints]"), ex = EX[box.dataset.hints], n = $$(".hint", box).length; if (n < ex.aiuti.length) b.insertAdjacentHTML("beforebegin", `<div class="hint"><b>Aiuto ${n + 1}.</b> ${tx(ex.aiuti[n])}</div>`); const m = n + 1; b.innerHTML = m >= ex.aiuti.length ? `${I.bulb} Aiuti finiti` : `${I.bulb} Mostra un aiuto (${m}/${ex.aiuti.length})`; if (m >= ex.aiuti.length) b.disabled = true; },
    sol: () => { apriSol(); $("#sol").scrollIntoView({ behavior: "smooth", block: "start" }); },
    done: b => { const id = b.dataset.id; if (S.done[id]) delete S.done[id]; else S.done[id] = 1; save("done", S.done); b.textContent = S.done[id] ? "Segnato come fatto" : "Segna come fatto"; },
    hliv: b => { save("hliv", +b.dataset.l); pagHasse(true); }, hnuovo: () => pagHasse(true), hmostra: mostraHasse, hver: verHasse,
    cliv: b => { save("cliv", +b.dataset.l); pagCongr(true); }, cnuova: () => pagCongr(true), cver: () => verCongr(false), cno: () => verCongr(true), cvis: () => { C.vis = !C.vis; C.visto = true; $("#cp").innerHTML = C.vis ? svolgi() : ""; },
    simvia: viaSim, simfine: fineSim, simbutta: () => { SIM = null; save("sim", null); pagSim(); },
    simtab: b => { SIM.tab = +b.dataset.n; salvaSim(); $$(".simp").forEach(p => { p.hidden = +p.dataset.n !== SIM.tab; }); $$("[data-act=simtab]").forEach(c => c.classList.toggle("on", c === b)); $$(".sch textarea").forEach(a => { if (a.offsetParent) { a.style.height = "auto"; a.style.height = Math.max(44, a.scrollHeight + 2) + "px"; } }); RESIZE.forEach(f => f()); },
    azzera: b => { if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = "Tocca di nuovo per cancellare tutto: progressi, risposte, appunti e salvaposto"; return; } try { Object.keys(localStorage).filter(k => k.startsWith(KEY) && k !== KEY + "theme").forEach(k => localStorage.removeItem(k)); } catch (e) { /* niente */ } ["done", "chk", "dom", "seen", "gen", "gym", "arc", "pdf"].forEach(k => { S[k] = {}; }); S.storia = []; SIM = null; Q = null; H = null; C = null; if (location.hash === "#home") pagHome(); else location.hash = "#home"; }
  };
  Object.assign(AZ, TP.azioni, LP.azioni);
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-act]"); if (b && AZ[b.dataset.act]) return AZ[b.dataset.act](b);
    const m = e.target.closest("[data-hm]"), s = e.target.closest("[data-hs]");
    if (m && !H.v) { const [k, i] = m.dataset.hm.split("|"), v = H.a[k], j = v.indexOf(+i); if (j >= 0) v.splice(j, 1); else v.push(+i); domHasse(); }
    else if (s && !H.v) { const [k, o] = s.dataset.hs.split("|"); H.a[k] = o === "sì"; domHasse(); }
  });
  document.addEventListener("change", e => {
    const c = e.target.closest("[data-chk]"); if (!c) return; const id = c.dataset.chk, ex = EX[id], st = S.chk[id] || (S.chk[id] = []); st[+c.dataset.j] = c.checked; save("chk", S.chk);
    const n = ex.sol.filter((_, j) => st[j]).length; $$(`[data-score="${id}"]`).forEach(x => { x.textContent = `${n}/${ex.sol.length}`; }); $$(`[data-rip="${id}"]`).forEach(x => { x.innerHTML = TP.daRipassare(id); });
    if (n === ex.sol.length && !S.done[id]) { S.done[id] = 1; save("done", S.done); $$(`[data-act=done][data-id="${id}"]`).forEach(x => { x.textContent = "Segnato come fatto"; }); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && (e.target.id === "cr" || e.target.id === "cm")) verCongr(false); });
  let rt = null; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => RESIZE.forEach(f => f()), 120); });

  // ---------- pagine ----------
  function route() {
    TICK.forEach(clearInterval); TICK = []; RESIZE = [];
    const h = decodeURIComponent((location.hash || "#home").slice(1)) || "home", m = /^(\w\w)(-dom|-es)?$/.exec(h);
    if (m && SEZ[m[1]]) return m[2] === "-dom" ? pagDomande(m[1]) : m[2] === "-es" && diSez(ESE, m[1]).length ? pagElenco(m[1]) : pagGuida(m[1]);
    if (h.startsWith("ex-")) return pagEsercizio(h.slice(3));
    const tp = LP.rotta(h) || TP.rotta(h); if (tp) return tp();
    return ({ "or-hasse": () => pagHasse(), "ar-congr": () => pagCongr(), prova: pagProva, errori: pagErrori, sim: pagSim, "sim-run": pagSimRun, "sim-fine": pagSimFine }[h] || pagHome)();
  }
  // tornando indietro si ritrova la pagina com'era: altezza, riquadri aperti, ricerca. Ogni passo della cronologia ha un numero (history.state.n)
  const LUOGHI = new Map(), chiave = d => { const k = ["voce", "en", "dim", "zona"].find(k => d.dataset[k]), z = d.parentNode.closest("[data-zona]"); return k && !d.closest(".rif-c") && `${z ? `[data-zona="${z.dataset.zona}"] ` : ""}[data-${k}="${d.dataset[k]}"]`; }; let PASSO = 0, conta = Date.now();
  function passo() { let n = history.state && history.state.n; const gia = !!n; if (!gia) { n = ++conta; try { history.replaceState({ n }, ""); } catch (e) { /* senza cronologia si riparte dall'alto */ } } PASSO = n; return gia; }
  const luogo = () => ({ y: window.scrollY, v: LP.lascia(), q: ($("#main .cerca input") || {}).value || "", ap: $$("#main details[open]").map(chiave).filter(Boolean),
    sol: !!$("#sol .sv"), aiuti: $$("[data-hints] .hint").length, rf: $$("#main .rif-c").map(c => [c.previousElementSibling.dataset.r, c.dataset.n, !!$(".dim[open]", c)]) });   // soluzione, aiuti, enunciati aperti dai pulsanti
  function ritrova(l) {
    if (l.sol && $("#sol")) apriSol(); for (let i = 0; i < l.aiuti; i++) { const b = $("[data-hints] [data-act=hint]"); if (b) AZ.hint(b); }
    const c = $("#main .cerca input"), fine = () => {
      l.ap.forEach(s => { const d = $$("#main " + s).find(d => !d.open); if (d) { d.open = true; TP.riempi(d); } });
      l.rf.forEach(([r, n, dim]) => { const b = $(`#main .rif[data-r="${r}"] .rf[data-n="${n}"]`); if (!b) return; AZ.rif(b); const d = dim && $(".dim", b.closest(".rif").nextElementSibling); if (d) { d.open = true; TP.riempi(d); } });
      window.scrollTo(0, l.y); };
    if (c && l.q) { c.value = l.q; c.dispatchEvent(new Event("input")); setTimeout(fine, 240); } else fine();
  }
  try { history.scrollRestoration = "manual"; } catch (e) { /* niente */ }
  window.addEventListener("hashchange", () => {
    LUOGHI.set(PASSO, luogo()); TORNA = (passo() && LUOGHI.get(PASSO)) || null;
    route(); const m = $("#main"); if (m) m.focus({ preventScroll: true }); if (TORNA && !TORNA.v) ritrova(TORNA); TORNA = null;
  });
  applicaTema(); RICARICA = passo(); route(); RICARICA = false;
})();

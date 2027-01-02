/* Pagine della teoria: tipi di esercizio, archivio prova per prova, enunciati della dispensa, ricerca.
   Riceve da app.js gli attrezzi comuni (K) e restituisce { rotta, azioni, schede, chips }. */
const PAGINE_TEORIA = K => {
  const { $, $$, tx, esc, render, secHead, I, data, pdf, COL, EX, DQ, rom, S, save, torna } = K;
  const TT = Object.fromEntries(TIPI.map(t => [t.id, t]));
  const giorno = p => p.replace("initinere-", ""), quando = p => (p.startsWith("init") ? "in itinere, " : "") + data(p), anno = p => "20" + giorno(p).slice(0, 2);

  // ---------- le voci: archivio spiegato, esercizi svolti nel sito, domande vere ----------
  const VOCI = [
    ...ARCH.map(v => ({ id: v.id, prova: v.prova, n: v.n, sez: v.sez, tipi: v.tipi, tit: v.tit, v })),
    ...ESE.filter(e => typeof e.src === "string").map(e => ({ id: "ex-" + e.id, prova: e.src.replace("~", ""), n: e.n, sez: e.sez, tipi: (TIPI_ESE[e.id] || "").split(" ").filter(Boolean), tit: e.tit, ex: e })),
    ...PROVE.flatMap(p => p.dom.map((id, i) => ({ id: "dom-" + id, prova: p.id, n: i + 1, sez: DQ[id].sez, tipi: (TIPI_DOM[id] || "").split(" ").filter(Boolean), tit: "Domanda di " + SEZ[DQ[id].sez].lungo.toLowerCase(), q: DQ[id] })))
  ];
  const V = Object.fromEntries(VOCI.map(v => [v.id, v]));
  VOCI.sort((a, b) => giorno(b.prova).localeCompare(giorno(a.prova)) || (a.q ? 0 : 1) - (b.q ? 0 : 1) || a.n - b.n);
  const diTipo = t => VOCI.filter(v => v.tipi.includes(t)), NUM = Object.fromEntries(TIPI.map(t => [t.id, diTipo(t.id).length]));
  const PROVEVOCI = new Set(VOCI.map(v => v.prova));

  // ---------- enunciati della dispensa ----------
  const SIGLA = { Definizione: "Def.", Teorema: "Teo.", Lemma: "Lemma", Corollario: "Cor.", Assioma: "Ass." };
  const nudo = t => t.replace(/\\operatorname\{(\w+)\}/g, "$1").replace(/\\Z(?![a-zA-Z]) ?/g, "ℤ").replace(/\\wedge/g, "∧").replace(/\\vee/g, "∨").replace(/\\rho/g, "ρ").replace(/[$\\{}_]/g, "");   // un titolo senza formule
  const enunciato = (n, aperto, nota) => { const d = DISP[n]; return `<details class="en"${aperto ? " open" : ""} data-en="${n}"><summary><b>${SIGLA[d.k] || d.k} ${n}</b><span class="en-t">${tx(d.t)}</span>${d.d ? '<span class="c-d">dim.</span>' : ""}<span class="pg">${nota || "p. " + d.p}</span></summary><div class="en-c"></div></details>`; };
  const corpoEn = n => {
    const d = DISP[n], dim = PDFI.dim[n];
    return tx(d.h) + (d.f === "m3n5" ? `<div class="due">${FIG.box(FIG.m3(), "Reticolo trirettangolo")}${FIG.box(FIG.n5(), "Reticolo pentagonale")}</div>` : "")
      + (d.d ? `<details class="dim" data-dim="${n}"><summary>Dimostrazione</summary><div class="dim-c"></div></details>` : d.s ? '<p class="mut">Nella dispensa non c\'è la dimostrazione: il programma non la chiede.</p>' : "")
      + `<p class="v-l">Nel PDF: <a href="#pdf-${n}">pagina ${d.p}</a>${dim ? `, <a href="#pdf-${n}d">dimostrazione${dim[0][0] === d.p ? "" : ` a pagina ${dim[0][0]}`}</a>` : ""} · ${inProve(n) ? `<a href="#e-${n}">serve in ${inProve(n)} ${inProve(n) === 1 ? "prova" : "prove"} su ${PROVE_TUTTE.length}</a>` : "nelle prove non serve mai direttamente"}</p>`;
  };
  // l'unica figura dentro una dimostrazione (Teorema 16.1): una catena in s e quella che le corrisponde in s'
  const catene = () => { const v = ["x", "z₁", "z₂", "z₃", "y"]; return tx(FIG.hasse([...v.map((t, i) => [0, i, t]), ...v.map((t, i) => [1, i, `f(${t})`])], (a, b) => a[0] === b[0] && a[1] <= b[1], x => x[2], "A sinistra la catena da $x$ a $y$ in $s$, a destra quella che le corrisponde in $s'$.")); };
  const corpoDim = n => DISP[n].d.map(([t, h]) => `<div class="dm">${t ? `<p><b>${tx(t)}</b></p>` : ""}${tx(h).replace("{{catene}}", catene)}<span class="qed" aria-label="Fine della dimostrazione">■</span></div>`).join("");

  // ---------- che cosa serve sapere: da ogni punto agli enunciati (SERVE), e da ogni enunciato alle prove ----------
  const serve = id => (SERVE[id] || "").split("|").map(x => x.split(" ").filter(Boolean));          // un elenco per ogni punto
  const capDi = n => n.replace("s", "").split(".")[0], peso = n => { const [, s, c, i] = /^(s?)(\d+)\.(\d+)$/.exec(n); return c * 1000 + (s ? 0 : 500) + +i; };
  const insieme = xs => [...new Set(xs.flat())].sort((a, b) => peso(a) - peso(b)), sezione = n => PDFI.sezioni[capDi(n)][n.split(".")[1] - 1];   // [titolo, pagina, altezza]
  const PROVEDI = {}, CAPDI = {}; VOCI.forEach(v => insieme(serve(v.id)).forEach(n => { (PROVEDI[n] = PROVEDI[n] || new Set()).add(v.prova); (CAPDI[capDi(n)] = CAPDI[capDi(n)] || new Set()).add(v.prova); }));
  const inProve = n => (PROVEDI[n] ? PROVEDI[n].size : 0);
  const rf = n => n[0] === "s" ? `<a class="rf" href="#pdf-${n}" title="Sezione della dispensa, pagina ${sezione(n)[1]}">${sezione(n)[0]}</a>` : `<button type="button" class="rf" data-act="rif" data-n="${n}" aria-expanded="false" title="${esc(nudo(DISP[n].t))}">${SIGLA[DISP[n].k]} ${n}</button>`;
  const rif = (ns, r) => (ns && ns.length ? `<div class="rif" data-r="${r}"><span>Serve:</span>${ns.map(rf).join("")}</div>` : "");
  const perCap = ns => { const g = new Map(); ns.forEach(n => { const c = capDi(n); if (!g.has(c)) g.set(c, []); g.get(c).push(n); }); return [...g]; };
  const studio = (ns, r) => perCap(ns).map(([c, xs]) => `<div class="rif stu" data-r="${r}.c${c}"><a href="#pdf-c${c}">Cap. ${c}, ${DISP_CAP[c]}</a>${xs.map(rf).join("")}</div>`).join("");   // riepilogo di un esercizio
  const righe = (ns, nota) => `<div class="ens">${ns.map(n => n[0] === "s" ? `<a class="en en-s" href="#pdf-${n}"><b>Cap. ${capDi(n)}</b><span class="en-t">${sezione(n)[0]}</span><span class="pg">p. ${sezione(n)[1]}</span></a>` : enunciato(n, false, nota && nota(n))).join("")}</div>`;
  function scheda(id) {                                               // nell'esercizio, prima di farlo: i capitoli si vedono, gli enunciati si aprono
    const g = perCap(insieme(serve("ex-" + id))), n = g.reduce((s, x) => s + x[1].length, 0);
    return `<details class="studio" data-zona="stu"><summary><b>Che cosa studiare per farlo</b><span>cap. ${g.map(x => x[0]).join(", ")}: ${n} ${n === 1 ? "enunciato" : "enunciati"}</span></summary>${g.map(([c, xs]) => `<div class="group-title"><a href="#pdf-c${c}">Cap. ${c}, ${DISP_CAP[c]}</a></div>${righe(xs)}`).join("")}</details>`;
  }
  function daRipassare(id) {                                          // dopo la soluzione: gli enunciati dei punti non spuntati
    const ps = serve("ex-" + id), st = S.chk[id] || [], no = ps.filter((_, i) => !st[i]);
    if (!no.length) return `<p><b>Tutti i punti a posto.</b> Qui non hai niente da ripassare.</p>`;
    return no.length === ps.length ? `<p class="mut">Spunta i punti giusti: qui resta solo quello che ti conviene ripassare.</p>${studio(insieme(ps), "rip-" + id)}` : `<p class="mut">${no.length === 1 ? "Dal punto che non hai spuntato" : `Dai ${no.length} punti che non hai spuntato`}:</p>${righe(insieme(no))}`;
  }
  function errori() {                                                 // righe sbagliate nelle domande, punti non spuntati negli esercizi
    const m = new Map(), segna = (ns, tit, h) => insieme(ns).forEach(n => { const x = m.get(n) || { n, q: 0, dove: new Map() }; x.q++; x.dove.set(h, tit); m.set(n, x); });
    DOM.forEach(q => { const r = S.dom[q.id], ps = serve("dom-" + q.id); if (r && r.g < r.t) (r.k ? ps.filter((_, i) => r.k.includes(i)) : [insieme(ps)]).forEach(ns => segna(ns, "Domande: " + SEZ[q.sez].lungo, "#errori")); });
    ESE.forEach(e => { const st = S.chk[e.id]; if (st && st.some(Boolean)) serve("ex-" + e.id).forEach((ns, i) => { if (!st[i]) segna(ns, e.tit, "#ex-" + e.id); }); });
    return [...m.values()].sort((a, b) => b.q - a.q || inProve(b.n) - inProve(a.n));
  }

  // ---------- una voce ----------
  const chips = (ids, qui) => ids.filter(t => TT[t] && t !== qui).map(t => `<a class="tchip" href="#t-${t}" style="--c:${COL(TT[t].sez)[0]};--cs:${COL(TT[t].sez)[1]}">${TT[t].tit}</a>`).join("");
  const disegni = p => DISEGNI(p).map(d => { const su = {}; d.cop.forEach(([a, b]) => (su[a] = su[a] || []).push(b)); const sotto = (a, b) => a === b || (su[a] || []).some(c => sotto(c, b)); return tx(FIG.hasse(d.nodi, sotto, null, d.cap)); }).join("");
  const punti = (ps, sv, r) => `<dl class="pt">${ps.map((p, i) => { const [e, h] = p, f = disegni(p), b = rif(sv[i], r + "." + i); return `<div${e.length > 5 ? ' class="lungo"' : e ? "" : ' class="solo"'}>${e ? `<dt>${e}</dt>` : ""}<dd>${tx(h)}${f ? "" : b}</dd>${f ? `<dd class="dis">${f}</dd><dd class="dr">${b}</dd>` : ""}</div>`; }).join("")}</dl>`;
  function rispDom(q) {
    const sv = serve("dom-" + q.id); if (q.tipo === "aperta") return tx(q.nota) + rif(sv[0], "dom-" + q.id);
    const dire = x => Array.isArray(x[1]) ? x[1].map((s, i) => s ? q.tipo.col[i] : "").filter(Boolean).join(", ") || "nessuna" : q.tipo === "segna" ? (x[1] ? "vera, da marcare" : "da non marcare") : ({ V: "vero", F: "falso" }[x[1]] && q.tipo === "vf" ? { V: "vero", F: "falso" }[x[1]] : x[1]);
    return `<ul class="rd">${q.righe.map(x => `<li>${tx(x[0])}: <b>${esc(dire(x))}</b>. ${tx(x[2])}</li>`).join("")}</ul>${q.nota ? `<p>${tx(q.nota)}</p>` : ""}${rif(insieme(sv), "dom-" + q.id)}`;
  }
  function corpo(v, qui) {
    let h;
    if (v.v) h = `<p class="v-b">${tx(v.v.breve)}</p>${punti(v.v.punti, serve(v.id), v.id)}`;
    else if (v.q) h = `<div class="v-b">${tx(v.q.testo)}</div>${rispDom(v.q)}`;
    else h = `<div class="v-b">${tx(v.ex.testo)}</div>${punti(v.ex.sol.map((s, i) => [rom(v.ex, i), `<p><b>${s.r}</b></p>${s.h}`]), serve(v.id), v.id)}<p><a class="btn sm" href="#ex-${v.ex.id}">Prova a farlo, con gli aiuti ${I.right}</a></p>`;
    const vedi = v.v && v.v.vedi ? ` · <a href="#ex-${v.v.vedi}">svolto nel sito</a>` : "", altri = chips(v.tipi, qui);
    const cs = [...new Set(insieme(serve(v.id)).map(capDi))];
    return h + (altri ? `<div class="tchips">${altri}</div>` : "") + `<p class="v-l">Da studiare: cap. ${cs.map(c => `<a href="#pdf-c${c}" title="${DISP_CAP[c]}">${c}</a>`).join(", ")} della dispensa.</p>` + `<p class="v-l">${pdf(v.prova, "Testo originale (PDF)")} · <a href="#pr-${v.prova}">tutta la prova</a>${vedi} <label class="v-f"><input type="checkbox" data-arc="${v.id}"${S.arc[v.id] ? " checked" : ""}> capito</label></p>`;
  }
  const num = v => (v.q ? "dom. " : "es. ") + v.n;
  const voce = (v, qui, aperta) => `<details class="voce"${aperta ? " open" : ""} data-voce="${v.id}" data-qui="${qui || ""}" style="--c:${COL(v.sez)[0]}"><summary><span class="v-d">${qui === "prova" ? num(v) : `${quando(v.prova)}, ${num(v)}`}</span><span class="v-t">${esc(v.tit)}</span>${S.arc[v.id] ? `<span class="v-ok">${I.check}</span>` : ""}</summary><div class="v-c"></div></details>`;
  function riempi(d) {
    if (d.dataset.ok) return; d.dataset.ok = 1;
    if (d.dataset.voce) { $(".v-c", d).innerHTML = corpo(V[d.dataset.voce], d.dataset.qui); const u = d.closest("[data-usa]"); if (u) $$(`.rf[data-n="${u.dataset.usa}"]`, d).forEach(b => b.classList.add("qui")); } else if (d.dataset.en) $(".en-c", d).innerHTML = corpoEn(d.dataset.en); else if (d.dataset.dim) $(".dim-c", d).innerHTML = corpoDim(d.dataset.dim);
  }
  const aperte = () => $$("details[open][data-voce],details[open][data-en]").forEach(riempi);
  document.addEventListener("toggle", e => { const s = e.target.dataset; if (e.target.open && s && (s.voce || s.en || s.dim)) riempi(e.target); }, true);
  document.addEventListener("change", e => { const c = e.target.closest("[data-arc]"); if (!c) return; if (c.checked) S.arc[c.dataset.arc] = 1; else delete S.arc[c.dataset.arc]; save("arc", S.arc); const s = c.closest("details").querySelector("summary"), g = $(".v-ok", s); if (g) g.remove(); if (c.checked) s.insertAdjacentHTML("beforeend", `<span class="v-ok">${I.check}</span>`); });

  // ---------- pagine ----------
  const briciole = xs => `<div class="crumb">${xs.map(([h, t], i) => (i ? "<span>›</span>" : "") + (h ? `<a href="#${h}">${t}</a>` : `<span>${t}</span>`)).join("")}</div>`;
  const capiti = t => diTipo(t).filter(v => S.arc[v.id]).length;
  const cartaTipo = t => { const [c, cs] = COL(t.sez), f = capiti(t.id); return `<a class="card tipo" href="#t-${t.id}" style="--c:${c};--cs:${cs}"><h3>${t.tit}</h3><div class="meta">${NUM[t.id]} ${NUM[t.id] === 1 ? "esercizio" : "esercizi"}${f ? `, ${f} ${f === 1 ? "capito" : "capiti"}` : ""}</div></a>`; };
  const cerca = (id, ph) => `<div class="cerca"><input type="search" id="${id}" placeholder="${ph}" aria-label="${ph}" autocomplete="off"></div><div id="${id}-r"></div>`;
  function pagTeoria() {
    render(`<h1>Teoria: come si fa ogni esercizio</h1><p class="lead">${VOCI.length} esercizi e domande delle prove vere, raggruppati in ${TIPI.length} tipi. Per ogni tipo: la teoria della dispensa, il metodo passo per passo, un esempio, e poi tutti gli esercizi dell'archivio spiegati uno per uno.</p>
${cerca("ct", "Cerca: minimali, congruenza, 15 gennaio 2025…")}
<div class="grid4" style="margin:6px 0 22px"><a class="card ex-item" href="#studio"><div><h3>Che cosa studiare</h3><span class="mut">Gli enunciati dei tuoi errori e quelli che servono di più.</span></div><span class="chev">${I.chev}</span></a><a class="card ex-item" href="#pdf"><div><h3>La dispensa in PDF</h3><span class="mut">Con l'indice per saltare dove serve e i tuoi salvaposto.</span></div><span class="chev">${I.chev}</span></a><a class="card ex-item" href="#archivio"><div><h3>Archivio, prova per prova</h3><span class="mut">Scegli una data e trovi ogni esercizio spiegato.</span></div><span class="chev">${I.chev}</span></a><a class="card ex-item" href="#dispensa"><div><h3>Definizioni e teoremi</h3><span class="mut">I ${Object.keys(DISP).length} enunciati della dispensa, con le dimostrazioni.</span></div><span class="chev">${I.chev}</span></a></div>
${ORDINE.map(k => `<h2 class="th"><span class="sec-dot" style="background:${COL(k)[0]}"></span>${SEZ[k].lungo}</h2><div class="grid3 tipi">${TIPI.filter(t => t.sez === k).map(cartaTipo).join("")}</div>`).join("")}`, "teoria", "Teoria");
    montaCerca("ct");
  }
  function pagSezione(k) {
    render(secHead(k, k + "-teo") + `<p class="mut">I tipi di esercizio di questo argomento, con la teoria che serve e tutti quelli usciti nelle prove.</p><div class="ex-list">${TIPI.filter(t => t.sez === k).map(t => `<a class="card ex-item" href="#t-${t.id}"><div><h3>${t.tit}</h3><div class="mut">${tx(t.chiede)}</div><div class="row" style="margin-top:8px"><span class="badge">${NUM[t.id]} nell'archivio</span>${capiti(t.id) ? `<span class="badge done">${I.check} ${capiti(t.id)} ${capiti(t.id) === 1 ? "capito" : "capiti"}</span>` : ""}</div></div><span class="chev">${I.chev}</span></a>`).join("")}</div>`, k, "Teoria: " + SEZ[k].lungo);
  }
  function pagTipo(id) {
    const t = TT[id]; if (!t) return pagTeoria();
    const xs = diTipo(id), anni = [...new Set(xs.map(v => anno(v.prova)))], i = TIPI.indexOf(t), pr = TIPI[i - 1], su = TIPI[i + 1], [rif, es] = t.es, w = V[rif];
    render(briciole([["teoria", "Teoria"], [t.sez + "-teo", SEZ[t.sez].lungo], ["", t.tit]]) + `<h1>${t.tit}</h1>
<section class="g"><h3>Come lo riconosci</h3><p>${tx(t.chiede)}</p></section>
<section class="g"><h3>La teoria che serve</h3>${tx(t.idea)}<div class="group-title">Dalla dispensa</div>${righe(t.disp)}</section>
<section class="g"><h3>Come si fa</h3><ol class="steps">${t.passi.map(p => `<li>${tx(p)}</li>`).join("")}</ol></section>
<section class="g"><h3>Un esempio</h3><p>${tx(es)}</p>${t.fig ? tx(t.fig()) : ""}${w ? `<p class="v-l">${w.q ? "Domanda" : "Esercizio"} ${w.n} del ${quando(w.prova)}: ${w.ex ? `<a href="#ex-${w.ex.id}">svolto per intero</a>` : `<a href="#pr-${w.prova}">tutta la prova</a>`}</p>` : ""}</section>
<section class="g"><h3>Errori tipici</h3><ul class="errs">${t.err.map(x => `<li>${tx(x)}</li>`).join("")}</ul></section>
<h2 style="margin-top:26px">Nell'archivio: ${xs.length}</h2><div class="row" style="margin-bottom:10px"><button type="button" class="btn sm" data-act="vtutte">Apri tutti</button><span class="mut">Prova a farlo da te, poi apri la spiegazione.</span></div>
${anni.map(a => `<div class="group-title">${a}</div><div class="voci">${xs.filter(v => anno(v.prova) === a).map(v => voce(v, id)).join("")}</div>`).join("")}
<div class="pager">${pr ? `<a class="btn" href="#t-${pr.id}">${I.left} ${pr.tit}</a>` : "<span></span>"}${su ? `<a class="btn" href="#t-${su.id}">${su.tit} ${I.right}</a>` : ""}</div>`, t.sez, t.tit);
  }
  function pagArchivio() {
    const anni = [...new Set(PROVE_TUTTE.map(anno))].reverse();
    render(briciole([["teoria", "Teoria"], ["", "Archivio"]]) + `<h1>Archivio, prova per prova</h1><p class="lead">Le ${PROVE_TUTTE.length} prove pubblicate dal dipartimento. Per ogni prova trovi il PDF e la spiegazione di ogni esercizio in programma.</p>
${anni.map(a => `<h2 class="th">${a}</h2><div class="date">${PROVE_TUTTE.filter(p => anno(p) === a).reverse().map(p => { const xs = VOCI.filter(v => v.prova === p), f = xs.filter(v => S.arc[v.id]).length; return `<a class="chip" href="#pr-${p}"${xs.length ? "" : ' data-vuota="1"'}>${quando(p).replace(" " + a, "")}${f ? ` <span class="v-ok">${f}/${xs.length}</span>` : ""}</a>`; }).join("")}</div>`).join("")}`, "teoria", "Archivio");
  }
  const FUORIDI = p => (typeof FUORI === "undefined" ? [] : FUORI[p] || []);
  function pagProva(p) {
    if (!PROVE_TUTTE.includes(p)) return pagArchivio();
    const xs = VOCI.filter(v => v.prova === p), f = FUORIDI(p), i = PROVE_TUTTE.indexOf(p), pr = PROVE_TUTTE[i - 1], su = PROVE_TUTTE[i + 1], riga = ([n, c]) => `<p class="mut fuori">${typeof n === "number" ? "Es. " + n : n}: ${c}, non è nel programma da 6 CFU.</p>`;
    render(briciole([["teoria", "Teoria"], ["archivio", "Archivio"], ["", quando(p)]]) + `<h1>Prova ${p.startsWith("init") ? "in itinere " : ""}del ${data(p)}</h1><p>${pdf(p, "Testo originale (PDF)")}: tienilo aperto accanto.</p>
<div class="voci">${xs.map(v => voce(v, "prova", true)).join("")}</div>${xs.length ? "" : `<p class="card">In questa prova non ci sono esercizi del programma da 6 CFU.</p>`}${f.map(riga).join("")}
<div class="pager">${pr ? `<a class="btn" href="#pr-${pr}">${I.left} ${quando(pr)}</a>` : "<span></span>"}${su ? `<a class="btn" href="#pr-${su}">${quando(su)} ${I.right}</a>` : ""}</div>`, "teoria", "Prova del " + data(p));
    aperte();
  }
  function pagDispensa(n) {
    const caps = Object.keys(DISP_CAP);
    render(briciole([["teoria", "Teoria"], ["", "Definizioni e teoremi"]]) + `<h1>Definizioni e teoremi</h1><p class="lead">Gli enunciati di «Algebra per Informatica», la dispensa degli appunti, con lo stesso numero. Nei teoremi c'è anche la dimostrazione, e da ognuno si va al punto esatto del PDF.</p><p><a class="btn sm" href="#pdf">Apri la dispensa ${I.right}</a></p>
${cerca("cd", "Cerca un enunciato: nucleo, minimale, Bézout…")}
${caps.map(c => `<h2 class="th">${c}. ${tx(DISP_CAP[c])}</h2><div class="ens">${Object.keys(DISP).filter(x => String(DISP[x].c) === c).map(x => enunciato(x, x === n)).join("")}</div>`).join("")}`, "teoria", "Definizioni e teoremi");
    montaCerca("cd"); aperte(); const e = n && $(`[data-en="${n}"]`); if (e && !torna()) setTimeout(() => e.scrollIntoView({ block: "center" }), 60);
  }

  // gli esercizi in cui serve un enunciato
  function pagUsi(n) {
    const d = DISP[n]; if (!d) return pagDispensa();
    const xs = VOCI.filter(v => serve(v.id).flat().includes(n)), anni = [...new Set(xs.map(v => anno(v.prova)))], nome = `${SIGLA[d.k]} ${n}`;
    render(briciole([["teoria", "Teoria"], ["studio", "Che cosa studiare"], ["", nome]]) + `<h1>Dove serve: ${nome}</h1><p class="lead">${xs.length ? `${xs.length} ${xs.length === 1 ? "esercizio" : "esercizi"} in ${inProve(n)} ${inProve(n) === 1 ? "prova" : "prove"} su ${PROVE_TUTTE.length}. In ogni punto trovi gli enunciati che servono: il tuo è evidenziato.` : "Nelle prove questo enunciato non serve mai direttamente."}</p><div class="ens" style="margin-bottom:16px">${enunciato(n)}</div>
${anni.map(a => `<div class="group-title">${a}</div><div class="voci" data-usa="${n}">${xs.filter(v => anno(v.prova) === a).map(v => voce(v, "")).join("")}</div>`).join("")}`, "teoria", "Dove serve: " + nome);
  }
  function pagStudio() {
    const er = errori(), tot = PROVE_TUTTE.length, nuove = PROVE.map(p => p.id), cl = Object.keys(DISP).filter(inProve).sort((a, b) => inProve(b) - inProve(a) || peso(a) - peso(b)), caps = Object.keys(CAPDI).sort((a, b) => CAPDI[b].size - CAPDI[a].size);
    const barra = k => `<div class="progress"><i style="width:${Math.round(k / tot * 100)}%"></i></div>`, quante = n => `${inProve(n)} ${inProve(n) === 1 ? "prova" : "prove"}`;
    render(briciole([["teoria", "Teoria"], ["", "Che cosa studiare"]]) + `<h1>Che cosa studiare</h1><p class="lead">Ogni punto di ogni esercizio è collegato alle definizioni e ai teoremi che servono per farlo. Da qui si vede su quali tornare.</p>
<h2 class="th">Da ripassare, in base ai tuoi errori</h2>${er.length ? `<p class="mut">Vengono dalle righe sbagliate nelle domande e dai punti che non hai spuntato negli esercizi. Quando li rifai giusti spariscono da qui.</p><div class="ens" data-zona="err">${er.slice(0, 15).map(x => `<div class="er">${x.n[0] === "s" ? righe([x.n]) : enunciato(x.n, false, `${x.q} ${x.q === 1 ? "errore" : "errori"}`)}<p class="v-l">${[...x.dove].slice(0, 4).map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join(" · ")}</p></div>`).join("")}</div>${er.length > 15 ? `<p class="mut">E altri ${er.length - 15}, con meno errori.</p>` : ""}` : `<p class="card">Ancora niente. Fai qualche domanda o un esercizio, e spunta i punti giusti nella soluzione: qui compaiono gli enunciati di quelli sbagliati.</p>`}
<h2 class="th">I capitoli che servono di più</h2><p class="mut">In quante delle ${tot} prove dal 2012 serve almeno un enunciato del capitolo. Contano solo gli esercizi in programma.</p><div class="card">${caps.map(c => `<a class="cap-r" href="#pdf-c${c}"><b>${c}</b><span>${DISP_CAP[c]}</span>${barra(CAPDI[c].size)}<i>${CAPDI[c].size}</i></a>`).join("")}</div>
<h2 class="th">Gli enunciati che servono di più</h2><p class="mut">I primi 25 in tutte le prove. Con <span class="stella">●</span> quelli serviti anche in almeno 3 delle ultime ${nuove.length}, nel formato nuovo. Apri un enunciato per leggerlo, con la dimostrazione e gli esercizi in cui serve.</p><div data-zona="top">${righe(cl.slice(0, 25), n => (nuove.filter(p => PROVEDI[n].has(p)).length >= 3 ? '<span class="stella">●</span> ' : "") + quante(n))}</div>
<p style="margin-top:12px"><a class="btn sm" href="#dispensa">Tutti gli enunciati, capitolo per capitolo ${I.right}</a></p>`, "teoria", "Che cosa studiare");
  }

  // ---------- ricerca ----------
  const piano = s => String(s).replace(/<[^>]*>/g, " ").replace(/\\(?:ba|im|ant|operatorname|mathcal|text|mathrm)\s*/g, "").replace(/\\[a-zA-Z]+/g, " ").replace(/[$\\{}]/g, "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  let IDX = null, IDD = null;
  const indiceDisp = () => IDD || (IDD = Object.keys(DISP).map(n => [n, piano([n, DISP[n].k, DISP[n].t, DISP[n].h].join(" ")), piano(DISP[n].t)]));
  function cercaDisp(q) { const ps = piano(q).trim().split(/\s+/), ok = s => ps.every(p => s.includes(p)); return indiceDisp().filter(x => ok(x[1])).sort((a, b) => (b[0] === q) - (a[0] === q) || ok(b[2]) - ok(a[2])).map(x => x[0]); }   // prima quelli che hanno le parole nel titolo
  function indice() {
    if (IDX) return IDX;
    IDX = { tipi: TIPI.map(t => [t, piano([t.tit, t.chiede, SEZ[t.sez].lungo, t.idea].join(" "))]), voci: VOCI.map(v => [v, piano([v.tit, quando(v.prova), SEZ[v.sez].lungo, v.tipi.map(t => TT[t] ? TT[t].tit : "").join(" "), v.v ? v.v.breve + " " + v.v.punti.map(p => p[1]).join(" ") : v.ex ? v.ex.testo + " " + v.ex.punti.join(" ") : v.q.testo + " " + (v.q.righe || []).map(r => r[0]).join(" ")].join(" "))]) };
    return IDX;
  }
  function montaCerca(id) {
    const c = $("#" + id), out = $("#" + id + "-r"); let t = null;
    c.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => {
      const q = piano(c.value).trim(), ps = q.split(/\s+/), ok = s => ps.every(p => s.includes(p)); if (q.length < 2) { out.innerHTML = ""; return; }
      const X = indice(), dd = cercaDisp(q);
      if (id === "cd") { out.innerHTML = `<div class="card trovati"><div class="group-title">${dd.length} enunciati</div><div class="ens">${dd.slice(0, 40).map(n => enunciato(n)).join("")}</div></div>`; return; }
      const tt = X.tipi.filter(x => ok(x[1])).map(x => x[0]).slice(0, 6), vv = X.voci.filter(x => ok(x[1])).map(x => x[0]);
      out.innerHTML = `<div class="card trovati">${tt.length ? `<div class="group-title">Tipi</div><div class="tchips">${chips(tt.map(x => x.id))}</div>` : ""}${dd.length ? `<div class="group-title">Dispensa</div><div class="ens">${dd.slice(0, 4).map(n => enunciato(n)).join("")}</div>` : ""}<div class="group-title">${vv.length ? `Esercizi: ${vv.length}${vv.length > 30 ? ", ecco i primi 30" : ""}` : "Nessun esercizio con queste parole"}</div><div class="voci">${vv.slice(0, 30).map(v => voce(v, "")).join("")}</div></div>`;
    }, 160); });
  }

  return {
    rotta(h) {
      const m = /^(\w\w)-teo$/.exec(h); if (m && SEZ[m[1]]) return () => pagSezione(m[1]);
      if (h.startsWith("t-")) return () => pagTipo(h.slice(2));
      if (h.startsWith("pr-")) return () => pagProva(h.slice(3));
      if (h.startsWith("d-")) return () => pagDispensa(h.slice(2));
      if (h.startsWith("e-")) return () => pagUsi(h.slice(2));
      return { teoria: pagTeoria, archivio: pagArchivio, studio: pagStudio, dispensa: () => pagDispensa() }[h];
    },
    azioni: {
      rif: b => {                                                     // apre l'enunciato sotto la riga, lo stesso tocco lo chiude
        const r = b.closest(".rif"), c = r.nextElementSibling, era = c && c.classList.contains("rif-c") ? c : null, n = b.dataset.n, stesso = era && era.dataset.n === n;
        $$(".rf", r).forEach(x => x.setAttribute("aria-expanded", "false")); if (era) era.remove(); if (stesso) return;
        r.insertAdjacentHTML("afterend", `<div class="rif-c" data-n="${n}">${enunciato(n, true)}</div>`); b.setAttribute("aria-expanded", "true"); riempi($("details", r.nextElementSibling));
      },
      vtutte: b => { const xs = $$("details.voce"), apri = xs.some(d => !d.open); xs.forEach(d => { d.open = apri; if (apri) riempi(d); }); b.textContent = apri ? "Chiudi tutti" : "Apri tutti"; } },
    chips, quante: VOCI.length, prove: PROVEVOCI.size, SIGLA, nudo, piano, cercaDisp, riempi, serve, insieme, rif, scheda, daRipassare, errori
  };
};

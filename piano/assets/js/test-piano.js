/* Test de placement · JOUER LIBREMENT — piano et oreille
   4 parties : A profil (non noté), B connaissances (savoir), C pratique (auto-évaluation 0 à 4), D oreille (audio).
   Pour chaque niveau : Savoir = bonnes réponses de B (sur 5) ; Pratique = moyenne de C (sur 4).
   Niveau recommandé = premier niveau où la pratique est sous 3 (pas encore automatique),
   ou où le savoir est sous 4/5 alors que la pratique n'est pas solide (sous 3,5).
   Pour modifier une question : change le texte ci-dessous. Dans B, la bonne réponse est toujours la première (l'ordre est mélangé à l'affichage). */
(() => {
  const root = document.getElementById("test");
  if (!root) return;
  const T = window.TB || {};
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const NIV = { 1: "Fondations du piano à l'oreille", 2: "Servir", 3: "Enrichir", 4: "Maîtriser" };

  const A = [
    { q: "Ton objectif principal ?", o: ["Débuter", "Accompagner la louange", "Enrichir mon jeu", "Être libre et conduire"] },
    { q: "Tu sers déjà à la louange ?", o: ["Non", "Parfois", "Chaque semaine", "Je conduis"] },
    { q: "Combien de temps peux-tu pratiquer par jour ?", o: ["Moins de 15 minutes", "15 à 30 minutes", "Plus de 30 minutes"] },
    { q: "Ton instrument ?", o: ["Pas encore", "Clavier 61 touches", "Piano numérique 88 touches", "Piano acoustique"] },
    { q: "Que sais-tu lire ?", multi: true, o: ["Rien pour l'instant", "Les accords en lettres (C, Am)", "Les paroles avec les accords au-dessus", "Les grilles en degrés (1 – 6 – 4 – 5)", "La partition classique"] },
  ];

  const B = [
    [1, "H", "Quelle touche blanche est juste à gauche du groupe de 2 touches noires ?", ["Do (C)", "Ré (D)", "Fa (F)", "La (A)"]],
    [1, "H", "Quelles notes forment l'accord de Do majeur ?", ["Do, Mi, Sol", "Do, Ré, Mi", "Do, Fa, La", "Do, Mib, Sol"]],
    [1, "H", "Combien de demi-tons entre la fondamentale et la tierce d'un accord majeur ?", ["4", "3", "5", "7"]],
    [1, "H", "La grille 1 – 6 – 4 – 5 en Do donne quels accords ?", ["C, Am, F, G", "C, Em, F, G", "C, A, F, G", "Am, C, G, F"]],
    [1, "R", "Que mesure le BPM ?", ["Le nombre de pulsations par minute", "Le nombre de notes dans une mesure", "Le volume du son", "La hauteur d'une note"]],
    [2, "H", "En Sol, quel est l'accord du degré 6 ?", ["Mi mineur (Em)", "Mi majeur (E)", "La mineur (Am)", "Do (C)"]],
    [2, "H", "La grille 1 – 5 – 6 – 4 transposée en Ré donne ?", ["D, A, Bm, G", "D, G, Bm, A", "D, A, B, G", "D, E, F#m, G"]],
    [2, "H", "Que veut dire C/E ?", ["L'accord de Do avec Mi à la basse", "Un Do puis un Mi", "Un Do mineur", "Un accord de Mi"]],
    [2, "H", "Quel degré crée une tension qui veut revenir à la maison ?", ["Le 5", "Le 4", "Le 6", "Le 1"]],
    [2, "R", "Dans un chant en 6/8, combien de pulsations principales par mesure ?", ["2", "3", "6", "8"]],
    [3, "H", "Quelles notes forment Cmaj7 ?", ["Do, Mi, Sol, Si", "Do, Mi, Sol, Sib", "Do, Mib, Sol, Sib", "Do, Mi, Sol, La"]],
    [3, "H", "Quelle différence entre C7 et Cmaj7 ?", ["C7 contient un Sib, Cmaj7 un Si", "C7 est un accord mineur", "Cmaj7 contient 7 notes", "Aucune, c'est le même accord"]],
    [3, "H", "Quels accords forment un 2 – 5 – 1 en Do ?", ["Dm7, G7, Cmaj7", "Em7, A7, Dmaj7", "Dm7, F7, Cmaj7", "G7, Dm7, Cmaj7"]],
    [3, "M", "Quelles notes forment la pentatonique majeure de Do ?", ["Do, Ré, Mi, Sol, La", "Do, Ré, Mi, Fa, Sol", "Do, Mib, Fa, Sol, Sib", "Do, Mi, Sol, Si, Ré"]],
    [3, "R", "Qu'est-ce qu'une syncope ?", ["Un accent placé entre les temps", "Un accord de 4 notes", "Une note tenue toute la mesure", "Un changement de tempo"]],
    [4, "H", "Quelle est la dominante secondaire du degré 2 en Do ?", ["A7", "D7", "G7", "E7"]],
    [4, "H", "Quelle est la substitution tritonique de G7 ?", ["Db7", "D7", "C7", "F#m7"]],
    [4, "H", "Quel accord utiliser pour moduler de Do vers Ré ?", ["A7, la dominante de Ré", "G7", "D7", "E7"]],
    [4, "M", "Quel mode part du 2e degré de la gamme majeure ?", ["Le dorien", "Le phrygien", "Le lydien", "Le mixolydien"]],
    [4, "R", "Un 12/8 gospel se sent comment ?", ["4 pulsations, chacune divisée en 3", "12 pulsations égales", "3 pulsations de 4", "2 pulsations de 6"]],
  ].map(([lv, p, q, o], n) => ({ lv, p, q, o, order: shuffle([0, 1, 2, 3], n + 3) }));

  const C = [
    [1, "H", "Je trouve n'importe quelle note du clavier sans chercher."],
    [1, "H", "Je joue un accord, la basse à gauche et l'accord à droite, en même temps."],
    [1, "M", "Je trouve la note maison d'un chant que j'écoute, et je rejoue une mélodie simple."],
    [1, "R", "Je joue avec un métronome sans accélérer."],
    [2, "H", "Je joue une grille en degrés (1 – 5 – 6 – 4) dans les 12 tonalités, sans bouton transposer."],
    [2, "H", "J'enchaîne les accords sans sauter, avec les renversements."],
    [2, "R", "Je varie la main droite (plaqué, pulsé, arpégé) et l'intensité selon la partie du chant."],
    [2, "O", "Je suis un chanteur qui change de tonalité ou répète un refrain."],
    [3, "H", "J'utilise des accords à 4 sons (7e, 9e) dans les chants."],
    [3, "M", "Je fais des transitions et des fills sans couvrir la voix."],
    [3, "R", "Je joue un même chant avec des grooves différents (ballade, syncopé, 6/8)."],
    [3, "O", "Je reconnais à l'oreille les degrés d'une grille."],
    [4, "H", "J'utilise des 2 – 5 – 1, des dominantes secondaires ou des réharmonisations."],
    [4, "H", "Je module d'une tonalité à l'autre pendant la louange."],
    [4, "M", "J'improvise une mélodie ou une réponse au chanteur."],
    [4, "R", "Je tiens un temps spontané de plusieurs minutes, avec un groove stable."],
  ].map(([lv, p, t]) => ({ lv, p, t }));
  const SCALE = ["Je ne connais pas", "Je sais ce que c'est, mais je ne sais pas le jouer", "Je le joue en réfléchissant", "Je le joue sans y penser", "Je l'utilise en louange"];

  /* ---------- Son : un petit piano synthétisé, sans fichier audio ---------- */
  let ac = null;
  const audio = () => { if (!ac) { const K = window.AudioContext || window.webkitAudioContext; if (K) ac = new K(); } if (ac && ac.state === "suspended") ac.resume(); return ac; };
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  function note(m, t, d, v = 0.16) {
    const c = audio(); if (!c) return;
    const g = c.createGain(); g.connect(c.destination);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    [[1, "triangle", 1], [2, "sine", 0.35], [3, "sine", 0.12]].forEach(([k, type, a]) => {
      const o = c.createOscillator(), og = c.createGain(); o.type = type; o.frequency.value = hz(m) * k; og.gain.value = a;
      o.connect(og); og.connect(g); o.start(t); o.stop(t + d + 0.05);
    });
  }
  function click(t, strong) {
    const c = audio(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(); o.frequency.value = strong ? 1600 : 1000; o.connect(g); g.connect(c.destination);
    g.gain.setValueAtTime(strong ? 0.35 : 0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06); o.start(t); o.stop(t + 0.08);
  }
  const chord = (ns, t, d, v = 0.1) => ns.forEach((m) => note(m, t, d, v));
  const now = () => (audio() ? audio().currentTime + 0.08 : 0);
  const CH = { C: [48, 60, 64, 67], F: [41, 60, 65, 69], G: [43, 59, 62, 67], Am: [45, 60, 64, 69] };

  const D = [
    { q: "Écoute cette petite mélodie. Quelle est sa note maison, celle où elle se repose ?", hint: "Écoute la mélodie, puis chaque proposition. La maison sonne comme un repos.",
      play: () => { let t = now(); [67, 71, 74, 72, 71, 69, 71, 67].forEach((m, k) => note(m, t + k * 0.38, k === 7 ? 1.4 : 0.5)); },
      o: [{ t: "Proposition 1", m: 74 }, { t: "Proposition 2", m: 67 }, { t: "Proposition 3", m: 72 }, { t: "Proposition 4", m: 69 }], a: 1 },
    { q: "Cet accord est-il majeur ou mineur ?", hint: "Majeur sonne lumineux. Mineur sonne plus doux, plus intérieur.",
      play: () => { const t = now(); [57, 60, 64].forEach((m, k) => note(m, t + k * 0.25, 1.2)); chord([45, 57, 60, 64], t + 0.9, 1.8); },
      o: [{ t: "Majeur" }, { t: "Mineur" }], a: 1 },
    { q: "Après les accords, une note est jouée. Sur quelle marche de l'escalier est-elle ?", hint: "La maison est le premier accord. Compte les marches depuis elle.",
      play: () => { const t = now(); ["C", "F", "G", "C"].forEach((c, k) => chord(CH[c], t + k * 0.7, 0.9)); note(69, t + 3.2, 1.6, 0.2); },
      o: [{ t: "La marche 1 (la maison)" }, { t: "La marche 3" }, { t: "La marche 5" }, { t: "La marche 6" }], a: 3 },
    { q: "Quelle grille de 4 accords entends-tu ?", hint: "La première est-elle la maison, ou la maison mineure ?",
      play: () => { const t = now(); ["Am", "F", "C", "G"].forEach((c, k) => chord(CH[c], t + k * 0.9, 1.1)); },
      o: [{ t: "1 – 5 – 6 – 4" }, { t: "1 – 4 – 5 – 1" }, { t: "6 – 4 – 1 – 5" }], a: 2 },
    { q: "Ce rythme est-il en 4/4 ou en 6/8 ?", hint: "Compte les clics forts et ce qu'il y a entre eux.",
      play: () => { const t = now(); for (let k = 0; k < 12; k++) { click(t + k * 0.24, k % 3 === 0 && k % 6 === 0 ? 1 : k % 3 === 0 ? 0.6 : 0); if (k % 6 === 0) chord([48, 60, 64, 67], t + k * 0.24, 1.2, 0.07); } },
      o: [{ t: "4/4 : 4 temps par mesure" }, { t: "6/8 : 2 temps, chacun divisé en 3" }], a: 1 },
  ];

  /* ---------- État ---------- */
  const steps = [...A.map((_, n) => ["A", n]), ...B.map((_, n) => ["B", n]), ...C.map((_, n) => ["C", n]), "SON", ...D.map((_, n) => ["D", n])];
  let s = 0, noSound = false;
  const ans = { A: [], B: [], C: [], D: [] };
  const total = steps.length;

  function shuffle(a, seed) { const r = a.slice(); let x = seed * 9301 + 49297; for (let i = r.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor((x / 233280) * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }

  const PART = { A: "Ton profil", B: "Tes connaissances", C: "Ta pratique", D: "Ton oreille" };

  function frame(part, inner, back = true) {
    const pct = Math.round((s / total) * 100);
    root.innerHTML = `<div class="qz-card">
      <div class="qz-top"><button class="qz-back" type="button" ${back && s ? "" : "hidden"}>← Retour</button><span class="small">${esc(PART[part] || "")} · ${s + 1} / ${total}</span></div>
      <div class="qz-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
      ${inner}</div>`;
    const b = root.querySelector(".qz-back");
    b && b.addEventListener("click", () => { s = Math.max(0, s - 1); if (steps[s] === "SON") s = Math.max(0, s - 1); go(); });
    const h = root.querySelector(".qz-q"); h && h.focus({ preventScroll: true });
  }
  const next = () => {
    root.querySelectorAll("button").forEach(button => button.disabled = true);
    setTimeout(() => { s++; go(); }, 160);
  };

  function intro() {
    root.innerHTML = `<div class="qz-card qz-intro">
      <p class="k acc">Test de positionnement · gratuit · 10 minutes</p>
      <h1 class="qz-h">Où en es-tu au piano ?</h1>
      <p class="lead mt-s">Ce test mesure ce que tu sais, ce que tu joues vraiment, et ton oreille. À la fin, tu découvres ton niveau, ce que tu sais dans ta tête mais pas encore dans tes doigts, tes trois priorités et ton premier exercice.</p>
      <ul class="checks mt-s"><li>Ton profil : 5 questions</li><li>Tes connaissances : 20 questions</li><li>Ta pratique : 16 affirmations</li><li>Ton oreille : 5 écoutes (mets le son)</li></ul>
      <p class="small mt-s">Réponds honnêtement, et choisis « Je ne sais pas » plutôt que de deviner : le test sert à te dire par où commencer, pas à te donner une note.</p>
      <button class="btn btn-ink mt" type="button" id="go">Commencer <span class="ar" aria-hidden="true">→</span></button>
    </div>`;
    document.getElementById("go").addEventListener("click", () => { s = 0; go(); });
  }

  function go() {
    if (s >= total) return result();
    const st = steps[s];
    if (st === "SON") return sound();
    const [part, n] = st;
    if (part === "A") return qA(n);
    if (part === "B") return qB(n);
    if (part === "C") return qC(n);
    if (part === "D") { if (noSound) { ans.D[n] = null; s++; return go(); } return qD(n); }
  }

  function opts(list, cur) { return `<div class="qz-opts">${list.map((t, k) => `<button class="qz-opt" type="button" data-k="${k}"${cur === k ? ' aria-pressed="true"' : ""}><span>${esc(t)}</span></button>`).join("")}</div>`; }
  function bind(fn) { root.querySelectorAll(".qz-opt").forEach((b) => b.addEventListener("click", () => { b.setAttribute("aria-pressed", "true"); fn(+b.dataset.k, b); })); }

  function qA(n) {
    const q = A[n];
    if (!q.multi) { frame("A", `<h2 class="qz-q" tabindex="-1">${esc(q.q)}</h2>${opts(q.o, ans.A[n])}`); bind((k) => { ans.A[n] = k; next(); }); return; }
    const sel = new Set(ans.A[n] || []);
    frame("A", `<h2 class="qz-q" tabindex="-1">${esc(q.q)}</h2><p class="small">Plusieurs choix possibles.</p><div class="qz-opts">${q.o.map((t, k) => `<button class="qz-opt" type="button" data-k="${k}" aria-pressed="${sel.has(k)}"><span>${esc(t)}</span></button>`).join("")}</div><button class="btn btn-ink mt" type="button" id="ok">Continuer <span class="ar">→</span></button>`);
    root.querySelectorAll(".qz-opt").forEach((b) => b.addEventListener("click", () => { const k = +b.dataset.k; sel.has(k) ? sel.delete(k) : sel.add(k); b.setAttribute("aria-pressed", String(sel.has(k))); }));
    document.getElementById("ok").addEventListener("click", () => { ans.A[n] = [...sel]; s++; go(); });
  }

  function qB(n) {
    const q = B[n];
    const shown = q.order.map((k) => q.o[k]).concat("Je ne sais pas");
    const cur = ans.B[n] === undefined ? undefined : ans.B[n] === -1 ? 4 : q.order.indexOf(ans.B[n]);
    frame("B", `<h2 class="qz-q" tabindex="-1">${esc(q.q)}</h2>${opts(shown, cur)}`);
    bind((k) => { ans.B[n] = k === 4 ? -1 : q.order[k]; next(); });
  }

  function qC(n) {
    frame("C", `<p class="small">Choisis ce qui te décrit aujourd'hui.</p><h2 class="qz-q" tabindex="-1">${esc(C[n].t)}</h2>${opts(SCALE, ans.C[n])}`);
    bind((k) => { ans.C[n] = k; next(); });
  }

  function sound() {
    frame("D", `<h2 class="qz-q" tabindex="-1">Dernière partie : ton oreille</h2>
      <p class="mt-s">Mets le son ou tes écouteurs. Appuie sur le bouton : tu dois entendre un accord de piano.</p>
      <div class="ctas mt-s"><button class="btn btn-line" type="button" id="snd">▶ Tester le son</button></div>
      <div class="ctas mt"><button class="btn btn-ink" type="button" id="yes">J'entends bien, on continue <span class="ar">→</span></button><button class="btn btn-line" type="button" id="no">Pas de son possible, passer</button></div>`);
    document.getElementById("snd").addEventListener("click", () => chord(CH.C, now(), 1.6));
    document.getElementById("yes").addEventListener("click", () => { noSound = false; s++; go(); });
    document.getElementById("no").addEventListener("click", () => { noSound = true; s++; go(); });
  }

  function qD(n) {
    const q = D[n];
    const list = q.o.map((o) => o.t).concat("Je ne sais pas");
    const cur = ans.D[n] === undefined || ans.D[n] === null ? undefined : ans.D[n] === -1 ? list.length - 1 : ans.D[n];
    const withNotes = q.o.some((o) => o.m);
    frame("D", `<h2 class="qz-q" tabindex="-1">${esc(q.q)}</h2>
      <p class="small mt-s">${esc(q.hint)}</p>
      <div class="ctas mt-s"><button class="btn btn-ink" type="button" id="play">▶ Écouter</button></div>
      ${withNotes ? `<div class="ctas mt-s">${q.o.map((o, k) => `<button class="btn btn-line" type="button" data-note="${k}">▶ ${esc(o.t)}</button>`).join("")}</div>` : ""}
      ${opts(list, cur)}`);
    document.getElementById("play").addEventListener("click", q.play);
    root.querySelectorAll("[data-note]").forEach((b) => b.addEventListener("click", () => note(q.o[+b.dataset.note].m, now(), 1.4, 0.2)));
    bind((k) => { ans.D[n] = k === list.length - 1 ? -1 : k; next(); });
  }

  /* ---------- Calcul ---------- */
  function compute() {
    const sav = {}, pra = {}, nb = {};
    [1, 2, 3, 4].forEach((l) => { sav[l] = 0; pra[l] = 0; nb[l] = 0; });
    B.forEach((q, n) => { if (ans.B[n] === 0) sav[q.lv]++; });
    C.forEach((c, n) => { pra[c.lv] += ans.C[n] || 0; nb[c.lv]++; });
    [1, 2, 3, 4].forEach((l) => (pra[l] = pra[l] / nb[l]));
    const dOk = noSound ? null : D.reduce((a, q, n) => a + (ans.D[n] === q.a ? 1 : 0), 0);

    let rec = 0;
    for (const l of [1, 2, 3, 4]) { if (pra[l] < 3 || (sav[l] < 4 && pra[l] < 3.5)) { rec = l; break; } }
    const done = rec === 0; if (done) rec = 4;

    const sN = (sav[rec] / 5) * 4, p = pra[rec];
    let prof = "equilibre";
    if (done) prof = "libre";
    else if (rec === 1 && sav[1] <= 2 && pra[1] < 1.5) prof = "debutant";
    else if (sN - p >= 1.5) prof = "tete";
    else if (p - sN >= 1.5) prof = "doigts";
    // Joue bien mais savoir faible sur les niveaux déjà joués : « doigts sans la tête »
    if (prof === "equilibre" && [1, 2, 3, 4].some((l) => l < rec && sav[l] <= 2)) prof = "doigts";

    const pil = { R: [], H: [], M: [], O: [] };
    B.forEach((q, n) => pil[q.p].push(ans.B[n] === 0 ? 1 : 0));
    C.forEach((c, n) => pil[c.p].push((ans.C[n] || 0) / 4));
    if (dOk !== null) D.forEach((q, n) => pil.O.push(ans.D[n] === q.a ? 1 : 0));
    const LAB = { R: "Rythme", H: "Harmonie", M: "Mélodie", O: "Oreille" };
    const piliers = Object.keys(pil).filter((k) => pil[k].length).map((k) => ({ k, nom: LAB[k], pct: Math.round((pil[k].reduce((a, b) => a + b, 0) / pil[k].length) * 100) }));

    const forces = C.map((c, n) => ({ c, v: ans.C[n] || 0 })).filter((x) => x.v >= 3).sort((a, b) => b.v - a.v).slice(0, 4).map((x) => x.c.t);
    const tete = C.map((c, n) => ({ c, v: ans.C[n] || 0 })).filter((x) => (x.v === 1 || x.v === 2) && x.c.lv <= Math.min(4, rec + 1)).slice(0, 4).map((x) => x.c.t);
    return { sav, pra, dOk, rec, done, prof, piliers, forces, tete };
  }

  const PROFILS = {
    debutant: ["Le débutant", "Tu pars presque de zéro, et c'est une bonne nouvelle : tu n'as pas de mauvaises habitudes. On commence par la maison : le clavier, l'oreille et tes premiers accords. J'ai commencé exactement comme ça, seul, en 2019."],
    tete: ["La tête sans les doigts", "Tu sais beaucoup de choses. Il faut maintenant les faire passer dans tes doigts : moins de nouvelles notions, plus de répétitions au tempo, dans les 12 tonalités, et dans de vrais chants."],
    doigts: ["Les doigts sans la tête", "Tu joues déjà, souvent à l'oreille. Comprendre ce que tu fais va te libérer : penser en degrés, savoir pourquoi un accord va vers un autre, et transposer sans réfléchir."],
    equilibre: ["L'équilibré", "Ton savoir et ta pratique avancent ensemble. C'est le signe d'un bon chemin. Tu peux attaquer ton niveau sereinement, en gardant ce rythme."],
    libre: ["Le musicien qui conduit", "Tu sais, tu joues et tu utilises ton vocabulaire en louange. La suite, c'est la liberté au service de l'adoration, et transmettre à d'autres ce que tu as reçu."],
  };
  const PRIO = {
    1: ["Te repérer sur le clavier sans chercher", "Entendre la note maison d'un chant", "Tenir la pulsation au métronome", "Construire les accords majeurs et mineurs dans les 12 tonalités"],
    2: ["Jouer 1 – 5 – 6 – 4 avec les renversements dans les 12 tonalités", "Coordonner tes deux mains au tempo", "Varier l'intensité selon la partie du chant", "Trouver la grille d'un chant à l'oreille en 10 minutes"],
    3: ["Faire passer les accords de 7e et de 9e dans tes chants", "Varier ton groove : ballade, syncopé, 6/8", "Placer des fills sans couvrir la voix", "Reconnaître les degrés à l'oreille"],
    4: ["Le 2 – 5 – 1 et le 7 – 3 – 6 dans les 12 tonalités", "Tenir un temps spontané", "Moduler en direct", "Transmettre ce que tu sais à un débutant"],
  };
  const EXO = {
    1: ["Ton premier chant en 10 minutes", "Joue Do et chante-le : c'est ton point de repère. Puis joue C – G – Am – F (1 – 5 – 6 – 4), basse à gauche, accord à droite, 4 temps par accord, à 60 BPM. Chante une louange libre dessus. Enfin, écoute un chant que tu aimes et cherche sa dernière note : c'est sa maison."],
    2: ["La tonalité du jour", "Joue 1 – 5 – 6 – 4 avec les renversements, sans déplacer ta main droite, dans une nouvelle tonalité chaque jour en suivant le cycle : C, G, D, A, E, B, F#, Db, Ab, Eb, Bb, F. Départ à 60 BPM. Trois passages propres : +4 BPM. En 12 jours, tu as fait le tour."],
    3: ["Recolorer un chant", "Prends un chant que tu joues déjà. Remplace le 1 par un add9 et le 6 par un m7. Joue-le dans 3 tonalités, puis enregistre-toi et compare avec la version d'avant."],
    4: ["Le 2 – 5 – 1 autour du cycle", "Joue le 2 – 5 – 1 en voicings tierce-septième dans les 12 tonalités, en suivant le cycle des quintes, à 60 BPM. Puis improvise 2 minutes sur un vamp 1 – 4 dans une tonalité tirée au hasard."],
  };
  const OFFRE = {
    1: ["Niveau 1 · Fondations du piano à l'oreille", "La formation du niveau 1 : du clavier vide aux premiers accords, dans les 12 tonalités."],
    2: ["Niveau 2 · Servir", "La formation du niveau 2 : accompagner un temps de louange sans partition. Tu peux suivre le niveau 1 avant, ou entrer ici si ta base est solide."],
    3: ["Enrichir", "Le niveau 3 : accords de 7e et de 9e, voicings, basses, grooves, fills et couleurs par émotion."],
    4: ["Maîtriser", "Le niveau 4 : modes, 2 – 5 – 1, réharmonisation, spontané, modulations, couleurs gospel et jazz, conduire."],
  };

  function result() {
    const r = compute();
    const [pnom, ptxt] = PROFILS[r.prof];
    const prio = PRIO[r.rec].slice(0, 3);
    if (r.prof === "tete") prio.unshift("Automatiser ce que tu sais déjà : moins de théorie, plus de répétitions au tempo");
    if (r.prof === "doigts") prio.unshift("Comprendre ce que tu joues : penser en degrés (1, 4, 5, 6)");
    if (r.dOk !== null && r.dOk < 3) prio.unshift("Deux minutes d'oreille par jour : la maison et l'escalier");
    const prio3 = [...new Set(prio)].slice(0, 3);
    const low = r.piliers.slice().sort((a, b) => a.pct - b.pct)[0], high = r.piliers.slice().sort((a, b) => b.pct - a.pct)[0];
    const [exT, exP] = EXO[r.rec];
    const [oN, oP] = OFFRE[r.rec];
    const resume = `Niveau ${r.rec} (${NIV[r.rec]}) · ${pnom} · Savoir ${[1, 2, 3, 4].map((l) => l + ":" + r.sav[l] + "/5").join(" ")} · Pratique ${[1, 2, 3, 4].map((l) => l + ":" + r.pra[l].toFixed(1)).join(" ")} · Oreille ${r.dOk === null ? "non faite" : r.dOk + "/5"} · Objectif : ${A[0].o[ans.A[0]] || "?"} · Sert : ${A[1].o[ans.A[1]] || "?"} · Temps : ${A[2].o[ans.A[2]] || "?"}`;
    // Aucune réponse au test ni aucun résumé n’est stocké automatiquement.

    root.innerHTML = `
      <div class="qz-card qz-res">
        <p class="k acc">Ton résultat</p>
        <h2 class="qz-h">${r.done ? "Niveau 4 · Maîtriser" : `Commence au niveau ${r.rec} · ${esc(NIV[r.rec])}`}</h2>
        <p class="mt-s"><b>Ton profil : ${esc(pnom)}.</b> ${esc(ptxt)}</p>
        <div class="qz-bars">${[1, 2, 3, 4].map((l) => `<div class="qz-row${l === r.rec ? " low" : ""}"><span>Niveau ${l} · ${esc(NIV[l])}</span><div class="qz-track"><i style="width:${Math.max(4, Math.round((r.pra[l] / 4) * 100))}%"></i></div><b>${r.sav[l]}/5</b></div>`).join("")}</div>
        <p class="small mt-s">La barre montre ta pratique (ce que tu joues sans y penser). Le chiffre, tes bonnes réponses en connaissances.</p>
      </div>
      <div class="qz-card">
        <p class="k acc">Tes trois piliers, et ton oreille</p>
        <div class="qz-bars">${r.piliers.map((p) => `<div class="qz-row${p.k === low.k ? " low" : ""}"><span>${esc(p.nom)}</span><div class="qz-track"><i style="width:${Math.max(4, p.pct)}%"></i></div><b>${p.pct}%</b></div>`).join("")}</div>
        <p class="mt-s">Ton point fort : <b>${esc(high.nom.toLowerCase())}</b>. Ton point à travailler : <b>${esc(low.nom.toLowerCase())}</b>.${r.dOk === null ? " Tu n'as pas fait la partie oreille : refais-la quand tu as du son." : ` Oreille : ${r.dOk} bonne${r.dOk > 1 ? "s" : ""} réponse${r.dOk > 1 ? "s" : ""} sur 5.`}</p>
      </div>
      ${r.forces.length ? `<div class="qz-card"><p class="k acc">Ce que tu sais déjà faire</p><ul class="checks mt-s">${r.forces.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}
      ${r.tete.length ? `<div class="qz-card"><p class="k acc">Dans ta tête, pas encore dans tes doigts</p><p class="small mt-s">Tu connais, mais ce n'est pas encore automatique. C'est là que tu vas progresser le plus vite.</p><ul class="checks mt-s">${r.tete.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}
      <div class="qz-card"><p class="k acc">Tes trois priorités</p><ol class="qz-steps">${prio3.map((t) => `<li>${esc(t)}</li>`).join("")}</ol></div>
      <div class="qz-card"><p class="k acc">Ton premier exercice, cette semaine</p><h3 class="mt-s">${esc(exT)}</h3><p class="mt-s">${esc(exP)}</p></div>
      <div class="qz-card qz-plan open" id="qz-plan">
        <p class="k acc">La formation conseillée</p>
        <h3 class="mt-s">JOUER LIBREMENT · ${esc(oN)}</h3>
        <p class="mt-s">${esc(oP)}</p>
        <p class="small mt-s">Le résultat et les exercices sont libres d'accès. Si tu le souhaites, inscris-toi à la liste d'attente pour connaître les modalités lorsque la formation sera disponible.</p>
        <form class="form mt-s" novalidate>
          <div class="field"><label for="t-prenom">Prénom</label><input class="inp" id="t-prenom" name="prenom" autocomplete="given-name" required maxlength="60"></div>
          <div class="field"><label for="t-email">E-mail</label><input class="inp" id="t-email" name="email" type="email" autocomplete="email" inputmode="email" required maxlength="160"></div>
          <div class="field"><label for="t-tel">Téléphone (facultatif)</label><input class="inp" id="t-tel" name="telephone" type="tel" autocomplete="tel" inputmode="tel" maxlength="30" placeholder="06 12 34 56 78"></div>
          <div class="hp" aria-hidden="true"><label>Site <input name="site" tabindex="-1" autocomplete="off"></label></div>
          <label class="cb"><input type="checkbox" name="consent_email"><span>J'accepte de recevoir les e-mails de Thomas : conseils et offres. Désinscription en un clic.</span></label>
          <label class="cb"><input type="checkbox" name="consent_tel"><span>J'accepte d'être contacté par téléphone ou WhatsApp.</span></label>
          <p class="err" role="alert" aria-live="polite"></p>
          <button class="btn btn-ink btn-wide" type="submit">Rejoindre la liste d'attente <span class="ar" aria-hidden="true">→</span></button>
          <p class="small">Ton résultat détaillé reste dans cette page. La demande de liste d'attente ne transmet pas tes réponses au CRM. <a href="../confidentialite/">Confidentialité</a></p>
        </form>
      </div>
      <div class="qz-end">
        <button class="btn btn-line" type="button" id="again">Refaire le test</button>
        <a class="btn btn-line" href="../">La formation</a>
        <a class="btn btn-ink" href="#" data-lien="instagram.piano">Le compte piano <span class="ar" aria-hidden="true">→</span></a>
      </div>`;
    const ig = root.querySelector('[data-lien="instagram.piano"]'); if (ig && T.instagram) { ig.href = T.instagram.piano; ig.target = "_blank"; ig.rel = "noopener"; }
    document.getElementById("again").addEventListener("click", () => { ans.A = []; ans.B = []; ans.C = []; ans.D = []; s = 0; intro(); });
    form(resume);
    root.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  function form(resume) {
    const f = root.querySelector("#qz-plan form"), err = f.querySelector(".err"), btn = f.querySelector("button[type=submit]");
    try { const id = JSON.parse(localStorage.getItem("tb_id") || "null"); if (id) { f.prenom.value = id.prenom || ""; f.email.value = id.email || ""; } } catch (x) {}
    f.addEventListener("submit", async (e) => {
      e.preventDefault(); err.textContent = "";
      const fd = new FormData(f);
      const body = {
        prenom: (fd.get("prenom") || "").trim(), email: (fd.get("email") || "").trim(), telephone: (fd.get("telephone") || "").trim(),
        site: fd.get("site") || "", consent_email: fd.get("consent_email") === "on", consent_tel: fd.get("consent_tel") === "on",
        ressource: "attente-piano", source: "test-piano", message: "",
      };
      if (!body.consent_tel) body.telephone = "";
      if (!body.prenom) { err.textContent = "Ton prénom est manquant."; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) { err.textContent = "Vérifie ton adresse e-mail."; return; }
      if (body.telephone && body.telephone.replace(/[^\d]/g, "").length < 9) { err.textContent = "Vérifie ton numéro de téléphone ou laisse le champ vide."; return; }
      btn.disabled = true; btn.firstChild.textContent = "Envoi… ";
      try {
        const r = await fetch(T.supabaseUrl + "/functions/v1/site-lead", { method: "POST", headers: { "content-type": "application/json", apikey: T.supabaseKey }, body: JSON.stringify(body) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok || !d.ok) throw new Error(d.error || "Envoi impossible. Réessaie dans un instant.");
        try { localStorage.setItem("tb_id", JSON.stringify({ prenom: body.prenom, email: body.email })); } catch (x) {}
        f.outerHTML = `<p class="qz-ok">C'est noté, ${esc(body.prenom)}. Tu es sur la liste d'attente ; ton résultat détaillé reste dans cette page.</p>`;
      } catch (x) { err.textContent = x.message; }
      finally { if (btn.isConnected) { btn.disabled = false; btn.firstChild.textContent = "Rejoindre la liste d'attente "; } }
    });
  }

  intro();
})();

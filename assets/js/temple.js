/* Bilan TEMPLE : questions une par une, calcul du profil, page de résultat.
   Données : assets/js/temple-data.js (window.TEMPLE). Règles : Notion « Le Bilan TEMPLE », section 3. */
(() => {
  const D = window.TEMPLE, root = document.getElementById("temple");
  if (!D || !root) return;
  const T = window.TB || {};
  const BASE = root.dataset.base || "../../";
  const SAVE = "tb_temple_v1", UNLOCK = "tb_diag_temple";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const QS = D.questions, KEYS = Object.keys(D.profils);
  const byId = Object.fromEntries(QS.map((q) => [q.id, q]));

  let st = { a: {}, i: 0, order: null };
  try { const s = JSON.parse(localStorage.getItem(SAVE) || "null"); if (s && s.a) st = s; } catch (x) {}
  if (!st.order) st.order = KEYS.slice().sort(() => Math.random() - 0.5);
  const save = () => { try { localStorage.setItem(SAVE, JSON.stringify(st)); } catch (x) {} };

  /* ---------- lecture des réponses ---------- */
  const A = () => st.a;
  const opt = (id) => { const q = byId[id], r = A()[id]; return q && q.o && Number.isInteger(r) ? q.o[r] : null; };
  const f = (id) => (opt(id) || {}).f || "";
  const v = (id, def = 0) => { const o = opt(id); return o && typeof o.v === "number" ? o.v : def; };
  const checked = (id) => (Array.isArray(A()[id]) ? A()[id] : []);
  const hasFlag = (id, flag) => checked(id).some((k) => (byId[id].o[k] || {}).f === flag);
  const avg = (...n) => n.reduce((s, x) => s + x, 0) / n.length;
  const shown = () => QS.filter((q) => !q.si || q.si(A()));

  /* ---------- calcul ---------- */
  function compute() {
    const a = A();
    // 18 facettes
    let compo = v("D1");
    const m = a.A2 || {};
    if (f("D1") !== "frele" && +m.taille > 120 && +m.tour > 40) {
      const r = (+m.tour) / (+m.taille);
      compo = r >= 0.6 ? 0 : r >= 0.55 ? 1 : r >= 0.5 ? 2 : r >= 0.45 ? 3 : 4;
    }
    const force = avg(v("D2"), v("D3"), v("D4"));
    const mob = v("D6", 4) === 0 ? 0 : avg(v("D6", 4), v("D7"));
    const assiette = Math.max(0, 4 - checked("D9").length);
    const fac = [
      compo, force, v("D5"), mob, v("D8"), avg(assiette, v("D10", 4)),
      avg(v("E1"), v("C2")), v("E2"), v("E3"), avg(v("E4"), v("E5", 4)), v("E6"), v("E7"),
      v("F1"), v("F2"), v("F3"), v("F4"), v("F5"), v("F6")
    ].map((x) => Math.round(x * 10) / 10);
    const dims = ["corps", "ame", "esprit"].map((d, n) => Math.round(avg(...fac.slice(n * 6, n * 6 + 6)) * 25));

    // Profils
    const p = Object.fromEntries(KEYS.map((k) => [k, 0]));
    if (p[a.C4] !== undefined) p[a.C4] += 5;
    if (p[a.C5] !== undefined) p[a.C5] += 3;
    const c3 = f("C3");
    if (f("C2") === "c23") p.rec += 2; if (f("C2") === "c4") p.rec += 3;
    if (c3 === "rate") p.rec += 3; if (c3 === "motiv") p.rec += 2;
    if (v("E1") <= 1) p.rec += 2; if (Number.isInteger(a.E7) && v("E7") === 0) p.rec += 1;
    if (f("C6") === "ancien") p.anc += 4; if (c3 === "vie") p.anc += 2; if (v("D1") <= 1) p.anc += 1;
    if (f("A7") === "fantome") p.fan += 4; if (c3 === "salle") p.fan += 3; if (!checked("N2").length) p.fan += 1;
    if (c3 === "programmes") p.col += 4; if (checked("N2").length >= 2 && ["feeling", "parfois"].includes(f("N1"))) p.col += 2;
    if (f("D4") === "bloque") p.sta += 4; if (c3 === "plafond") p.sta += 3; if (["a3", "a3p"].includes(f("C1"))) p.sta += 1; if (f("N1") === "feeling") p.sta += 1;
    if (f("D1") === "ventre" && force >= 2) p.cos += 4; if (v("D10", 4) <= 1) p.cos += 1; if (["secher", "secmuscle"].includes(f("B1"))) p.cos += 1;
    if (f("D1") === "frele") p.mai += 4; if (f("B1") === "construire") p.mai += 2; if (f("E3") === "irregulier") p.mai += 1;
    if (f("D1") === "mou") p.ass += 3; if (f("A4") === "assis") p.ass += 2; if (v("D5") <= 1) p.ass += 2; if (f("C1") === "jamais") p.ass += 1;
    if (["papa", "pere"].includes(f("A3"))) p.per += 3; if (c3 === "famille") p.per += 3; if (v("E4") <= 1) p.per += 1; if (Number.isInteger(a.F6) && v("F6") === 0) p.per += 1;
    if (Number.isInteger(a.D6)) { if (v("D6") === 0) p.dos += 5; else if (v("D6") === 1) p.dos += 3; }
    if (c3 === "douleur") p.dos += 3;
    if (f("E3") === "controle") p.ctr += 4; if (v("F2") <= 1) p.ctr += 2; if (f("F3") === "projet") p.ctr += 2; if (f("E7") === "double") p.ctr += 1; if (c3 === "pression") p.ctr += 2;
    if (f("E3") === "emotion") p.cmp += 4; if (v("E4") <= 1) p.cmp += 2; if (v("E6") <= 1) p.cmp += 1; if (v("D10", 4) <= 1) p.cmp += 1; if (c3 === "craque") p.cmp += 3;

    const rank = (k) => [p[k], k === a.C4 ? 2 : k === a.C5 ? 1 : 0, -D.protection.indexOf(k)];
    const cmp = (x, y) => { const X = rank(x), Y = rank(y); for (let n = 0; n < 3; n++) if (X[n] !== Y[n]) return Y[n] - X[n]; return 0; };
    let order = KEYS.slice().sort(cmp);
    if (Number.isInteger(a.D6) && v("D6") === 0) order = ["dos", ...order.filter((k) => k !== "dos")];
    const main = order[0], sec = p[order[1]] >= 4 ? order[1] : null;

    // Alertes (jamais envoyées)
    const al = {
      secu: (a.S || []).some(Boolean),
      douleur: hasFlag("D6b", "alerteDouleur"),
      tca: hasFlag("E3b", "alerteTCA"),
      moral: f("E5") === "alerteMoral"
    };

    // Niveau
    const c1 = f("C1"), n1 = f("N1"), n3 = f("N3");
    let cap = f("B1") || "forme"; const cap2 = f("B2");
    if ((cap === "secher" && cap2 === "construire") || (cap === "construire" && cap2 === "secher")) cap = "secmuscle";
    let niv;
    if (al.secu || (c1 === "jamais" && (v("D2") <= 1 || v("D5") <= 1)) || (Number.isInteger(a.D6) && v("D6") === 0)) niv = "reprendre";
    else if (c1 === "a3p" && n1 === "cycles" && n3 === "n4" && ["fort", "hybride", "pdc"].includes(cap)) niv = "forger";
    else if (["jamais", "m6", "a1"].includes(c1) || ["n0", "n1"].includes(n3) || (n1 === "feeling" && n3 === "n2")) niv = "fonder";
    else niv = "construire";

    // Saison, registre
    const saison = f("A3") || "actif";
    const plus35 = f("A1") === "35";
    const reg = f("F7") || "ouvert";

    // Forces et chantiers (égalités : récupération, constance, carburant, mobilité, force, puis le reste)
    const prio = [4, 6, 5, 3, 1];
    const idx = fac.map((x, n) => n);
    const pr = (n) => (prio.includes(n) ? prio.indexOf(n) : 10 + n);
    const forces = idx.filter((n) => fac[n] >= 3).sort((x, y) => fac[y] - fac[x] || pr(x) - pr(y)).slice(0, 3);
    const chantiers = idx.filter((n) => fac[n] <= 2).sort((x, y) => fac[x] - fac[y] || pr(x) - pr(y)).slice(0, 3);

    return { p, main, sec, niv, cap, saison, plus35, reg, fac, dims, forces, chantiers, al };
  }

  /* ---------- écrans ---------- */
  function intro() {
    const resume = Object.keys(st.a).length > 3 && st.i > 0 && st.i < shown().length;
    root.innerHTML = `
      <div class="qz-card qz-intro">
        <p class="k acc">Diagnostic gratuit · environ 10 minutes</p>
        <h1 class="qz-h">Le Bilan TEMPLE</h1>
        <p class="lead mt-s">Ton corps, ton âme, ton esprit : où tu en es vraiment, pourquoi tu bloques, et l'homme que tu peux devenir en 12 semaines.</p>
        <ul class="tb-recoit mt">
          <li><b>Ton profil</b>, avec un nom qui te ressemble (parmi plus de 130 combinaisons)</li>
          <li><b>Ta carte TEMPLE</b> : 18 facettes notées, tes forces et tes chantiers</li>
          <li><b>Ton niveau et ton cap</b> à 12 semaines</li>
          <li><b>Tes 3 premiers pas</b>, à faire dès cette semaine</li>
        </ul>
        <div class="tb-btns mt">
          ${resume ? `<button class="btn btn-ink" type="button" id="tb-resume">Reprendre où j'en étais <span class="ar" aria-hidden="true">→</span></button><button class="btn btn-line" type="button" id="tb-go">Recommencer</button>` : `<button class="btn btn-ink" type="button" id="tb-go">Commencer le Bilan <span class="ar" aria-hidden="true">→</span></button>`}
        </div>
        <p class="small mt">Réponds honnêtement : personne d'autre que toi ne voit tes réponses avant que tu choisisses de recevoir ton bilan. Les réponses sur ta santé et ton moral ne sont jamais enregistrées.</p>
      </div>`;
    root.querySelector("#tb-go").addEventListener("click", () => { st = { a: {}, i: 0, order: KEYS.slice().sort(() => Math.random() - 0.5) }; save(); question(); });
    const r = root.querySelector("#tb-resume"); r && r.addEventListener("click", question);
  }

  function head(q, list) {
    const n = list.indexOf(q), pct = Math.round((n / list.length) * 100);
    return `<div class="qz-top"><button class="qz-back" type="button" ${n ? "" : "hidden"} aria-label="Question précédente">← Retour</button><span class="small">${esc(q.p === "0" ? "Avant de commencer" : "Partie " + q.p + " · " + D.parties[q.p])} · ${n + 1} / ${list.length}</span></div>
      <div class="qz-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
      <h2 class="qz-q" tabindex="-1">${esc(q.q)}</h2>${q.aide ? `<p class="small mt-s">${esc(q.aide)}</p>` : ""}`;
  }

  function next() { const list = shown(); st.i++; save(); st.i < list.length ? question() : result(); }
  function prev() { st.i = Math.max(0, st.i - 1); save(); question(); }

  function question() {
    const list = shown();
    if (st.i >= list.length) { result(); return; }
    const q = list[st.i], a = st.a;
    let body = "";
    if (q.type === "secu") {
      const cur = a.S || q.items.map(() => null);
      body = `<div class="tb-secu">${q.items.map((t, k) => `<div class="tb-yn"><span>${esc(t)}</span><div role="group" aria-label="Réponse"><button type="button" data-k="${k}" data-v="1"${cur[k] === true ? ' aria-pressed="true"' : ""}>Oui</button><button type="button" data-k="${k}" data-v="0"${cur[k] === false ? ' aria-pressed="true"' : ""}>Non</button></div></div>`).join("")}</div>
        <p class="err" role="alert" aria-live="polite"></p><button class="btn btn-ink mt" type="button" id="tb-next">Continuer <span class="ar" aria-hidden="true">→</span></button>`;
    } else if (q.type === "mesures") {
      const m = a.A2 || {};
      body = `<div class="tb-mes"><div class="field"><label for="tb-t">Taille (cm)</label><input class="inp" id="tb-t" type="number" inputmode="numeric" min="140" max="220" value="${esc(m.taille || "")}"></div>
        <div class="field"><label for="tb-p">Poids (kg)</label><input class="inp" id="tb-p" type="number" inputmode="decimal" min="40" max="250" value="${esc(m.poids || "")}"></div>
        <div class="field"><label for="tb-w">Tour de taille (cm)</label><input class="inp" id="tb-w" type="number" inputmode="numeric" min="50" max="200" value="${esc(m.tour || "")}"></div></div>
        <div class="tb-btns mt"><button class="btn btn-ink" type="button" id="tb-next">Continuer <span class="ar" aria-hidden="true">→</span></button><button class="btn btn-line" type="button" id="tb-skip">Passer</button></div>`;
    } else if (q.type === "check") {
      const cur = new Set(a[q.id] || []);
      body = `<div class="qz-opts">${q.o.map((o, k) => `<button class="qz-opt tb-chk" type="button" data-k="${k}"${cur.has(k) ? ' aria-pressed="true"' : ""}><span>${esc(o.t)}</span></button>`).join("")}</div>
        <button class="btn btn-ink mt" type="button" id="tb-next">${cur.size ? "Continuer" : "Continuer (rien de coché)"} <span class="ar" aria-hidden="true">→</span></button>`;
    } else if (q.type === "texte") {
      body = `<div class="field mt-s"><label class="sr" for="tb-x">Ta réponse</label><textarea class="inp tb-txt" id="tb-x" maxlength="160" rows="3" placeholder="${esc(q.ph)}">${esc(a[q.id] || "")}</textarea></div>
        <div class="tb-btns mt"><button class="btn btn-ink" type="button" id="tb-next">${q.id === "G2" ? "Voir mon Bilan" : "Continuer"} <span class="ar" aria-hidden="true">→</span></button><button class="btn btn-line" type="button" id="tb-skip">Passer</button></div>`;
    } else if (q.type === "phrases") {
      const keys = st.order.filter((k) => !(q.second && k === a.C4));
      body = `<div class="qz-opts">${keys.map((k) => `<button class="qz-opt" type="button" data-p="${k}"${a[q.id] === k ? ' aria-pressed="true"' : ""}><span>« ${esc(D.phrases[k])} »</span></button>`).join("")}
        ${q.second ? `<button class="qz-opt" type="button" data-p="none"${a[q.id] === "none" ? ' aria-pressed="true"' : ""}><span>Aucune autre</span></button>` : ""}</div>`;
    } else {
      body = `<div class="qz-opts">${q.o.map((o, k) => `<button class="qz-opt" type="button" data-k="${k}"${a[q.id] === k ? ' aria-pressed="true"' : ""}><span>${esc(o.t)}</span></button>`).join("")}</div>`;
    }
    root.innerHTML = `<div class="qz-card">${head(q, list)}${body}</div>`;
    root.querySelector(".qz-q").focus({ preventScroll: true });
    const back = root.querySelector(".qz-back"); back && back.addEventListener("click", prev);

    if (q.type === "secu") {
      const cur = a.S || q.items.map(() => null);
      root.querySelectorAll(".tb-yn button").forEach((b) => b.addEventListener("click", () => {
        cur[+b.dataset.k] = b.dataset.v === "1"; a.S = cur; save();
        b.parentNode.querySelectorAll("button").forEach((x) => x.removeAttribute("aria-pressed")); b.setAttribute("aria-pressed", "true");
      }));
      root.querySelector("#tb-next").addEventListener("click", () => {
        if (cur.some((x) => x === null)) { root.querySelector(".err").textContent = "Réponds aux 6 questions, même par « non »."; return; }
        next();
      });
    } else if (q.type === "mesures") {
      const go = (skip) => { a.A2 = skip ? {} : { taille: root.querySelector("#tb-t").value, poids: root.querySelector("#tb-p").value, tour: root.querySelector("#tb-w").value }; next(); };
      root.querySelector("#tb-next").addEventListener("click", () => go(false));
      root.querySelector("#tb-skip").addEventListener("click", () => go(true));
    } else if (q.type === "check") {
      const cur = new Set(a[q.id] || []);
      root.querySelectorAll(".tb-chk").forEach((b) => b.addEventListener("click", () => {
        const k = +b.dataset.k; cur.has(k) ? cur.delete(k) : cur.add(k);
        b.toggleAttribute("aria-pressed", cur.has(k)); if (cur.has(k)) b.setAttribute("aria-pressed", "true");
        a[q.id] = [...cur]; save();
        root.querySelector("#tb-next").firstChild.textContent = cur.size ? "Continuer " : "Continuer (rien de coché) ";
      }));
      root.querySelector("#tb-next").addEventListener("click", () => { a[q.id] = [...cur]; next(); });
    } else if (q.type === "texte") {
      const go = (skip) => { a[q.id] = skip ? "" : root.querySelector("#tb-x").value.trim().slice(0, 160); next(); };
      root.querySelector("#tb-next").addEventListener("click", () => go(false));
      root.querySelector("#tb-skip").addEventListener("click", () => go(true));
    } else {
      root.querySelectorAll(".qz-opt").forEach((b) => b.addEventListener("click", () => {
        a[q.id] = b.dataset.p ? b.dataset.p : +b.dataset.k;
        root.querySelectorAll(".qz-opt").forEach((x) => x.removeAttribute("aria-pressed")); b.setAttribute("aria-pressed", "true");
        save(); setTimeout(next, 160);
      }));
    }
    root.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  /* ---------- résultat ---------- */
  function radar(fac) {
    const cx = 160, cy = 160, R = 118, n = fac.length, col = { corps: "#E66A28", ame: "#4B6A88", esprit: "#B8642E" };
    const pt = (k, r) => { const ang = -Math.PI / 2 + (2 * Math.PI * k) / n; return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)]; };
    const rings = [1, 2, 3, 4].map((l) => `<polygon points="${fac.map((x, k) => pt(k, (R * l) / 4).join(",")).join(" ")}" fill="none" stroke="#D9CEBC" stroke-width="1"/>`).join("");
    const axes = fac.map((x, k) => { const [x2, y2] = pt(k, R); return `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#E6DDCD"/>`; }).join("");
    const poly = fac.map((x, k) => pt(k, Math.max(0.25, x) * (R / 4)).join(",")).join(" ");
    const dots = fac.map((x, k) => { const [px, py] = pt(k, Math.max(0.25, x) * (R / 4)); return `<circle cx="${px}" cy="${py}" r="3.5" fill="${col[D.facettes[k][0]]}"/>`; }).join("");
    const lab = [["Corps", 2.5], ["Âme", 8.5], ["Esprit", 14.5]].map(([t, k]) => { const [x, y] = pt(k, R + 26); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="13" font-weight="600" fill="${col[t === "Corps" ? "corps" : t === "Âme" ? "ame" : "esprit"]}">${t}</text>`; }).join("");
    return `<svg class="tb-radar" viewBox="-20 -20 360 360" role="img" aria-label="Carte TEMPLE : tes 18 facettes">${rings}${axes}<polygon points="${poly}" fill="rgba(230,106,40,.16)" stroke="#E66A28" stroke-width="2"/>${dots}${lab}</svg>`;
  }

  function bars(fac) {
    const g = [["corps", "Corps · ce que tu vois"], ["ame", "Âme · ce que tu vis à l'intérieur"], ["esprit", "Esprit · ce pour quoi tu le fais"]];
    return g.map(([d, t], n) => `<div class="tb-dim tb-${d}"><p class="k">${esc(t)}</p>${D.facettes.slice(n * 6, n * 6 + 6).map((F, k) => { const x = fac[n * 6 + k]; return `<div class="qz-row"><span>${esc(F[1])}</span><div class="qz-track"><i style="width:${Math.max(4, x * 25)}%"></i></div><b>${Math.round(x * 10) / 10}</b></div>`; }).join("")}</div>`).join("");
  }

  function offreHTML(r) {
    const P = D.profils[r.main];
    const btnCoaching = `<a class="btn btn-ink" href="${BASE}coaching/">Découvrir le coaching 12 semaines <span class="ar" aria-hidden="true">→</span></a>`;
    const btnAppel = `<a class="btn btn-line" href="${esc(T.calendly || "#")}" target="_blank" rel="noopener">Un appel de 15 min avec moi</a>`;
    let t;
    if (P.offre === "appel") t = `<p>Pour ton profil, je préfère commencer par un appel de 15 minutes : on regarde ensemble ce dont tu as vraiment besoin, sans engagement.</p><div class="tb-btns mt">${btnAppel.replace("btn-line", "btn-ink")}${btnCoaching.replace("btn-ink", "btn-line")}</div>`;
    else if (P.offre === "autonomie") t = `<p>Tu as déjà les connaissances. Deux chemins : un programme unique de 12 semaines dans l'app TB my Coach, en autonomie, ou le coaching si tu veux quelqu'un qui t'empêche de changer de route.</p><div class="tb-btns mt">${btnCoaching}${btnAppel}</div>`;
    else t = `<p>Ton blocage n'est pas un manque d'information. C'est exactement ce que traite le coaching TEMPLE : 12 semaines, 3 séances par semaine, un plan qui survit à ta vie, et moi qui lis tes séances chaque semaine. 597 €, payable en 1 à 4 fois, sur candidature.</p><div class="tb-btns mt">${btnCoaching}${btnAppel}</div>`;
    if (r.dims[2] < 40 && (r.reg === "curieux" || r.reg === "croyant")) t += `<p class="small mt">Et si ce que tu vis dépasse le corps, Ecclesia est là : <a href="${BASE}ecclesia/">découvrir Ecclesia</a>.</p>`;
    return t;
  }

  function result(forced) {
    if (forced) return resultCourt(forced);
    const r = compute(), P = D.profils[r.main], S = P2 => D.profils[P2];
    const nomComplet = P.nom + (r.sec ? ", " + S(r.sec).trait : "");
    const sais = D.saisons[r.saison] || D.saisons.actif;
    const cap = D.caps[r.cap];
    const stop = r.al.moral || r.al.tca;
    const unlocked = stop || localStorage.getItem(UNLOCK) === r.main;
    const g1 = (st.a.G1 || "").trim(), g2 = (st.a.G2 || "").trim();
    const pas = P.pas.slice(0, 2);
    const big = r.chantiers[0];
    pas.push(big !== undefined ? D.facettes[big][4] : P.pas[2]);
    if (r.al.douleur || r.al.secu) pas.unshift(r.al.secu ? "Montre ce bilan à ton médecin avant de commencer, et avance avec son accord." : "Fais voir ta douleur par un médecin avant tout programme : elle le mérite.");
    const verite = r.reg === "croyant" ? P.verite + " " + P.verset : P.verite;

    const alertes = [
      r.al.moral ? `<div class="tb-alert"><b>Avant tout le reste</b><p>Tu as écrit que tu te dis parfois que ça ne vaut pas le coup. Je te prends au sérieux. Si ces pensées deviennent fortes, appelle le <a href="tel:3114">3114</a>, le numéro national de prévention du suicide, gratuit, jour et nuit. En cas d'urgence, appelle le 15. Et si tu veux, écris-moi : je te répondrai moi-même.</p><button class="btn btn-line mt-s" type="button" data-contact>M'écrire</button></div>` : "",
      r.al.tca ? `<div class="tb-alert"><b>À propos de la nourriture</b><p>Ce que tu vis avec la nourriture mérite d'être accompagné par quelqu'un de formé. Tu peux en parler à ton médecin, ou appeler Anorexie Boulimie Info Écoute au <a href="tel:0969325900">09 69 325 900</a>. Tu n'es pas seul, et ça se soigne. Pour cette raison, ton bilan n'affiche aucun objectif de poids.</p></div>` : "",
      r.al.secu ? `<div class="tb-alert soft"><b>Ta sécurité d'abord</b><p>Merci pour ta franchise. Avant de te lancer, montre ce bilan à ton médecin. Ton plan commence par le niveau Reprendre, et on avancera avec son accord.</p></div>` : "",
      r.al.douleur && !r.al.secu ? `<div class="tb-alert soft"><b>Ta douleur</b><p>Une douleur qui descend dans la jambe ou qui te réveille la nuit mérite un avis médical avant tout programme. Ce n'est pas une raison d'arrêter de bouger : c'est une raison de bien commencer.</p></div>` : ""
    ].join("");

    root.innerHTML = `
      ${alertes}
      <div class="qz-card qz-res tb-res">
        <p class="k acc">Ton diagnostic TEMPLE</p>
        <h2 class="qz-h">${esc(nomComplet)}</h2>
        <p class="tb-tags"><span>Niveau ${esc(D.niveaux[r.niv].nom)}</span><span>${esc(sais.nom)}</span>${r.plus35 ? "<span>Après 35 ans</span>" : ""}</p>
        <h3 class="tb-h3">C'est toi</h3>
        <p>${esc(P.toi)}</p>
        ${r.sec ? `<p class="mt-s">${esc(S(r.sec).traitPhrase)}</p>` : ""}
        <p class="mt-s">${esc(sais.phrase)}${r.plus35 ? " " + esc(D.saisons.plus35) : ""}</p>
        ${g1 ? `<blockquote class="tb-quote"><span class="k">Tu m'as écrit</span>« ${esc(g1)} »</blockquote>` : ""}
        <h3 class="tb-h3">Ce qui se passe vraiment</h3>
        <p>${esc(P.vraiment)}</p>
        <p class="tb-lie"><span>Le mensonge</span>« ${esc(P.mensonge)} »</p>
        <p class="tb-truth"><span>La vérité</span>${esc(verite)}</p>
      </div>

      <div class="qz-card">
        <p class="k acc">Ta carte TEMPLE</p>
        <div class="tb-map">${radar(r.fac)}
          <div class="tb-scores">${[["Corps", 0], ["Âme", 1], ["Esprit", 2]].map(([t, n]) => `<div><b>${r.dims[n]}</b><span>${t} /100</span></div>`).join("")}</div>
        </div>
        <div class="tb-fc">
          <div><p class="k">Tes forces</p>${r.forces.length ? `<ul>${r.forces.map((n) => `<li><b>${esc(D.facettes[n][1])}</b> ${esc(D.facettes[n][2])}</li>`).join("")}</ul>` : `<p class="small">Tes forces vont se construire pendant les 12 semaines. C'est normal au départ.</p>`}</div>
          <div><p class="k">Tes chantiers</p>${r.chantiers.length ? `<ul>${r.chantiers.map((n) => `<li><b>${esc(D.facettes[n][1])}</b> ${esc(D.facettes[n][3])}</li>`).join("")}</ul>` : `<p class="small">Aucun chantier majeur : on va chercher le détail.</p>`}</div>
        </div>
        <details class="tb-det"><summary>Voir mes 18 facettes</summary><div class="tb-dims">${bars(r.fac)}</div></details>
      </div>

      <div class="qz-card">
        <p class="k acc">Ton niveau : ${esc(D.niveaux[r.niv].nom)}</p>
        <p class="mt-s">${esc(D.niveaux[r.niv].phrase)}</p>
        <p class="k acc mt">Ton cap</p>
        <h3 class="tb-cap">${esc(P.devient)}, ${esc(cap.nom)}</h3>
        <p class="mt-s">${esc(P.deviens)}</p>
        ${r.al.tca ? "" : `<p class="tb-repere"><span>Le repère à 12 semaines</span>${esc(cap.repere)}</p>`}
        ${g2 ? `<blockquote class="tb-quote"><span class="k">Tu veux pouvoir dire</span>« ${esc(g2)} »</blockquote>` : ""}
      </div>

      <div class="qz-card qz-plan${unlocked ? " open" : ""}" id="qz-plan">
        <p class="k acc">Tes 3 premiers pas, cette semaine</p>
        <ol class="qz-steps">${pas.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
        <div class="tb-more">
          <p class="k mt">Ce que ça coûte d'attendre</p><p class="mt-s">${esc(P.cout)}</p>
          <p class="k mt">Comment TEMPLE répond à ton profil</p><p class="mt-s">${esc(P.temple)}</p>
        </div>
        ${unlocked ? "" : gateHTML()}
      </div>

      ${stop ? "" : `<div class="qz-card"><p class="k acc">Pour aller plus loin</p><div class="mt-s">${offreHTML(r)}</div></div>`}

      <div class="qz-card tb-fin"><p>${esc(D.fin[r.reg] || D.fin.ouvert)}</p>${r.reg === "curieux" ? `<p class="mt-s small">${esc(D.fin.ouvert)}</p>` : ""}</div>

      <div class="qz-end">
        <button class="btn btn-line" type="button" id="tb-again">Refaire le Bilan</button>
        <a class="btn btn-line" href="${BASE}diagnostic/">Les autres diagnostics</a>
        <a class="btn btn-line" href="${BASE}calculateur-1rm/">Calculateur de 1RM</a>
      </div>`;

    root.querySelector("#tb-again").addEventListener("click", () => { history.replaceState(null, "", location.pathname); st = { a: {}, i: 0, order: KEYS.slice().sort(() => Math.random() - 0.5) }; save(); intro(); });
    root.querySelectorAll("[data-contact]").forEach((b) => b.addEventListener("click", () => window.TBopen && TBopen({ slug: "contact", titre: "M'écrire", kicker: "Contact", texte: "Écris-moi ce que tu veux. Je te réponds moi-même.", bouton: "Envoyer " })));
    if (!unlocked) gate(r, nomComplet);
    root.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  function resultCourt(key) {
    const P = D.profils[key];
    root.innerHTML = `
      <div class="qz-card qz-res tb-res">
        <p class="k acc">Ton profil TEMPLE</p>
        <h2 class="qz-h">${esc(P.nom)}</h2>
        <h3 class="tb-h3">C'est toi</h3><p>${esc(P.toi)}</p>
        <h3 class="tb-h3">Ce qui se passe vraiment</h3><p>${esc(P.vraiment)}</p>
        <p class="tb-truth"><span>La vérité</span>${esc(P.verite)}</p>
        <p class="k acc mt">Ce que tu deviens</p><h3 class="tb-cap">${esc(P.devient)}</h3><p class="mt-s">${esc(P.deviens)}</p>
        <p class="k acc mt">Tes 3 premiers pas</p><ol class="qz-steps">${P.pas.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      </div>
      <div class="qz-card"><p class="small">Ton bilan complet (ta carte des 18 facettes, ton niveau, ton cap) s'affiche sur l'appareil où tu as fait le Bilan. Tu peux aussi le refaire en 10 minutes.</p>
        <div class="tb-btns mt"><button class="btn btn-ink" type="button" id="tb-again">Refaire le Bilan</button><a class="btn btn-line" href="${BASE}coaching/">Le coaching 12 semaines</a></div></div>`;
    root.querySelector("#tb-again").addEventListener("click", () => { history.replaceState(null, "", location.pathname); st = { a: {}, i: 0, order: KEYS.slice().sort(() => Math.random() - 0.5) }; save(); intro(); });
  }

  function gateHTML() {
    return `<div class="qz-gate">
      <h3>Reçois ton Bilan complet</h3>
      <p class="small mt-s">Je débloque tes 3 premiers pas ici, et je t'envoie ton profil par e-mail pour que tu le gardes.</p>
      <form class="form mt-s" novalidate>
        <div class="field"><label for="q-prenom">Prénom</label><input class="inp" id="q-prenom" name="prenom" autocomplete="given-name" required maxlength="60"></div>
        <div class="field"><label for="q-email">E-mail</label><input class="inp" id="q-email" name="email" type="email" autocomplete="email" inputmode="email" required maxlength="160"></div>
        <div class="field"><label for="q-tel">Téléphone</label><input class="inp" id="q-tel" name="telephone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="30" placeholder="06 12 34 56 78"></div>
        <div class="hp" aria-hidden="true"><label>Site <input name="site" tabindex="-1" autocomplete="off"></label></div>
        <label class="cb"><input type="checkbox" name="consent_email"><span>J'accepte de recevoir les e-mails de Thomas : conseils et offres. Désinscription en un clic.</span></label>
        <label class="cb"><input type="checkbox" name="consent_tel"><span>J'accepte d'être contacté par téléphone ou WhatsApp.</span></label>
        <p class="err" role="alert" aria-live="polite"></p>
        <button class="btn btn-ink btn-wide" type="submit">Voir mes 3 premiers pas <span class="ar" aria-hidden="true">→</span></button>
        <p class="small">Seul ton profil et tes scores sont enregistrés, jamais tes réponses sur ta santé ou ton moral. <a href="${BASE}confidentialite/">Confidentialité</a></p>
      </form></div>`;
  }

  function gate(r, nomComplet) {
    const form = root.querySelector(".qz-gate form"), err = form.querySelector(".err"), btn = form.querySelector("button[type=submit]");
    try { const id = JSON.parse(localStorage.getItem("tb_id") || "null"); if (id) { form.prenom.value = id.prenom || ""; form.email.value = id.email || ""; } } catch (x) {}
    form.addEventListener("submit", async (e) => {
      e.preventDefault(); err.textContent = "";
      const fd = new FormData(form);
      const resume = [
        "Bilan TEMPLE · " + nomComplet,
        "Niveau " + D.niveaux[r.niv].nom, "Saison " + (D.saisons[r.saison] || {}).nom,
        "Cap " + D.profils[r.main].devient + ", " + D.caps[r.cap].nom,
        "Corps " + r.dims[0] + " · Âme " + r.dims[1] + " · Esprit " + r.dims[2],
        "Forces : " + r.forces.map((n) => D.facettes[n][1]).join(", "),
        "Chantiers : " + r.chantiers.map((n) => D.facettes[n][1]).join(", "),
        "Registre " + r.reg,
        st.a.G1 ? "Ses mots : « " + st.a.G1 + " »" : "", st.a.G2 ? "Dans 12 semaines : « " + st.a.G2 + " »" : ""
      ].filter(Boolean).join(" | ");
      const body = {
        prenom: (fd.get("prenom") || "").trim(), email: (fd.get("email") || "").trim(), telephone: (fd.get("telephone") || "").trim(),
        site: fd.get("site") || "", consent_email: fd.get("consent_email") === "on", consent_tel: fd.get("consent_tel") === "on",
        ressource: "diag-temple-" + r.main, source: "diagnostic-temple", message: resume.slice(0, 1000)
      };
      if (!body.prenom) { err.textContent = "Ton prénom est manquant."; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) { err.textContent = "Vérifie ton adresse e-mail."; return; }
      if (body.telephone.replace(/[^\d]/g, "").length < 9) { err.textContent = "Ajoute ton numéro de téléphone."; return; }
      btn.disabled = true; btn.firstChild.textContent = "Envoi… ";
      try {
        const res = await fetch(T.supabaseUrl + "/functions/v1/site-lead", { method: "POST", headers: { "content-type": "application/json", apikey: T.supabaseKey }, body: JSON.stringify(body) });
        const d = await res.json().catch(() => ({}));
        if (!res.ok || !d.ok) throw new Error(d.error || "Envoi impossible. Réessaie dans un instant.");
        try { localStorage.setItem(UNLOCK, r.main); localStorage.setItem("tb_id", JSON.stringify({ prenom: body.prenom, email: body.email })); } catch (x) {}
        const plan = document.getElementById("qz-plan");
        plan.classList.add("open");
        plan.insertAdjacentHTML("afterbegin", `<p class="qz-ok">C'est noté, ${esc(body.prenom)}. Ton profil est aussi dans ta boîte mail.</p>`);
        plan.scrollIntoView({ block: "start", behavior: "smooth" });
      } catch (x) { err.textContent = x.message; }
      finally { btn.disabled = false; btn.firstChild.textContent = "Voir mes 3 premiers pas "; }
    });
  }

  /* ---------- départ ---------- */
  window.TEMPLE_TEST = { compute, setAnswers: (a) => { st.a = a; }, result };
  const p = new URLSearchParams(location.search).get("p");
  const complete = st.i >= shown().length && Object.keys(st.a).length > 10;
  if (p && D.profils[p]) { complete && compute().main === p ? result() : result(p); }
  else if (complete) result();
  else intro();
})();

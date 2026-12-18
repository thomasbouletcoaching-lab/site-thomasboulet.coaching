/* ============================================================
   PARCOURS « VENDRE EN MÉDECIN » (v3)
   Blocs à placer dans la page, dans l'ordre de l'appel :
   [data-pc="situations"]  1. Où tu en es : il coche ce qui lui ressemble
   [data-pc="couts"]       2. Ce que ça te coûte : curseurs pré-réglés + durée
   [data-pc="gains"]       3. Ce que tu gagnes : curseurs pré-réglés
   [data-pc="voeu"]        4. Ce qu'il veut vraiment, avec ses mots (suggestions cliquables)
   [data-pc="ecart"]       5. Son écart + appel diagnostic pré-rempli
   [data-pc="compare"]     ligne « prix face au coût » dans l'offre
   Rien n'est envoyé tant qu'il ne réserve pas.
   ============================================================ */
(function () {
  var U = document.body.getAttribute("data-u");
  var CONF = {
    coaching: {
      porte: "Coaching (corps, force, alimentation)",
      offre: "Le Coaching TEMPLE", prix: 1600, prixTxt: "1 600 € TTC pour 12 semaines, sur candidature",
      situations: [
        ["Le lundi, tu te promets que cette fois, c'est la bonne. Trois semaines plus tard, tu as lâché.", "la parole que tu ne tiens plus envers toi-même", "Tenir ce que je me promets"],
        ["Tu évites les miroirs, les photos, la plage. Tu rentres le ventre sans même y penser.", "ton regard sur toi", "Me regarder sans honte, même torse nu"],
        ["Le soir, tu n'as plus d'énergie pour tes enfants, ni pour ta femme.", "ton énergie pour ceux que tu aimes", "Avoir l'énergie de jouer et de courir avec mes enfants"],
        ["Ton abonnement est prélevé chaque mois. Tu n'y vas presque jamais.", "l'argent d'une salle que tu n'utilises pas", "Aller vraiment à la salle, trois fois par semaine"],
        ["Tu t'entraînes depuis des années. Tes charges ne bougent plus.", "des centaines d'heures qui ne te font plus progresser", "Voir mes charges monter chaque semaine"],
        ["Ton dos tire, tes genoux grincent, tu es essoufflé dans les escaliers.", "ton aisance dans ton propre corps", "Bouger sans que mon corps me freine"],
        ["Régimes, programmes trouvés en ligne, compléments : tu as tout essayé. Rien n'a tenu.", "l'argent et l'espoir mis dans ce qui ne tenait pas", "Un seul plan, qui tient dans ma vraie vie"],
        ["Le stress du travail finit dans le placard, en livraison ou dans un verre.", "ta paix avec la nourriture", "Manger pour me nourrir, sans culpabilité"],
        ["Tu te sens moins homme que tu ne devrais. Et tu n'en parles à personne.", "ta confiance d'homme", "Être fier de l'homme que je deviens"]
      ],
      couts: [
        { k: "salle", l: "Ton abonnement de salle", u: "€ / mois", min: 0, max: 100, step: 5, v: 35, type: "e" },
        { k: "achats", l: "Programmes, compléments, applis, régimes", u: "€ / mois", min: 0, max: 200, step: 5, v: 30, type: "e" },
        { k: "regrets", l: "Livraisons, grignotage, alcool que tu regrettes", u: "€ / mois", min: 0, max: 400, step: 10, v: 80, type: "e" },
        { k: "heures", l: "Heures à la salle sans progresser, ou à chercher quoi faire", u: "h / semaine", min: 0, max: 10, step: 0.5, v: 2, type: "h", parAn: 48 }
      ],
      duree: { l: "Depuis combien de temps tu es dans cette situation ?", v: 36 },
      gains: [
        { k: "seances", l: "Séances tenues par semaine", u: "par semaine", min: 1, max: 5, step: 1, v: 3, fmt: function (v) { return fmtN(v * 48) + " séances tenues dans l'année"; } },
        { k: "taille", l: "Tour de taille en moins (ton objectif)", u: "cm", min: 0, max: 20, step: 1, v: 6, fmt: function (v) { return v ? "−" + v + " cm de tour de taille" : ""; } },
        { k: "force", l: "Force en plus sur tes exercices clés (ton objectif)", u: "%", min: 0, max: 50, step: 5, v: 20, fmt: function (v) { return v ? "+" + v + " % de force sur tes exercices clés" : ""; } },
        { k: "energie", l: "Soirées par semaine où tu n'es plus vidé", u: "par semaine", min: 0, max: 7, step: 1, v: 4, fmt: function (v) { return v ? fmtN(v * 52) + " soirées par an avec de l'énergie pour les tiens" : ""; } },
        { k: "recup", l: "Part de ces dépenses que tu arrêtes de gaspiller", u: "%", min: 0, max: 100, step: 10, v: 60, argent: true }
      ],
      voeu: ["Tenir mes 3 séances pendant 12 semaines", "Perdre mon ventre sans régime", "Être plus fort au squat et aux tractions", "Retrouver de l'énergie le soir", "Me regarder sans honte"],
      pourquoi: ["Être un exemple pour mes enfants", "Être fier de moi", "Tenir enfin une promesse", "Prendre soin du corps qu'on m'a confié", "Vivre longtemps en forme pour ma famille"]
    },
    ecclesia: {
      porte: "Ecclesia (foi, liberté, mariage)",
      offre: "La formation Ecclesia", prix: 297, prixTxt: "297 € TTC (tarif de référence)",
      situations: [
        ["Tu tombes, tu demandes pardon, tu promets. Et tu retombes. Encore.", "ta paix devant Dieu", "Être libre de ce cycle"],
        ["Tu caches quelque chose que personne ne sait. Pas même ceux qui te connaissent le mieux.", "le poids d'une double vie", "Vivre dans la lumière, avec un frère à qui rendre des comptes"],
        ["Tu pries par à-coups. Dieu te semble loin, et tu ne sais plus comment revenir.", "ta relation avec Dieu", "Commencer mes journées avec Dieu"],
        ["Tes soirées disparaissent dans ton téléphone. Tu te couches tard, vidé.", "tes soirées et ton sommeil", "Des soirées choisies, des nuits qui me reposent"],
        ["Tu veux te marier, ou ton couple s'use. Personne ne t'a montré comment être un mari.", "ton couple, ou celui que tu prépares", "Conduire mon foyer avec amour"],
        ["Tu commences plein de choses. Tu n'en finis aucune.", "tes projets et ta crédibilité", "Finir ce que je commence"],
        ["Ton argent file, et tu ne sais pas où.", "ta sécurité et ta générosité", "Tenir un budget, et pouvoir donner"],
        ["Tu sais que tu as des dons. Tu les laisses dormir.", "l'œuvre pour laquelle tu as été créé", "Faire fructifier ce que Dieu m'a confié"],
        ["Tu es entouré, mais seul dans ton combat.", "la force qu'on reçoit des frères", "Avoir des frères qui marchent avec moi"]
      ],
      couts: [
        { k: "ecrans", l: "Temps sur ton téléphone qui ne te construit pas", u: "h / jour", min: 0, max: 6, step: 0.5, v: 2.5, type: "h", parAn: 365, parJour: true },
        { k: "regrets", l: "Argent dans ce que tu regrettes ensuite (sorties, achats, abonnements)", u: "€ / mois", min: 0, max: 400, step: 10, v: 80, type: "e" }
      ],
      duree: { l: "Depuis combien de temps tu tournes en rond ?", v: 60 },
      gains: [
        { k: "matins", l: "Matins par semaine commencés avec Dieu", u: "par semaine", min: 1, max: 7, step: 1, v: 6, fmt: function (v) { return fmtN(v * 52) + " matins par an commencés avec Dieu"; } },
        { k: "rendu", l: "Temps par jour rendu à Dieu, à ta famille, à ta mission", u: "h / jour", min: 0, max: 4, step: 0.5, v: 1.5, fmt: function (v) { return v ? fmtN(v * 365) + " heures par an rendues à ce qui compte" : ""; } },
        { k: "freres", l: "Frères avec qui tu marches et à qui tu rends des comptes", u: "frères", min: 0, max: 5, step: 1, v: 2, fmt: function (v) { return v ? v + (v > 1 ? " frères qui marchent avec toi" : " frère qui marche avec toi") : ""; } },
        { k: "recup", l: "Part de ces dépenses que tu reprends en main", u: "%", min: 0, max: 100, step: 10, v: 70, argent: true }
      ],
      voeu: ["Être libre de ce qui me fait tomber", "Commencer mes journées avec Dieu", "Avoir des frères à qui rendre des comptes", "Préparer mon mariage", "Savoir pour quoi je suis fait"],
      pourquoi: ["Être un homme sur qui ma famille peut compter", "Ne plus vivre caché", "Être un modèle pour mon fils", "Entendre un jour « c'est bien, bon et fidèle serviteur »", "Servir mon église"]
    },
    piano: {
      porte: "Piano (jouer à l'oreille, louange)",
      offre: "Servir en 12 semaines", prix: 297, prixTxt: "297 € pour 12 semaines, formule accompagnée",
      situations: [
        ["Tu connais quelques accords, mais tu ne sais pas les enchaîner en direct.", "ta liberté au clavier", "Enchaîner une louange entière sans réfléchir"],
        ["Sans tuto ni grille sous les yeux, tu ne joues plus rien.", "ton autonomie", "Jouer ce que j'entends"],
        ["Le chanteur change de tonalité, et tu es perdu.", "ta place dans le groupe", "Suivre le chanteur dans n'importe quelle tonalité"],
        ["Tu as peur d'être une distraction plutôt qu'un soutien.", "ta confiance pour servir", "Servir en paix, comme un soutien"],
        ["Ton église manque de musiciens, et tu ne te sens pas prêt.", "les dimanches où tu aurais pu servir", "Répondre présent quand on a besoin de moi"],
        ["Tu as payé des cours, des applis, des partitions. Tu tournes en rond.", "l'argent mis dans ce qui ne t'a pas fait avancer", "Une méthode qui me fait vraiment progresser"],
        ["Tu sers déjà, mais tu joues toujours les mêmes accords.", "la richesse de ton jeu", "Enrichir mon vocabulaire"],
        ["Tu sais que ce don est là. Il dort.", "un don qui ne porte pas de fruit", "Faire porter du fruit à mon don"]
      ],
      couts: [
        { k: "cours", l: "Cours, applis, partitions", u: "€ / mois", min: 0, max: 150, step: 5, v: 25, type: "e" },
        { k: "tutos", l: "Heures sur des tutos sans vraiment progresser", u: "h / semaine", min: 0, max: 10, step: 0.5, v: 2, type: "h", parAn: 52 },
        { k: "dimanches", l: "Dimanches par mois où tu n'as pas pu servir", u: "par mois", min: 0, max: 4, step: 1, v: 2, type: "d" }
      ],
      duree: { l: "Depuis combien de temps tu veux jouer sans y arriver ?", v: 36 },
      gains: [
        { k: "minutes", l: "Minutes de pratique utile par jour", u: "min / jour", min: 10, max: 60, step: 5, v: 20, fmt: function (v) { return fmtN(v * 6 * 52 / 60) + " heures par an de pratique qui te font vraiment avancer"; } },
        { k: "sert", l: "Dimanches par mois où tu sers", u: "par mois", min: 0, max: 4, step: 1, v: 3, fmt: function (v) { return v ? fmtN(v * 12) + " dimanches par an où tu sers" : ""; } },
        { k: "tons", l: "Tonalités où tu joues la base (ton objectif)", u: "tonalités", min: 1, max: 12, step: 1, v: 12, fmt: function (v) { return "La base dans " + v + " tonalité" + (v > 1 ? "s" : "") + ", sans bouton transposer"; } },
        { k: "recup", l: "Part de ces dépenses que tu n'as plus à faire", u: "%", min: 0, max: 100, step: 10, v: 80, argent: true }
      ],
      voeu: ["Accompagner 4 chants le dimanche", "Jouer sans partition", "Suivre le chanteur dans sa tonalité", "Servir sans avoir peur", "Enrichir mes accords"],
      pourquoi: ["Servir mon église", "Adorer Dieu au clavier", "Ne plus avoir honte de mon niveau", "Faire porter du fruit à mon don", "Transmettre à mon tour"]
    }
  };
  var C = CONF[U];
  if (!C || !document.querySelector("[data-pc]")) return;

  var KEY = "tb_parcours3_" + U, etat = {};
  try { etat = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { etat = {}; }
  function sauver() { try { localStorage.setItem(KEY, JSON.stringify(etat)); } catch (e) {} }
  function fmtN(n) { return Math.round(n).toLocaleString("fr-FR"); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function val(k, def) { var v = parseFloat(etat[k]); return isFinite(v) ? v : def; }
  function duree(m) { if (m < 12) return m + " mois"; var a = Math.floor(m / 12), r = m % 12; return a + " an" + (a > 1 ? "s" : "") + (r ? " et " + r + " mois" : ""); }
  function slider(id, c, valeur, aff) {
    return '<div class="sl"><div class="sl-top"><label for="pc-' + id + '">' + c.l + '</label><output id="o-' + id + '">' + aff + '</output></div>' +
      '<input type="range" id="pc-' + id + '" data-s="' + id + '" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + valeur + '"></div>';
  }
  function mount(n) { return document.querySelector('[data-pc="' + n + '"]'); }

  /* ---------- 1. Situations ---------- */
  var mS = mount("situations");
  if (mS) {
    var h = '<div class="sit-grid">';
    C.situations.forEach(function (s, i) {
      h += '<button type="button" class="sit" data-sit="' + i + '" aria-pressed="false"><span class="sit-c" aria-hidden="true"></span><span>' + s[0] + '</span></button>';
    });
    h += '</div><p class="sit-out" data-o="sit"></p>';
    mS.innerHTML = h;
  }

  /* ---------- 2. Coûts ---------- */
  var mC = mount("couts");
  if (mC) {
    var h2 = '<p class="small pc-def">Les curseurs sont réglés sur un cas courant. Bouge-les jusqu\'à ce que ce soit ta vraie situation.</p><div class="sl-list">';
    C.couts.forEach(function (c) { h2 += slider(c.k, c, val(c.k, c.v), ""); });
    h2 += slider("duree", { l: C.duree.l, min: 1, max: 120, step: 1 }, val("duree", C.duree.v), "");
    h2 += '</div><div class="cost-board"><div><p class="small">Par mois</p><p class="big" data-o="mois"></p></div><div><p class="small">Par an</p><p class="big" data-o="an"></p></div><div class="cb-total"><p class="small" data-o="depuisL">Depuis que ça dure</p><p class="big" data-o="total"></p></div></div>';
    h2 += '<p class="cost-next" data-o="next"></p><div class="sans-prix" data-o="sp"></div>';
    mC.innerHTML = h2;
  }

  /* ---------- 3. Gains ---------- */
  var mG = mount("gains");
  if (mG) {
    var h3 = '<p class="small pc-def">Réglé sur un objectif réaliste en 12 semaines, puis tenu sur un an. Ajuste-le à ce que toi, tu veux.</p><div class="sl-list">';
    C.gains.forEach(function (g) { h3 += slider(g.k, g, val(g.k, g.v), ""); });
    h3 += '</div><ul class="gain-list" data-o="gains"></ul><div class="sans-prix gagne" data-o="gsp"></div><p class="small pc-def">Ce sont des objectifs, pas des promesses : tes résultats dépendent de ton point de départ et de ta régularité.</p>';
    mG.innerHTML = h3;
  }

  /* ---------- 4. Son vœu, avec ses mots ---------- */
  var mV = mount("voeu");
  if (mV) {
    function chips(liste, k) { return '<div class="chips">' + liste.map(function (t) { return '<button type="button" class="chip" data-chip="' + k + '">' + esc(t) + '</button>'; }).join("") + '</div>'; }
    mV.innerHTML = '<div class="field"><label for="pc-futur">Dans 12 semaines, qu\'est-ce qui aurait changé pour toi ?</label>' + chips(C.voeu, "futur") + '<textarea class="inp" id="pc-futur" data-t="futur" maxlength="500" placeholder="Touche une suggestion ou écris avec tes mots."></textarea></div>' +
      '<div class="field"><label for="pc-pourquoi">Et ça te permettrait quoi, vraiment ?</label>' + chips(C.pourquoi, "pourquoi") + '<textarea class="inp" id="pc-pourquoi" data-t="pourquoi" maxlength="500" placeholder="Touche une suggestion ou écris avec tes mots."></textarea></div>';
  }

  /* ---------- 5. Écart ---------- */
  var mE = mount("ecart");
  if (mE) {
    mE.innerHTML = '<p class="k">Ton écart</p><div class="pc-ecart"><div><p class="small">Aujourd\'hui</p><p class="pc-a" data-o="auj"></p></div><p class="pc-fl" aria-hidden="true">→</p><div><p class="small">Dans 12 semaines</p><p class="pc-a" data-o="dem"></p></div></div>' +
      '<p class="pc-cout" data-o="ecartCout"></p><p class="pc-prix" data-o="ecartPrix"></p>' +
      '<div class="ctas"><a class="btn btn-bone" href="#" data-pc-appel>Réserver mon appel diagnostic <span class="ar">→</span></a><a class="btn btn-line" href="#mon-parcours">Voir comment j\'en suis sorti</a></div>' +
      '<p class="small pc-note">Tes réponses restent dans ton navigateur. Elles ne me sont transmises que si tu réserves : elles pré-remplissent le formulaire, et tu peux les modifier.</p>';
  }

  /* ---------- Calculs ---------- */
  function calc() {
    var mois = 0, hSem = 0, hAn = 0, dim = 0;
    C.couts.forEach(function (c) {
      var v = val(c.k, c.v);
      if (c.type === "e") mois += v;
      if (c.type === "h") hAn += v * c.parAn;
      if (c.type === "d") dim += v;
    });
    var m = val("duree", C.duree.v);
    return { mois: mois, an: mois * 12, total: mois * m, hAn: hAn, hTotal: hAn / 12 * m, dimAn: dim * 12, dimTotal: dim * m, m: m };
  }
  function sel() { return C.situations.filter(function (s, i) { return etat["s" + i]; }); }
  function minus(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  function texteAppel() {
    var r = calc(), s = sel(), l = [];
    if (s.length) l.push("Je me reconnais dans : " + s.map(function (x) { return x[0]; }).join(" / "));
    l.push("Ce que ça me coûte : " + fmtN(r.mois) + " €/mois, " + fmtN(r.an) + " €/an, environ " + fmtN(r.total) + " € depuis " + duree(r.m) + (r.hAn ? ", et " + fmtN(r.hAn) + " h/an" : "") + ".");
    if (etat.futur) l.push("Dans 12 semaines, je veux : " + etat.futur);
    if (etat.pourquoi) l.push("Ça me permettrait : " + etat.pourquoi);
    return l.join("\n");
  }
  function lienAppel() {
    var base = (window.TB && TB.calendly) || "https://calendly.com/thomboulet";
    return base + (base.indexOf("?") > -1 ? "&" : "?") + "a1=" + encodeURIComponent(C.porte) + "&a2=" + encodeURIComponent(texteAppel().slice(0, 1900));
  }
  function set(k, txt) { document.querySelectorAll('[data-o="' + k + '"]').forEach(function (e) { e.textContent = txt; }); }
  function setH(k, html) { document.querySelectorAll('[data-o="' + k + '"]').forEach(function (e) { e.innerHTML = html; }); }

  function rendu() {
    var r = calc(), s = sel();
    /* situations */
    document.querySelectorAll("[data-sit]").forEach(function (b) { var on = !!etat["s" + b.getAttribute("data-sit")]; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
    set("sit", s.length ? (s.length === 1 ? "Une situation cochée." : s.length + " situations cochées.") + " Tu n'es pas le seul. Et ce n'est pas un manque de volonté : continue, on va regarder ce que ça te coûte." : "Touche chaque phrase qui te ressemble.");
    /* curseurs : affichage */
    C.couts.forEach(function (c) { var v = val(c.k, c.v); set2("o-" + c.k, fmtN2(v) + " " + c.u); });
    set2("o-duree", duree(r.m));
    C.gains.forEach(function (g) { var v = val(g.k, g.v); set2("o-" + g.k, fmtN2(v) + " " + g.u); });
    /* coûts */
    set("mois", fmtN(r.mois) + " €");
    set("an", fmtN(r.an) + " €");
    set("depuisL", "Depuis " + duree(r.m));
    set("total", fmtN(r.total) + " €");
    var extra = [];
    if (r.hAn) extra.push(fmtN(r.hTotal) + " heures perdues depuis le début, soit " + fmtN(r.hTotal / 24) + " jours entiers");
    if (r.dimAn) extra.push(fmtN(r.dimTotal) + " dimanches sans servir");
    set("next", (extra.length ? "Et " + extra.join(", ") + ". " : "") + "Si rien ne change, l'année prochaine te coûtera encore " + fmtN(r.an) + " €" + (r.hAn ? " et " + fmtN(r.hAn) + " heures" : "") + (r.dimAn ? ", et " + fmtN(r.dimAn) + " dimanches" : "") + ".");
    setH("sp", s.length ? '<p class="k acc">Et ce qui n\'a pas de prix</p><ul>' + s.map(function (x) { return "<li>" + esc(x[1].charAt(0).toUpperCase() + x[1].slice(1)) + "</li>"; }).join("") + "</ul>" : "");
    /* gains */
    var li = [];
    C.gains.forEach(function (g) {
      var v = val(g.k, g.v);
      if (g.argent) { var e = r.an * v / 100; if (e) li.push(fmtN(e) + " € par an qui ne partent plus dans ce qui ne marche pas"); }
      else { var t = g.fmt(v); if (t) li.push(t); }
    });
    if (r.hAn) li.push(fmtN(r.hAn) + " heures par an que tu ne perds plus");
    setH("gains", li.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join(""));
    setH("gsp", s.length ? '<p class="k acc">Et ce qui n\'a pas de prix</p><ul>' + s.map(function (x) { return "<li>" + esc(x[2]) + "</li>"; }).join("") + "</ul>" : "");
    /* écart */
    set("auj", s.length ? s[0][0] + (s.length > 1 ? " (et " + (s.length - 1) + " autre" + (s.length > 2 ? "s" : "") + " situation" + (s.length > 2 ? "s" : "") + " cochée" + (s.length > 2 ? "s" : "") + ")" : "") : "Coche au moins une situation, plus haut.");
    set("dem", etat.futur || (s.length ? s[0][2] + "." : "Écris ce que tu veux, juste au-dessus."));
    set("ecartCout", "Rester là te coûte " + fmtN(r.an) + " € par an" + (r.hAn ? " et " + fmtN(r.hAn) + " heures" : "") + ". Depuis " + duree(r.m) + " : environ " + fmtN(r.total) + " €.");
    set("ecartPrix", C.offre + " : " + C.prixTxt + ". À toi de comparer. Pendant l'appel, je te dis honnêtement si c'est la bonne réponse pour toi, ou non.");
    set("compare", "Rappel de ton diagnostic : ta situation te coûte environ " + fmtN(r.an) + " € par an, et " + fmtN(r.total) + " € depuis " + duree(r.m) + ".");
    var l = lienAppel();
    document.querySelectorAll('[data-pc-appel], [data-lien="calendly"]').forEach(function (a) { a.href = l; a.target = "_blank"; a.rel = "noopener"; });
  }
  function set2(id, t) { var e = document.getElementById(id); if (e) e.textContent = t; }
  function fmtN2(v) { return (Math.round(v * 10) / 10).toLocaleString("fr-FR"); }

  /* ---------- Événements ---------- */
  document.querySelectorAll("[data-sit]").forEach(function (b) {
    b.addEventListener("click", function () { var k = "s" + b.getAttribute("data-sit"); etat[k] = !etat[k]; sauver(); rendu(); });
  });
  document.querySelectorAll("[data-s]").forEach(function (el) {
    el.addEventListener("input", function () { etat[el.getAttribute("data-s")] = el.value; sauver(); rendu(); });
  });
  document.querySelectorAll("[data-t]").forEach(function (el) {
    var k = el.getAttribute("data-t"); if (etat[k]) el.value = etat[k];
    el.addEventListener("input", function () { etat[k] = el.value; sauver(); rendu(); });
  });
  document.querySelectorAll("[data-chip]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-chip"), ta = document.getElementById("pc-" + k), t = b.textContent;
      if (ta.value.indexOf(t) > -1) return;
      ta.value = ta.value ? ta.value.replace(/[.\s]*$/, "") + ", " + minus(t) : t;
      etat[k] = ta.value; sauver(); rendu();
    });
  });
  rendu();
  window.addEventListener("load", rendu);
})();

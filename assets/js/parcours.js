/* ============================================================
   PARCOURS DIAGNOSTIC : « vendre en médecin »
   1. Où tu en es  2. Ce que ça te coûte  3. Ce que tu veux vraiment
   4. L'appel : ses réponses pré-remplissent le formulaire Calendly.
   Rien n'est envoyé tant qu'il ne réserve pas : tout reste dans son navigateur.
   ============================================================ */
(function () {
  var box = document.querySelector("[data-parcours]");
  if (!box) return;
  var U = box.getAttribute("data-parcours");

  var CONF = {
    coaching: {
      porte: "Coaching (corps, force, alimentation)",
      offre: "Le Coaching TEMPLE", prix: 597, prixTxt: "597 € pour 12 semaines (soit 199 € par mois)",
      situation: "Ex. : je reprends tous les 3 mois et je lâche au bout de 4 semaines. Mes charges ne bougent plus.",
      essaye: "Ex. : des programmes trouvés en ligne, une salle payée à l'année, un régime en janvier.",
      futur: "Ex. : tenir mes 3 séances, perdre 5 cm de tour de taille, être plus fort au squat.",
      pourquoi: "Ex. : avoir l'énergie de jouer avec mes enfants le soir, et me regarder sans honte.",
      euros: [
        ["salle", "Ton abonnement de salle", "€ / mois"],
        ["achats", "Programmes, compléments, applis, régimes", "€ / mois"],
        ["livraisons", "Livraisons et grignotage que tu aimerais réduire", "€ / mois"]
      ],
      heures: ["Heures à la salle sans vraiment progresser", "h / semaine", 26],
      sansPrix: ["Mon énergie le soir, avec ma famille", "Mon regard sur moi devant le miroir", "La parole que je ne tiens pas envers moi-même", "L'exemple que je donne à mes enfants ou à mes proches", "Mon sommeil et mon humeur", "Les douleurs qui me freinent (dos, genoux, épaules)"]
    },
    ecclesia: {
      porte: "Ecclesia (foi, liberté, mariage)",
      offre: "La formation Ecclesia", prix: 790, prixTxt: "790 € au tarif fondateur, accès à vie (ouverture prochaine)",
      situation: "Ex. : je tombe toujours sur le même combat, je prie par à-coups, je me sens seul.",
      essaye: "Ex. : des résolutions, un jeûne, des livres, un groupe que j'ai quitté.",
      futur: "Ex. : être libre de ce qui me fait tomber, commencer mes journées avec Dieu, avoir des frères.",
      pourquoi: "Ex. : être l'homme sur qui ma femme et mes enfants peuvent compter.",
      euros: [["regrets", "Ce que tu dépenses dans ce que tu regrettes ensuite", "€ / mois"]],
      heures: ["Heures sur les écrans qui ne te construisent pas", "h / jour", 182],
      annees: "Depuis combien d'années tu te dis « cette fois, c'est la bonne » ?",
      sansPrix: ["Ma relation avec Dieu", "Ma paix intérieure", "Mon couple ou mon futur mariage", "L'exemple que je donne chez moi", "Les dons que je n'utilise pas", "La honte de recommencer seul"]
    },
    piano: {
      porte: "Piano (jouer à l'oreille, louange)",
      offre: "Servir en 12 semaines", prix: 297, prixTxt: "297 € pour 12 semaines en formule accompagnée (tarif fondateur réservé à la liste d'attente)",
      situation: "Ex. : je connais quelques accords, mais je bloque dès que le chanteur change de tonalité.",
      essaye: "Ex. : des tutos à barres lumineuses, une appli, quelques cours classiques.",
      futur: "Ex. : accompagner 4 chants le dimanche, sans partition, dans la tonalité du chanteur.",
      pourquoi: "Ex. : servir mon église quand on a besoin de moi, sans avoir peur.",
      euros: [["cours", "Cours, applis, partitions", "€ / mois"]],
      heures: ["Heures sur des tutos sans vraiment progresser", "h / semaine", 26],
      dimanches: "Dimanches par mois où tu n'as pas pu servir",
      sansPrix: ["Servir quand mon église a besoin de moi", "Accompagner un chanteur dans sa tonalité", "La confiance de jouer devant les autres", "Le don que je laisse dormir", "Mon temps de louange personnel"]
    }
  };
  var C = CONF[U];
  if (!C) return;

  var KEY = "tb_parcours_" + U;
  var etat = {};
  try { etat = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { etat = {}; }
  function sauver() { try { localStorage.setItem(KEY, JSON.stringify(etat)); } catch (e) {} }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function champTexte(id, label, ph) {
    return '<div class="field"><label for="pc-' + id + '">' + label + '</label><textarea class="inp pc-t" id="pc-' + id + '" data-k="' + id + '" maxlength="500" placeholder="' + esc(ph) + '"></textarea></div>';
  }
  function champNombre(id, label, unite) {
    return '<div class="field pc-n"><label for="pc-' + id + '">' + label + ' <small>' + unite + '</small></label><input class="inp" id="pc-' + id + '" data-k="' + id + '" type="number" inputmode="decimal" min="0" step="1" placeholder="0"></div>';
  }

  var h = "";
  h += '<div class="pc-step"><p class="pc-num">1</p><div><h3>Où tu en es</h3><p class="small">Comme chez le médecin : les symptômes d\'abord. Tes mots, pas les miens.</p>';
  h += champTexte("situation", "Ta situation aujourd'hui, en une ou deux phrases", C.situation);
  h += champTexte("essaye", "Ce que tu as déjà essayé, et ce qui n'a pas tenu", C.essaye);
  h += '</div></div>';

  h += '<div class="pc-step"><p class="pc-num">2</p><div><h3>Ce que ça te coûte de rester là</h3><p class="small">Fais le calcul toi-même. Laisse vide ce qui ne te concerne pas.</p><div class="pc-nums">';
  C.euros.forEach(function (e) { h += champNombre(e[0], e[1], e[2]); });
  h += champNombre("heures", C.heures[0], C.heures[1]);
  if (C.dimanches) h += champNombre("dimanches", C.dimanches, "par mois");
  if (C.annees) h += champNombre("annees", C.annees, "années");
  h += '</div><p class="k acc mt">Et ce qui n\'a pas de prix. Coche ce que ça te coûte aussi :</p><div class="pc-cbs">';
  C.sansPrix.forEach(function (s, i) { h += '<label class="cb"><input type="checkbox" data-sp="' + i + '"><span>' + s + '</span></label>'; });
  h += '</div></div></div>';

  h += '<div class="pc-step"><p class="pc-num">3</p><div><h3>Ce que tu veux vraiment</h3><p class="small">C\'est toi qui le dis. Je m\'appuierai sur ta phrase pendant l\'appel.</p>';
  h += champTexte("futur", "Dans 12 semaines, qu'est-ce qui aurait changé ?", C.futur);
  h += champTexte("pourquoi", "Et ça te permettrait quoi, vraiment ?", C.pourquoi);
  h += '</div></div>';

  h += '<div class="pc-out" aria-live="polite"><p class="k">Ton écart</p><div class="pc-ecart"><div><p class="small">Aujourd\'hui</p><p class="pc-a" data-o="situation">Remplis l\'étape 1.</p></div><p class="pc-fl" aria-hidden="true">→</p><div><p class="small">Dans 12 semaines</p><p class="pc-a" data-o="futur">Remplis l\'étape 3.</p></div></div>';
  h += '<p class="pc-cout" data-o="cout"></p><p class="pc-sp" data-o="sp"></p><p class="pc-prix" data-o="prix"></p>';
  h += '<div class="ctas"><a class="btn btn-bone" href="#" data-pc-appel>Réserver mon appel diagnostic <span class="ar">→</span></a></div>';
  h += '<p class="small pc-note">Tes réponses restent dans ton navigateur. Elles ne me sont transmises que si tu réserves : elles pré-remplissent le formulaire, tu peux les modifier. Rien n\'est garanti par un calcul : c\'est un point de départ pour en parler honnêtement.</p></div>';

  box.innerHTML = h;

  function num(k) { var v = parseFloat(String(etat[k] || "").replace(",", ".")); return isFinite(v) && v > 0 ? v : 0; }
  function minus(l) { return l.map(function (s) { return s.charAt(0).toLowerCase() + s.slice(1); }).join(", "); }
  function fmt(n) { return Math.round(n).toLocaleString("fr-FR"); }

  function calcul() {
    var euros6 = 0;
    C.euros.forEach(function (e) { euros6 += num(e[0]) * 6; });
    var heures6 = num("heures") * C.heures[2];
    var morceaux = [];
    if (euros6) morceaux.push("environ " + fmt(euros6) + " €");
    if (heures6) morceaux.push("environ " + fmt(heures6) + " heures");
    if (C.dimanches && num("dimanches")) morceaux.push(fmt(num("dimanches") * 6) + " dimanches sans servir");
    return { euros6: euros6, texte: morceaux.join(", ") };
  }

  function resume() {
    var r = calcul();
    var sp = C.sansPrix.filter(function (s, i) { return etat["sp" + i]; });
    var lignes = [];
    if (etat.situation) lignes.push("Aujourd'hui : " + etat.situation);
    if (etat.futur) lignes.push("Dans 12 semaines, je veux : " + etat.futur);
    if (etat.pourquoi) lignes.push("Ça me permettrait : " + etat.pourquoi);
    if (r.texte) lignes.push("Ce que ça me coûte sur 6 mois : " + r.texte + ".");
    if (C.annees && num("annees")) lignes.push("Je recommence depuis " + fmt(num("annees")) + " an(s).");
    if (sp.length) lignes.push("Et aussi : " + minus(sp) + ".");
    return { r: r, sp: sp, texte: lignes.join("\n") };
  }

  function lienAppel() {
    var base = (window.TB && TB.calendly) || "https://calendly.com/thomboulet";
    var s = resume();
    var p = ["a1=" + encodeURIComponent(C.porte)];
    if (s.texte) p.push("a2=" + encodeURIComponent(s.texte.slice(0, 1800)));
    if (etat.essaye) p.push("a3=" + encodeURIComponent(String(etat.essaye).slice(0, 600)));
    return base + (base.indexOf("?") > -1 ? "&" : "?") + p.join("&");
  }

  function rendu() {
    var s = resume();
    var o = function (k) { return box.querySelector('[data-o="' + k + '"]'); };
    o("situation").textContent = etat.situation || "Remplis l'étape 1.";
    o("futur").textContent = etat.futur || "Remplis l'étape 3.";
    o("cout").textContent = s.r.texte ? "Rester où tu en es pendant 6 mois de plus : " + s.r.texte + "." : "";
    if (C.annees && num("annees")) o("cout").textContent += (o("cout").textContent ? " " : "") + "Et tu te dis « cette fois, c'est la bonne » depuis " + fmt(num("annees")) + " an(s).";
    o("sp").textContent = s.sp.length ? "Sans compter ce qui n'a pas de prix : " + minus(s.sp) + "." : "";
    o("prix").textContent = (s.r.texte || s.sp.length) ? C.offre + " : " + C.prixTxt + ". À toi de comparer. Pendant l'appel, je te dis honnêtement si c'est la bonne réponse pour toi, ou non." : "";
    var l = lienAppel();
    document.querySelectorAll('[data-pc-appel], [data-lien="calendly"]').forEach(function (a) { a.href = l; a.target = "_blank"; a.rel = "noopener"; });
  }

  box.querySelectorAll("[data-k]").forEach(function (el) {
    var k = el.getAttribute("data-k");
    if (etat[k] != null) el.value = etat[k];
    el.addEventListener("input", function () { etat[k] = el.value; sauver(); rendu(); });
  });
  box.querySelectorAll("[data-sp]").forEach(function (el) {
    var k = "sp" + el.getAttribute("data-sp");
    el.checked = !!etat[k];
    el.addEventListener("change", function () { etat[k] = el.checked; sauver(); rendu(); });
  });
  rendu();
  /* site.js peut réécrire les liens Calendly au chargement : on repasse après lui */
  window.addEventListener("load", rendu);
})();

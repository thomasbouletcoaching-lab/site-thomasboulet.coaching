/* Simulateur interactif réutilisable (trois univers).
   Usage : <div data-sim="corps|jouer|foi"></div>
   Aucune donnée n'est enregistrée ni envoyée. Les résultats ne dépendent que des curseurs.
   Les résultats sont des estimations fondées sur les hypothèses du visiteur, jamais des promesses. */
(function () {
  const NF0 = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
  const NF1 = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
  const EUR = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const pct = (v) => v + " %";

  // Chaque curseur : id, libellé, min, max, pas, valeur initiale, formateur d'affichage
  const SIMS = {
    corps: {
      titre: "Combien d'entraînement et de dépenses restent sans effet ?",
      intro: "Règle les curseurs selon ta situation. Le résultat se met à jour en direct.",
      univers: "corps", cta: { href: "diagnostic/corps/", label: "Faire le diagnostic gratuit" },
      inputs: [
        { id: "h", label: "Heures d'entraînement par semaine", min: 0, max: 14, step: 0.5, v: 4, fmt: (v) => NF1.format(v) + " h" },
        { id: "p", label: "Part de ce temps que tu estimes mal exploitée", min: 0, max: 100, step: 5, v: 40, fmt: pct },
        { id: "d", label: "Dépenses mensuelles que tu estimes évitables", min: 0, max: 300, step: 5, v: 60, fmt: (v) => EUR.format(v) },
        { id: "m", label: "Durée de projection", min: 1, max: 12, step: 1, v: 6, fmt: (v) => v + (v > 1 ? " mois" : " mois") },
        { id: "r", label: "Part de ces pertes que tu penses pouvoir réduire", min: 0, max: 100, step: 5, v: 50, fmt: pct }
      ],
      results: (x) => {
        const semaines = x.m * 4.33;
        const tempsMal = x.h * (x.p / 100) * semaines;             // heures
        const depenses = x.d * x.m;                                // euros
        const gainsTemps = tempsMal * (x.r / 100);
        const gainsEur = depenses * (x.r / 100);
        return [
          { l: "Heures potentiellement mal exploitées", v: NF0.format(tempsMal), u: "≈ " + NF1.format(tempsMal / 8) + " journées de 8 h" },
          { l: "Temps potentiellement récupérable", v: NF1.format(gainsTemps), u: "heures, selon la part choisie" },
          { l: "Dépenses évitables estimées", v: EUR.format(depenses), u: "sur la période" },
          { l: "Économies potentielles", v: EUR.format(gainsEur), u: "si tu réduis la part choisie" }
        ];
      },
      cmp: "Comparaison avec le prix de la formation : disponible à l'ouverture de la formation.",
      note: "Ces chiffres ne mesurent ni une perte de poids, ni une prise de muscle, ni une progression physique. Ils ne sont pas garantis."
    },
    jouer: {
      titre: "Où part ton temps de pratique musicale ?",
      intro: "Ajuste ta pratique actuelle. Aucun multiplicateur d'apprentissage n'est appliqué.",
      univers: "jouer", cta: { href: "piano/test/", label: "Faire le test de positionnement" },
      inputs: [
        { id: "min", label: "Minutes de pratique par jour", min: 0, max: 180, step: 5, v: 20, fmt: (v) => v + " min" },
        { id: "j", label: "Jours de pratique par semaine", min: 0, max: 7, step: 1, v: 3, fmt: (v) => v + (v > 1 ? " jours" : " jour") },
        { id: "p", label: "Part de cette pratique que tu estimes peu productive", min: 0, max: 100, step: 5, v: 40, fmt: pct },
        { id: "m", label: "Durée de projection", min: 1, max: 12, step: 1, v: 6, fmt: (v) => v + " mois" },
        { id: "r", label: "Part de ce temps que tu veux mieux exploiter", min: 0, max: 100, step: 5, v: 50, fmt: pct }
      ],
      results: (x) => {
        const semaines = x.m * 4.33;
        const hebdo = (x.min * x.j) / 60;                         // heures par semaine
        const total = hebdo * semaines;                           // heures sur la période
        const reorient = total * (x.p / 100) * (x.r / 100);      // heures réorientables
        return [
          { l: "Heures de pratique sur la période", v: NF0.format(total), u: "heures" },
          { l: "Temps potentiellement réorientable", v: NF1.format(reorient), u: "heures" },
          { l: "Équivalent en séances de 30 minutes", v: NF0.format((reorient * 60) / 30), u: "séances" },
          { l: "Pratique hebdomadaire actuelle", v: NF1.format(hebdo), u: "heures par semaine" }
        ];
      },
      cmp: "Comparaison avec le prix de la formation : disponible à l'ouverture de la formation.",
      note: "Ces chiffres dépendent uniquement de ta pratique déclarée. Ils ne garantissent aucune vitesse de progression."
    },
    foi: {
      titre: "Quel temps réel peux-tu consacrer à la Parole ?",
      intro: "Un simple repère d'organisation. Il ne mesure ni ta foi ni ta relation avec Dieu.",
      univers: "foi", cta: { href: "ressources/guide-biblique/", label: "Découvrir le guide de lecture biblique" },
      inputs: [
        { id: "min", label: "Minutes d'étude biblique par jour", min: 0, max: 120, step: 5, v: 15, fmt: (v) => v + " min" },
        { id: "j", label: "Jours d'étude par semaine", min: 0, max: 7, step: 1, v: 4, fmt: (v) => v + (v > 1 ? " jours" : " jour") },
        { id: "m", label: "Durée de projection", min: 1, max: 12, step: 1, v: 6, fmt: (v) => v + " mois" }
      ],
      results: (x) => {
        const hebdo = (x.min * x.j) / 60;                         // heures par semaine
        const semaines = x.m * 4.33;
        return [
          { l: "Temps disponible pour l'étude, par semaine", v: NF1.format(hebdo), u: "heures" },
          { l: "Occasions d'étude sur la période", v: NF0.format(x.j * semaines), u: "séances" },
          { l: "Temps cumulé sur la période", v: NF0.format(hebdo * semaines), u: "heures" },
          { l: "Temps cumulé sur une année", v: NF0.format(hebdo * 52), u: "heures" }
        ];
      },
      cmp: "",
      note: "Un repère d'organisation personnelle. Aucune valeur spirituelle n'est mesurée ni promise."
    }
  };

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function build(root, key) {
    const cfg = SIMS[key]; if (!cfg) return;
    const uid = "sim-" + key;
    root.classList.add("sim", "sim-" + cfg.univers);
    root.setAttribute("aria-labelledby", uid + "-t");
    const inputsHtml = cfg.inputs.map((c) =>
      `<div class="sim-row"><label for="${uid}-${c.id}">${esc(c.label)}</label>` +
      `<output class="sim-val" for="${uid}-${c.id}" id="${uid}-${c.id}-o">${esc(c.fmt(c.v))}</output></div>` +
      `<input class="sim-range" type="range" id="${uid}-${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.v}">`
    ).join("");
    root.innerHTML =
      `<div class="wrap"><header class="sim-head"><p class="k">Simulateur</p><h2 id="${uid}-t">${esc(cfg.titre)}</h2><p class="sim-intro">${esc(cfg.intro)}</p></header>` +
      `<div class="sim-body"><div class="sim-inputs">${inputsHtml}</div>` +
      `<div class="sim-results" aria-live="polite" aria-label="Estimations"><div class="sim-grid"></div>` +
      (cfg.cmp ? `<p class="sim-cmp">${esc(cfg.cmp)}</p>` : "") +
      `<p class="sim-note">${esc(cfg.note)}</p></div></div>` +
      `<div class="sim-actions"><button type="button" class="btn btn-line sim-reset">Réinitialiser</button>` +
      `<a class="btn btn-acc sim-cta" href="${cfg.cta.href}">${esc(cfg.cta.label)} <span class="ar">→</span></a></div></div>`;

    const grid = root.querySelector(".sim-grid");
    const read = () => {
      const x = {};
      cfg.inputs.forEach((c) => { x[c.id] = Number(root.querySelector("#" + uid + "-" + c.id).value); });
      return x;
    };
    const render = () => {
      const x = read();
      cfg.inputs.forEach((c) => { root.querySelector("#" + uid + "-" + c.id + "-o").textContent = c.fmt(x[c.id]); });
      cfg.inputs.forEach((c) => { const el = root.querySelector("#" + uid + "-" + c.id); el.style.setProperty("--p", ((x[c.id] - c.min) / (c.max - c.min) * 100) + "%"); });
      grid.innerHTML = cfg.results(x).map((r) =>
        `<article class="sim-card"><p class="sim-l">${esc(r.l)}</p><p class="sim-n">${esc(r.v)}</p><p class="sim-u">${esc(r.u)}</p></article>`
      ).join("");
    };
    root.querySelectorAll(".sim-range").forEach((i) => i.addEventListener("input", render));
    root.querySelector(".sim-reset").addEventListener("click", () => {
      cfg.inputs.forEach((c) => { root.querySelector("#" + uid + "-" + c.id).value = c.v; });
      render();
    });
    render();
  }

  document.querySelectorAll("[data-sim]").forEach((el) => build(el, el.dataset.sim));
})();

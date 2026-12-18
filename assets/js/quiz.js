/* Diagnostics : questions une par une, profil, ressources, plan d'action débloqué par le formulaire */
(() => {
  const el = document.getElementById("quiz-data");
  if (!el) return;
  const Q = JSON.parse(el.textContent);
  const T = window.TB || {};
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const root = document.getElementById("quiz");
  const KEY = "tb_diag_" + Q.id;
  let i = 0, answers = [];

  const params = new URLSearchParams(location.search);
  const fromLink = params.get("p");

  function intro() {
    root.innerHTML = `
      <div class="qz-card qz-intro">
        <p class="k acc">Diagnostic gratuit · ${Q.questions.length} questions · 2 min</p>
        <h1 class="qz-h">${esc(Q.titre)}</h1>
        <p class="lead mt-s">${esc(Q.intro)}</p>
        <button class="btn btn-ink mt" type="button" id="qz-go">Commencer <span class="ar" aria-hidden="true">→</span></button>
        ${Q.note ? `<p class="small mt">${esc(Q.note)}</p>` : ""}
      </div>`;
    document.getElementById("qz-go").addEventListener("click", () => { i = 0; answers = []; question(); });
  }

  function question() {
    const q = Q.questions[i];
    const pct = Math.round((i / Q.questions.length) * 100);
    root.innerHTML = `
      <div class="qz-card">
        <div class="qz-top"><button class="qz-back" type="button" ${i ? "" : "hidden"} aria-label="Question précédente">← Retour</button><span class="small">${i + 1} / ${Q.questions.length}</span></div>
        <div class="qz-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
        <h2 class="qz-q" tabindex="-1">${esc(q.q)}</h2>
        <div class="qz-opts">${q.o.map((o, k) => `<button class="qz-opt" type="button" data-k="${k}"${answers[i] === k ? ' aria-pressed="true"' : ""}><span>${esc(o.t)}</span></button>`).join("")}</div>
      </div>`;
    root.querySelector(".qz-q").focus({ preventScroll: true });
    root.querySelectorAll(".qz-opt").forEach((b) => b.addEventListener("click", () => {
      answers[i] = +b.dataset.k;
      b.setAttribute("aria-pressed", "true");
      setTimeout(() => { i++; i < Q.questions.length ? question() : result(); }, 160);
    }));
    const back = root.querySelector(".qz-back");
    back && back.addEventListener("click", () => { i--; question(); });
    root.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  function compute() {
    if (Q.mode === "bilan") {
      const sum = {}, max = {};
      Q.questions.forEach((q, n) => { sum[q.d] = (sum[q.d] || 0) + (answers[n] || 0); max[q.d] = (max[q.d] || 0) + 3; });
      // Pas de pourcentage ni de classement pour la foi : l'orientation spirituelle ne se mesure pas (voir diagnostic Ecclésia).
      const scores = Object.keys(sum).filter((d) => d !== "foi").map((d) => ({ d, pct: Math.round((sum[d] / max[d]) * 100) }));
      const low = scores.slice().sort((a, b) => a.pct - b.pct)[0];
      return { key: low.d, scores, extra: [] };
    }
    const pts = {}; Object.keys(Q.profils).forEach((k) => (pts[k] = 0));
    const extra = [];
    Q.questions.forEach((q, n) => {
      const o = q.o[answers[n]]; if (!o) return;
      Object.entries(o.p || {}).forEach(([k, v]) => (pts[k] += v));
      (o.add || []).forEach((r) => extra.push(r));
    });
    let key = Object.keys(Q.profils)[0];
    Object.keys(Q.profils).forEach((k) => { if (pts[k] > pts[key]) key = k; });
    return { key, extra };
  }

  function card(r) {
    const tag = r.gratuit ? `<span class="qz-tag free">${r.bientot ? "Gratuit · bientôt" : "Gratuit"}</span>` : (r.prix ? `<span class="qz-tag">${esc(r.prix)}</span>` : "");
    const attrs = r.lead ? ` data-lead="${esc(r.lead)}" data-titre="M'écrire" data-kicker="Contact" data-texte="Une question, une situation à m'expliquer ? Je te réponds moi-même." data-bouton="Envoyer "` : "";
    return `<a class="qz-reco" href="${esc(r.href)}"${attrs}><span class="qz-type">${esc(r.type)}</span><b>${esc(r.titre)}</b>${tag}<span class="ar" aria-hidden="true">→</span></a>`;
  }

  function result(forced) {
    let res = forced ? { key: forced, extra: [], scores: null } : compute();
    const P = Q.profils[res.key];
    if (!P) { intro(); return; }
    const unlocked = !!forced || localStorage.getItem(KEY) === res.key;
    const seen = new Set();
    const recos = [...res.extra, ...P.reco].filter((r) => (seen.has(r.href) ? false : seen.add(r.href)));
    const free = recos.filter((r) => r.gratuit || r.page), paid = recos.filter((r) => !r.gratuit && !r.page);
    const bars = res.scores ? `<div class="qz-bars">${res.scores.map((s) => `<div class="qz-row${s.d === res.key ? " low" : ""}"><span>${esc(Q.labels[s.d])}</span><div class="qz-track"><i style="width:${Math.max(s.pct, 4)}%"></i></div><b>${s.pct}%</b></div>`).join("")}</div>` : "";
    root.innerHTML = `
      <div class="qz-card qz-res">
        <p class="k acc">Ton résultat</p>
        <h2 class="qz-h">${esc(P.nom)}</h2>
        <p class="lead mt-s">${esc(P.texte)}</p>
        ${bars}
      </div>
      <div class="qz-card qz-plan${unlocked ? " open" : ""}" id="qz-plan">
        <p class="k acc">Ton plan d'action en 3 étapes</p>
        <ol class="qz-steps">${P.plan.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
        <div class="qz-gate">
          <h3>Débloque ton plan d'action</h3>
          <p class="small mt-s">Je te l'affiche ici et je te l'envoie par e-mail, avec ton profil, pour que tu le gardes.</p>
          <form class="form mt-s" novalidate>
            <div class="field"><label for="q-prenom">Prénom</label><input class="inp" id="q-prenom" name="prenom" autocomplete="given-name" required maxlength="60"></div>
            <div class="field"><label for="q-email">E-mail</label><input class="inp" id="q-email" name="email" type="email" autocomplete="email" inputmode="email" required maxlength="160"></div>
            <div class="field"><label for="q-tel">Téléphone (facultatif)</label><input class="inp" id="q-tel" name="telephone" type="tel" autocomplete="tel" inputmode="tel" maxlength="30" placeholder="06 12 34 56 78"></div>
            <div class="hp" aria-hidden="true"><label>Site <input name="site" tabindex="-1" autocomplete="off"></label></div>
            <label class="cb"><input type="checkbox" name="consent_email"><span>J'accepte de recevoir les e-mails de Thomas : conseils et offres. Désinscription en un clic.</span></label>
            <label class="cb"><input type="checkbox" name="consent_tel"><span>J'accepte d'être contacté par téléphone ou WhatsApp.</span></label>
            <p class="err" role="alert" aria-live="polite"></p>
            <button class="btn btn-ink btn-wide" type="submit">Voir mon plan d'action <span class="ar" aria-hidden="true">→</span></button>
            <p class="small">Tes réponses et tes données restent chez moi, jamais revendues. <a href="${esc(Q.base)}confidentialite/">Confidentialité</a></p>
          </form>
        </div>
      </div>
      ${free.length ? `<div class="qz-card"><p class="k acc">Pour commencer, gratuitement</p><div class="qz-recos">${free.map(card).join("")}</div></div>` : ""}
      ${paid.length ? `<div class="qz-card"><p class="k acc">Pour aller plus loin</p><div class="qz-recos">${paid.map(card).join("")}</div><a class="btn btn-line mt" href="${esc(Q.base)}boutique/">Voir toute la boutique <span class="ar" aria-hidden="true">→</span></a></div>` : ""}
      <div class="qz-end">
        <button class="btn btn-line" type="button" id="qz-again">Refaire le test</button>
        <a class="btn btn-line" href="${esc(Q.base)}diagnostic/">Les autres diagnostics</a>
        <a class="btn btn-ink" href="${esc(T.calendly || "#")}" target="_blank" rel="noopener">Un appel de 15 min avec moi <span class="ar" aria-hidden="true">→</span></a>
      </div>`;
    document.getElementById("qz-again").addEventListener("click", () => { history.replaceState(null, "", location.pathname); intro(); });
    root.querySelectorAll("[data-lead]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); window.TBopen && TBopen({ slug: b.dataset.lead, titre: b.dataset.titre, kicker: b.dataset.kicker, texte: b.dataset.texte, bouton: b.dataset.bouton }); }));
    if (!unlocked) gate(res, P);
    root.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  function gate(res, P) {
    const form = root.querySelector(".qz-gate form"), err = form.querySelector(".err"), btn = form.querySelector("button[type=submit]");
    try { const id = JSON.parse(localStorage.getItem("tb_id") || "null"); if (id) { form.prenom.value = id.prenom || ""; form.email.value = id.email || ""; } } catch (x) {}
    form.addEventListener("submit", async (e) => {
      e.preventDefault(); err.textContent = "";
      const fd = new FormData(form);
      const resume = Q.mode === "bilan"
        ? res.scores.map((s) => Q.labels[s.d] + " " + s.pct + "%").join(", ")
        : Q.questions.map((q, n) => (q.o[answers[n]] || {}).t).join(" | ");
      const body = {
        prenom: (fd.get("prenom") || "").trim(), email: (fd.get("email") || "").trim(), telephone: (fd.get("telephone") || "").trim(),
        site: fd.get("site") || "", consent_email: fd.get("consent_email") === "on", consent_tel: fd.get("consent_tel") === "on",
        ressource: "diag-" + Q.id + "-" + res.key, source: "diagnostic-" + Q.id,
        message: ("Diagnostic « " + Q.titre + " » · Profil : " + P.nom + " · " + resume).slice(0, 1000),
      };
      if (!body.prenom) { err.textContent = "Ton prénom est manquant."; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) { err.textContent = "Vérifie ton adresse e-mail."; return; }
      if (body.telephone && body.telephone.replace(/[^\d]/g, "").length < 9) { err.textContent = "Vérifie ton numéro de téléphone ou laisse le champ vide."; return; }
      btn.disabled = true; btn.firstChild.textContent = "Envoi… ";
      try {
        const r = await fetch(T.supabaseUrl + "/functions/v1/site-lead", { method: "POST", headers: { "content-type": "application/json", apikey: T.supabaseKey }, body: JSON.stringify(body) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok || !d.ok) throw new Error(d.error || "Envoi impossible. Réessaie dans un instant.");
        try { localStorage.setItem(KEY, res.key); localStorage.setItem("tb_id", JSON.stringify({ prenom: body.prenom, email: body.email })); } catch (x) {}
        const plan = document.getElementById("qz-plan");
        plan.classList.add("open");
        plan.insertAdjacentHTML("afterbegin", `<p class="qz-ok">C'est noté, ${esc(body.prenom)}. Ton plan est aussi dans ta boîte mail.</p>`);
        plan.scrollIntoView({ block: "start", behavior: "smooth" });
      } catch (x) {
        err.textContent = x.message;
      } finally { btn.disabled = false; btn.firstChild.textContent = "Voir mon plan d'action "; }
    });
  }

  if (fromLink && Q.profils[fromLink]) result(fromLink); else intro();
})();

/* Thomas Boulet · comportements communs (menu, animations, prix, formulaires) */
(() => {
  document.documentElement.classList.remove("no-js");
  const T = window.TB || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  window.TBesc = esc;

  /* Source du visiteur (bio Instagram, ManyChat…) gardée pour la session */
  try {
    const q = new URLSearchParams(location.search);
    const src = q.get("src") || q.get("utm_source");
    if (src) sessionStorage.setItem("tb_src", src.slice(0, 60));
  } catch (e) {}
  const source = () => { try { return sessionStorage.getItem("tb_src") || document.body.dataset.src || document.body.dataset.page || "site"; } catch (e) { return "site"; } };

  /* Menu */
  const nav = $(".nav"), burger = $(".burger"), drawer = $(".drawer");
  addEventListener("scroll", () => nav && nav.classList.toggle("sc", scrollY > 8), { passive: true });
  if (burger && drawer) {
    const set = (o) => { drawer.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); document.body.classList.toggle("lock", o); burger.firstChild.textContent = o ? "Fermer" : "Menu"; };
    burger.addEventListener("click", () => set(!drawer.classList.contains("open")));
    $$("a", drawer).forEach((a) => a.addEventListener("click", () => set(false)));
    addEventListener("keydown", (e) => e.key === "Escape" && set(false));
  }

  /* Apparition douce */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }) : null;
  $$(".rv").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  /* Prix et statuts lus dans config.js (TB.produits) */
  const P = T.produits || {};
  const eur = (n) => Number(n).toLocaleString("fr-FR", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " €";
  // data-prix="id" : « 79 € TTC », « Gratuit » ou « Tarif à confirmer » (prix null)
  const prixTxt = (id) => {
    const p = P[id]; if (!p) return null;
    if (p.prix === 0) return "Gratuit";
    if (p.prix == null) return "Tarif à confirmer";
    if (p.statut !== "vente") return "Tarif communiqué à l'ouverture";
    return eur(p.prix);
  };
  $$("[data-prix]").forEach((el) => { const t = prixTxt(el.dataset.prix); if (t) el.textContent = t; });
  if (P.app) $$("[data-app-prix]").forEach((el) => { el.textContent = eur(P.app.prixMois); });
  // Libellé de statut lisible : <span data-statut-txt="id"></span>
  $$("[data-statut-txt]").forEach((el) => { const p = P[el.dataset.statutTxt]; el.textContent = (p && T.statuts[p.statut]) || T.statuts.preparation; });
  // Preuves clients masquées tant que l'autorisation écrite n'est pas confirmée
  if (!(T.preuves && T.preuves.clients)) $$("[data-preuve]").forEach((el) => { el.hidden = true; });
  // VSL : l'emplacement n'apparaît que si l'URL de la vidéo est renseignée dans config.js
  $$("[data-vsl]").forEach((el) => { const u = (T.vsl || {})[el.dataset.vsl]; if (u) { const v = el.querySelector("video"); if (v) v.src = u; el.hidden = false; } else el.hidden = true; });
  // data-statut="id:statut" : n'affiche l'élément que si le produit est à ce statut
  $$("[data-statut]").forEach((el) => { const [id, v] = el.dataset.statut.split(":"); el.hidden = ((P[id] && P[id].statut) || "preparation") !== v; });

  /* Liens configurables : data-lien="calendly" | "app" | "instagram.principal" (aucun lien de paiement ici) */
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), T);
  $$("[data-lien]").forEach((a) => {
    const u = get(a.dataset.lien);
    if (u) { a.href = u; if (/^https?:/.test(u)) { a.target = "_blank"; a.rel = "noopener"; } }
  });

  /* Formulaire : modale commune (ressource gratuite, liste d'attente, contact) */
  const modal = $("#lead");
  if (!modal) return;
  const form = $("form", modal), okBox = $(".ok", modal), err = $(".err", modal), btn = $("button[type=submit]", modal);
  // Une ressource gratuite ne doit pas être conditionnée à la collecte du téléphone.
  const telInput = form.elements.telephone;
  if (telInput) { telInput.required = true; const label = form.querySelector('label[for="f-tel"]'); if (label) label.textContent = "Téléphone (obligatoire)"; }
  let current = null, opener = null;

  window.TBopen = (item) => {
    current = item; opener = document.activeElement;
    // Lecture immédiate indépendante du formulaire. Un lien externe utilise HTTPS.
    const direct = modal.querySelector('.direct-resource') || document.createElement('a');
    direct.className='btn btn-line btn-wide mt-s direct-resource';
    direct.textContent='Lire sans inscription';
    direct.target='_blank'; direct.rel='noopener noreferrer';
    if (!direct.isConnected) form.before(direct);
    let valid='';
    try {const url=new URL(item.lien||'',location.href); if(item.lien && (url.origin===location.origin || url.protocol==='https:'))valid=url.href;}catch{}
    direct.hidden=!valid;if(valid)direct.href=valid;else direct.removeAttribute('href');
    $(".m-k", modal).textContent = item.kicker || "Gratuit";
    $(".m-t", modal).textContent = item.titre;
    $(".m-p", modal).textContent = item.texte || "Tu peux lire la ressource sans inscription. Le formulaire de suivi est facultatif.";
    btn.firstChild.textContent = item.bouton || "Recevoir maintenant ";
    $(".msg-f", modal).hidden = item.slug !== "contact";
    form.hidden = false; okBox.hidden = true; err.textContent = "";
    modal.classList.add("open"); document.body.classList.add("lock");
    setTimeout(() => (direct.hidden ? $("#f-prenom") : direct).focus(), 60);
  };
  const close = () => { modal.classList.remove("open"); document.body.classList.remove("lock"); opener && opener.focus && opener.focus(); };
  $$("[data-close]", modal).forEach((b) => b.addEventListener("click", close));
  modal.addEventListener("click", (e) => e.target === modal && close());
  addEventListener("keydown", (e) => e.key === "Escape" && modal.classList.contains("open") && close());

  $$("[data-lead]").forEach((b) => b.addEventListener("click", (e) => {
    e.preventDefault();
    TBopen({ slug: b.dataset.lead, titre: b.dataset.titre || b.textContent.trim(), kicker: b.dataset.kicker, texte: b.dataset.texte, bouton: b.dataset.bouton, lien: b.dataset.doc || "" });
  }));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    err.textContent = "";
    const fd = new FormData(form);
    const body = {
      prenom: (fd.get("prenom") || "").trim(), email: (fd.get("email") || "").trim(), telephone: (fd.get("telephone") || "").trim(),
      message: (fd.get("message") || "").trim(), site: fd.get("site") || "",
      consent_email: fd.get("consent_email") === "on", consent_tel: fd.get("consent_tel") === "on",
      ressource: current.slug, source: source(),
    };

    if (!body.prenom) { err.textContent = "Ton prénom est manquant."; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) { err.textContent = "Vérifie ton adresse e-mail."; return; }
    if (!body.telephone || body.telephone.replace(/[^\d]/g, "").length < 9) { err.textContent = "Renseigne un numéro de téléphone valide."; return; }
    const hasLink = !!current.lien;
    let win = null;
    if (hasLink) { try { win = window.open("", "_blank"); } catch (x) {} }
    btn.disabled = true; btn.firstChild.textContent = "Envoi… ";
    try {
      const r = await fetch(T.supabaseUrl + "/functions/v1/site-lead", { method: "POST", headers: { "content-type": "application/json", apikey: T.supabaseKey }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.error || "Envoi impossible. Réessaie dans un instant.");
      const lien = d.lien || current.lien;
      if (win && lien) { win.location.href = lien; } else if (win) { win.close(); }
      form.hidden = true; okBox.hidden = false;
      $(".ok-t", okBox).textContent = lien ? "C'est prêt, " + body.prenom + "." : "C'est noté, " + body.prenom + ".";
      $(".ok-p", okBox).textContent = lien ? "Ta demande a été enregistrée. Tu peux aussi ouvrir la ressource ici." : (current.slug === "contact" ? "Ton message est bien arrivé. Je te réponds vite." : "Ta demande a été enregistrée.");
      const a = $(".ok-a", okBox); a.hidden = !lien; if (lien) a.href = lien;
      try { localStorage.setItem("tb_id", JSON.stringify({ prenom: body.prenom, email: body.email })); } catch (x) {}
    } catch (x) {
      if (win) win.close();
      err.textContent = x.message;
    } finally { btn.disabled = false; btn.firstChild.textContent = current.bouton || "Recevoir maintenant "; }
  });

  /* Pré-remplit prénom et e-mail pour un visiteur qui revient */
  try { const id = JSON.parse(localStorage.getItem("tb_id") || "null"); if (id) { $("#f-prenom").value = id.prenom || ""; $("#f-email").value = id.email || ""; } } catch (x) {}
})();

/* Barre de progression de lecture : suit le défilement réel (pages qui contiennent .read-progress). */
(function () {
  const bar = document.querySelector(".read-progress");
  if (!bar) return;
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.setProperty("--rp", p.toFixed(4));
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update);
  update();
})();

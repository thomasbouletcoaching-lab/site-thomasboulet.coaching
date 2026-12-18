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

  /* Prix et statuts lus dans config.js */
  const O = T.offres || {};
  const eur = (n) => (n == null ? "" : Number(n).toLocaleString("fr-FR", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " €");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const fondateurActif = () => { const c = O.coaching; if (!c || !c.finFondateur) return false; const [y, m, d] = c.finFondateur.split("-").map(Number); return today <= new Date(y, m - 1, d); };
  const vals = {
    "coaching.actuel": () => eur(fondateurActif() ? O.coaching.prixFondateur : O.coaching.prix),
    "coaching.normal": () => eur(O.coaching.prix),
    "coaching.fondateur": () => eur(O.coaching.prixFondateur),
    "coaching.mensuel": () => eur(Math.ceil(((fondateurActif() ? O.coaching.prixFondateur : O.coaching.prix) / O.coaching.versements) * 100) / 100),
    "coaching.versements": () => String(O.coaching.versements),
    "coaching.fin": () => new Date(O.coaching.finFondateur + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }),
    "app.prix": () => eur(O.app.prixMois),
    "app.essai": () => String(O.app.essaiJours),
    "ecclesia.prix": () => eur(O.ecclesia.prix),
  };
  $$("[data-prix]").forEach((el) => { const f = vals[el.dataset.prix]; try { if (f) el.textContent = f(); } catch (e) {} });
  $$("[data-fondateur]").forEach((el) => { el.hidden = (el.dataset.fondateur === "oui") !== fondateurActif(); });
  $$("[data-statut]").forEach((el) => { const [k, v] = el.dataset.statut.split(":"); el.hidden = ((O[k] && O[k].statut) || "bientot") !== v; });

  /* Liens configurables : data-lien="calendly" | "app" | "offres.coaching.stripe1x" | "instagram.principal" */
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), T);
  $$("[data-lien]").forEach((a) => {
    let key = a.dataset.lien;
    if (/^offres\.coaching\.stripe[14]x$/.test(key) && !fondateurActif()) key += "Normal";
    const u = get(key);
    if (u) { a.href = u; if (/^https?:/.test(u)) { a.target = "_blank"; a.rel = "noopener"; } }
    else if (a.dataset.lien.includes("stripe")) { a.href = T.calendly; a.target = "_blank"; a.rel = "noopener"; a.dataset.fallback = "calendly"; }
  });

  /* Formulaire : modale commune (ressource gratuite, liste d'attente, contact) */
  const modal = $("#lead");
  if (!modal) return;
  const form = $("form", modal), okBox = $(".ok", modal), err = $(".err", modal), btn = $("button[type=submit]", modal);
  // Une ressource gratuite ne doit pas être conditionnée à la collecte du téléphone.
  const telInput = form.elements.telephone;
  if (telInput) { telInput.required = false; const label = form.querySelector('label[for="f-tel"]'); if (label) label.textContent = "Téléphone (facultatif)"; }
  let current = null, opener = null;

  window.TBopen = (item) => {
    current = item; opener = document.activeElement;
    $(".m-k", modal).textContent = item.kicker || "Gratuit";
    $(".m-t", modal).textContent = item.titre;
    $(".m-p", modal).textContent = item.texte || "Indique ton prénom et ton e-mail. Tu y as accès tout de suite, et je te l'envoie aussi par e-mail.";
    btn.firstChild.textContent = item.bouton || "Recevoir maintenant ";
    $(".msg-f", modal).hidden = item.slug !== "contact";
    form.hidden = false; okBox.hidden = true; err.textContent = "";
    modal.classList.add("open"); document.body.classList.add("lock");
    setTimeout(() => $("#f-prenom").focus(), 60);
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
    if (body.telephone && body.telephone.replace(/[^\d]/g, "").length < 9) { err.textContent = "Vérifie ton numéro de téléphone ou laisse le champ vide."; return; }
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
      $(".ok-p", okBox).textContent = lien ? "Ta ressource s'ouvre dans un nouvel onglet. Je te l'ai aussi envoyée par e-mail." : (current.slug === "contact" ? "Ton message est bien arrivé. Je te réponds vite." : "Tu seras parmi les premiers prévenus.");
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

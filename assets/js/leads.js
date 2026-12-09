/* Mes leads : connexion Supabase, liste filtrable, appel / WhatsApp / e-mail, statut et notes */
{
  const T = window.TB;
  const sb = supabase.createClient(T.supabaseUrl, T.supabaseKey);
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const COL = { coaching: "#E66A28", ecclesia: "#B8642E", piano: "#4B2E45", general: "#9A968F" };
  const STAT = { a_contacter: "À contacter", contacte: "Contacté", client: "Client", pas_interesse: "Pas intéressé" };
  let rows = [];

  const dateFr = (iso) => new Date(iso).toLocaleString("fr-FR", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const digits = (t) => (t || "").replace(/[^\d]/g, "");
  const localDay = (d) => { const x = new Date(d); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };

  async function show() {
    const { data: { session } } = await sb.auth.getSession();
    $("login").hidden = !!session; $("app").hidden = !session; $("out").hidden = !session;
    if (session) load();
  }

  $("lform").addEventListener("submit", async (e) => {
    e.preventDefault(); $("lerr").textContent = "";
    const { error } = await sb.auth.signInWithPassword({ email: $("le").value.trim(), password: $("lp").value });
    if (error) { $("lerr").textContent = "Connexion refusée. Vérifie l'e-mail et le mot de passe."; return; }
    show();
  });
  $("magic").addEventListener("click", async () => {
    const email = $("le").value.trim(); $("lerr").textContent = "";
    if (!email) { $("lerr").textContent = "Indique ton e-mail d'abord."; return; }
    const { error } = await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: location.href.split("#")[0] } });
    $("lerr").textContent = error ? "Envoi impossible pour cette adresse." : "Lien envoyé. Ouvre-le depuis cet appareil.";
  });
  $("out").addEventListener("click", async () => { await sb.auth.signOut(); show(); });
  $("reload").addEventListener("click", load);

  async function load() {
    $("nb").textContent = "Chargement…";
    const { data, error } = await sb.from("site_leads").select("*").order("created_at", { ascending: false }).limit(2000);
    if (error) { $("nb").textContent = "Accès refusé. Ce compte n'est pas le compte coach."; $("list").innerHTML = ""; return; }
    rows = data || [];
    const res = [...new Map(rows.filter((r) => r.ressource).map((r) => [r.ressource, r.ressource_titre || r.ressource])).entries()];
    const cur = $("fr").value;
    $("fr").innerHTML = '<option value="">Toutes les ressources</option>' + res.map(([k, t]) => `<option value="${esc(k)}"${k === cur ? " selected" : ""}>${esc(t)}</option>`).join("");
    render();
  }

  function filtered() {
    const q = $("fq").value.trim().toLowerCase(), u = $("fu").value, r = $("fr").value, s = $("fs").value, d1 = $("fd1").value, d2 = $("fd2").value;
    return rows.filter((x) => (!u || x.univers === u) && (!r || x.ressource === r) && (!s || x.statut === s)
      && (!d1 || localDay(x.created_at) >= d1) && (!d2 || localDay(x.created_at) <= d2)
      && (!q || [x.prenom, x.email, x.telephone, x.notes].join(" ").toLowerCase().includes(q)));
  }

  function render() {
    const list = filtered();
    const c = (k) => rows.filter((x) => x.statut === k).length;
    const week = rows.filter((x) => Date.now() - new Date(x.created_at) < 7 * 864e5).length;
    $("stats").innerHTML = [["Cette semaine", week], ["À contacter", c("a_contacter")], ["Contactés", c("contacte")], ["Clients", c("client")]]
      .map(([l, n]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");
    $("nb").textContent = list.length + " contact" + (list.length > 1 ? "s" : "");
    $("list").innerHTML = list.map((x) => {
      const tel = x.telephone, wa = digits(tel);
      const msg = encodeURIComponent(`Salut ${x.prenom}, c'est Thomas. Tu as téléchargé « ${x.ressource_titre || "ma ressource"} ». Tu as pu la lire ?`);
      const telOk = tel && x.consent_tel;
      return `<article class="lc st-${x.statut}" style="--c:${COL[x.univers] || "#ccc"}" data-id="${x.id}">
        <h3>${esc(x.prenom)}</h3>
        <p class="m">${esc(x.email)}${tel ? " · " + esc(tel) : ""}</p>
        <p class="m">${dateFr(x.created_at)}${x.source ? " · via " + esc(x.source) : ""}</p>
        <p class="r"><span class="tagc">${esc(x.univers)}</span>${esc(x.ressource_titre || "")}</p>
        <p class="m">${x.consent_email ? "Accepte les e-mails" : "Livraison seule"} · ${x.consent_tel ? "Accepte d'être appelé" : "Pas d'appel"}${x.brevo_ok ? "" : " · pas encore dans Brevo"}</p>
        <div class="acts">
          <a href="${telOk ? "tel:" + esc(tel) : "#"}" aria-disabled="${!telOk}">Appeler</a>
          <a href="${telOk ? "https://wa.me/" + wa + "?text=" + msg : "#"}" target="_blank" rel="noopener" aria-disabled="${!telOk}">WhatsApp</a>
          <a href="mailto:${esc(x.email)}?subject=${encodeURIComponent(x.ressource_titre || "Ta ressource")}">E-mail</a>
        </div>
        <div class="row">
          <select class="sel st" aria-label="Statut">${Object.entries(STAT).map(([k, l]) => `<option value="${k}"${k === x.statut ? " selected" : ""}>${l}</option>`).join("")}</select>
          <textarea class="inp nt" placeholder="Notes (appel, objectif, prochaine relance…)" aria-label="Notes">${esc(x.notes || "")}</textarea>
          <span class="saved"></span>
        </div>
      </article>`;
    }).join("") || '<p class="empty">Aucun contact pour ces filtres.</p>';
  }

  async function save(card, patch) {
    const id = card.dataset.id, s = card.querySelector(".saved");
    s.textContent = "Enregistrement…";
    const { error } = await sb.from("site_leads").update(patch).eq("id", id);
    s.textContent = error ? "Erreur, réessaie." : "Enregistré";
    if (!error) Object.assign(rows.find((r) => r.id === id), patch);
    setTimeout(() => (s.textContent = ""), 1800);
  }
  const timers = {};
  $("list").addEventListener("change", (e) => {
    const card = e.target.closest(".lc"); if (!card) return;
    if (e.target.classList.contains("st")) {
      const v = e.target.value; card.className = "lc st-" + v;
      save(card, { statut: v, ...(v !== "a_contacter" ? { contacte_le: new Date().toISOString() } : {}) });
    }
  });
  $("list").addEventListener("input", (e) => {
    if (!e.target.classList.contains("nt")) return;
    const card = e.target.closest(".lc"), id = card.dataset.id;
    clearTimeout(timers[id]); timers[id] = setTimeout(() => save(card, { notes: e.target.value.slice(0, 4000) }), 700);
  });
  ["fq", "fu", "fr", "fs", "fd1", "fd2"].forEach((id) => $(id).addEventListener(id === "fq" ? "input" : "change", render));

  $("csv").addEventListener("click", () => {
    const cols = ["created_at", "prenom", "email", "telephone", "univers", "ressource_titre", "offre", "source", "consent_email", "consent_tel", "statut", "notes"];
    const q = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
    const csv = "﻿" + cols.join(";") + "\n" + filtered().map((r) => cols.map((c) => q(r[c])).join(";")).join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "leads.csv"; a.click();
  });

  sb.auth.onAuthStateChange(() => show());
  show();
}

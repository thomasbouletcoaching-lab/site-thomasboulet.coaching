// Edge Function « site-lead » : reçoit le formulaire du site central,
// enregistre le contact dans site_leads, puis l'ajoute dans Brevo et envoie la ressource.
// La clé Brevo reste ici, côté serveur (secret BREVO_API_KEY).
import { createClient } from "jsr:@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const BREVO_KEY = Deno.env.get("BREVO_API_KEY") ?? "";
const SENDER_EMAIL = Deno.env.get("BREVO_SENDER_EMAIL") ?? "thomasboulet.coaching@gmail.com";
const SENDER_NAME = Deno.env.get("BREVO_SENDER_NAME") ?? "Thomas Boulet";
// Les listes « Site · CYCLE », « Site · ESSAI »… et les attributs Brevo sont créés tout seuls au premier besoin.
const ORIGINS = (Deno.env.get("SITE_ORIGINS") ?? "*").split(",").map((s) => s.trim());

const db = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });
type Item = { univers: string; domaine: string; titre: string; offre: string; lien: string };

function cors(origin: string | null) {
  const allow = ORIGINS.includes("*") ? "*" : (origin && ORIGINS.includes(origin) ? origin : ORIGINS[0]);
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Vary": "Origin",
  };
}
const json = (body: unknown, status: number, origin: string | null) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(origin), "Content-Type": "application/json" } });

const clean = (v: unknown, max: number) => String(v ?? "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, max);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

function phoneE164(raw: string): string | null {
  let p = raw.replace(/[^\d+]/g, "");
  if (!p) return null;
  if (p.startsWith("00")) p = "+" + p.slice(2);
  if (p.startsWith("0") && p.length === 10) p = "+33" + p.slice(1);
  if (!p.startsWith("+")) p = "+" + p;
  return /^\+\d{8,15}$/.test(p) ? p : null;
}

function mail(prenom: string, item: { univers: string; titre: string; lien: string }) {
  const ecc = item.univers === "ecclesia";
  const accent = ecc ? "#B8642E" : item.univers === "piano" ? "#4B2E45" : "#E66A28";
  const intro = item.lien
    ? `Voici ta ressource, comme promis. Prends 10 minutes au calme pour la lire, et commence par une seule chose.`
    : `C'est noté : tu fais partie des premiers prévenus. Je t'écris dès que c'est prêt, pas avant.`;
  const sign = ecc ? "Thomas<br><span style=\"color:#5B544A\">Ecclesia</span>" : "Thomas Boulet<br><span style=\"color:#5B544A\">Coach diplômé STAPS</span>";
  const btn = item.lien
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0"><tr><td style="background:#1B1915;border-radius:6px;padding:14px 26px"><a href="${item.lien}" style="color:#F4EEE3;text-decoration:none;font-weight:600;font-family:Arial,Helvetica,sans-serif;font-size:16px;white-space:nowrap">Ouvrir la ressource</a></td></tr></table>`
    : "";
  return `<!doctype html><html><body style="margin:0;background:#F4EEE3;font-family:Helvetica,Arial,sans-serif;color:#1B1915">
<div style="max-width:560px;margin:0 auto;padding:36px 24px">
<p style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:${accent};margin:0 0 18px">${esc(item.titre)}</p>
<p style="font-size:17px;line-height:1.6">Salut ${esc(prenom)},</p>
<p style="font-size:17px;line-height:1.6">${intro}</p>
${btn}
<p style="font-size:17px;line-height:1.6">Si une question te bloque, réponds simplement à cet e-mail. Je lis tout.</p>
<p style="font-size:17px;line-height:1.6;margin-top:28px">${sign}</p>
<p style="font-size:12px;color:#8A8275;margin-top:40px;border-top:1px solid #D9CEBC;padding-top:14px">Tu reçois cet e-mail parce que tu as demandé cette ressource sur le site de Thomas Boulet.</p>
</div></body></html>`;
}

async function brevo(path: string, body?: unknown, method = "POST", ok409 = false) {
  const r = await fetch("https://api.brevo.com/v3" + path, {
    method,
    headers: { "api-key": BREVO_KEY, "content-type": "application/json", accept: "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (r.ok || r.status === 204) { const t = await r.text(); return t ? JSON.parse(t) : {}; }
  const t = await r.text();
  if (ok409 && (r.status === 409 || /already exist|unique/i.test(t))) return {};
  throw new Error(`Brevo ${path} ${r.status} ${t}`);
}

// Préparation unique : attributs de contact et dossier « Site central »
let setup: Promise<number> | null = null;
function ensureSetup(): Promise<number> {
  if (!setup) setup = (async () => {
    for (const a of ["PRENOM", "UNIVERS", "RESSOURCE", "OFFRE", "WHATSAPP"]) {
      await brevo(`/contacts/attributes/normal/${a}`, { type: "text" }, "POST", true).catch(() => {});
    }
    const f = await brevo("/contacts/folders?limit=50&offset=0", undefined, "GET");
    const found = (f.folders || []).find((x: { name: string }) => x.name === "Site central");
    if (found) return found.id;
    const c = await brevo("/contacts/folders", { name: "Site central" });
    return c.id;
  })().catch((e) => { setup = null; throw e; });
  return setup;
}

// Identifiant de la liste « Site · OFFRE » (créée si besoin, gardée dans site_brevo_lists)
async function listId(offre: string): Promise<number | null> {
  if (!offre) return null;
  const { data } = await db.from("site_brevo_lists").select("list_id").eq("offre", offre).maybeSingle();
  if (data) return data.list_id;
  const folderId = await ensureSetup();
  const c = await brevo("/contacts/lists", { name: `Site · ${offre}`, folderId });
  await db.from("site_brevo_lists").upsert({ offre, list_id: c.id });
  return c.id;
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (req.method !== "POST") return json({ error: "Méthode non autorisée" }, 405, origin);

  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return json({ error: "Requête invalide" }, 400, origin); }

  // Piège à robots : champ caché qui doit rester vide.
  if (clean(b.site, 50)) return json({ ok: true }, 200, origin);

  const prenom = clean(b.prenom, 60);
  const email = clean(b.email, 160).toLowerCase();
  const telRaw = clean(b.telephone, 30);
  const slug = clean(b.ressource, 40).toLowerCase();
  const source = clean(b.source, 60) || null;
  const consentEmail = b.consent_email === true;
  const consentTel = b.consent_tel === true;
  const message = clean(b.message, 1000);

  if (!prenom) return json({ error: "Ton prénom est manquant." }, 400, origin);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ error: "Ton adresse e-mail ne semble pas valide." }, 400, origin);
  const { data: item } = await db.from("site_catalogue").select("univers,domaine,titre,offre,lien").eq("slug", slug).eq("actif", true).maybeSingle<Item>();
  if (!item) return json({ error: "Ressource inconnue." }, 400, origin);
  // Le téléphone est validé s'il est fourni ; il n'est utilisé
  // que si la personne a explicitement accepté un contact téléphonique.
  const telephone = telRaw ? phoneE164(telRaw) : null;
  if (telRaw && !telephone) return json({ error: "Ton numéro de téléphone ne semble pas valide." }, 400, origin);
  // Formulaires de collecte (contact, listes d'attente) : téléphone obligatoire. Les ressources gratuites restent en accès direct.
  const collecte = slug === "contact" || slug.startsWith("attente-");
  if (collecte && !telephone) return json({ error: "Ton numéro de téléphone est requis pour cette demande." }, 400, origin);
  // Les variantes de profil TEMPLE servent uniquement à choisir la ressource à livrer.
  // Elles ne doivent pas devenir des données de profil dans le CRM.
  const resourceSlug = slug.startsWith("diag-temple-") ? "diag-temple" : slug;

  // Limite simple : 6 envois par adresse et par heure.
  const since = new Date(Date.now() - 3600_000).toISOString();
  const { count } = await db.from("site_leads").select("id", { count: "exact", head: true }).eq("email", email).gte("created_at", since);
  if ((count ?? 0) >= 6) return json({ error: "Trop de demandes. Réessaie dans une heure." }, 429, origin);

  const consentTexte = [
    consentEmail ? "E-mail : j'accepte de recevoir les e-mails de Thomas Boulet (désinscription en un clic)." : "E-mail : livraison de la ressource uniquement.",
    consentTel && telephone ? "Téléphone : j'accepte d'être contacté par téléphone ou WhatsApp." : "Téléphone : non.",
  ].join(" ");

  const { data: row, error } = await db.from("site_leads").insert({
    prenom, email, telephone: consentTel ? (telephone ?? "") : "", univers: item.univers, domaine: item.domaine, ressource: resourceSlug,
    ressource_titre: resourceSlug === "diag-temple" ? "Ton Bilan TEMPLE" : item.titre, offre: item.offre, source,
    consent_email: consentEmail, consent_tel: consentTel && !!telephone, consent_texte: consentTexte,
    // Les diagnostics et tests ne sont jamais recopiés dans le CRM.
    // Seul le message explicitement saisi via le formulaire de contact est conservé.
    notes: slug === "contact" ? (message || null) : null,
  }).select("id").single();
  if (error) { console.error(error); return json({ error: "Enregistrement impossible. Réessaie." }, 500, origin); }

  let brevoOk = false;
  if (BREVO_KEY) {
    // 1. La ressource part d'abord, quoi qu'il arrive ensuite.
    if (slug !== "contact") {
      try {
        await brevo("/smtp/email", {
          sender: { name: SENDER_NAME, email: SENDER_EMAIL },
          to: [{ email, name: prenom }],
          replyTo: { email: SENDER_EMAIL, name: SENDER_NAME },
          subject: item.lien ? `${prenom}, ta ressource : ${item.titre}` : `${prenom}, c'est noté pour « ${item.titre} »`,
          htmlContent: mail(prenom, item),
          tags: ["site", resourceSlug],
        });
        brevoOk = true;
      } catch (e) { console.error(String(e)); }
    }
    // 2. Le contact est ajouté ou mis à jour (dans les listes seulement s'il a accepté les e-mails).
    try {
      await ensureSetup();
      const listIds = consentEmail ? (await Promise.all(["ALL", item.offre].map(listId))).filter((n): n is number => Number.isInteger(n)) : [];
      const attributes: Record<string, unknown> = { PRENOM: prenom, UNIVERS: item.univers, RESSOURCE: resourceSlug, OFFRE: item.offre };
      if (consentTel && telephone) attributes.WHATSAPP = telephone;
      try { await brevo("/contacts", { email, attributes: consentTel && telephone ? { ...attributes, SMS: telephone } : attributes, listIds, updateEnabled: true }); }
      catch { await brevo("/contacts", { email, attributes, listIds, updateEnabled: true }); } // numéro déjà utilisé par un autre contact
      if (slug === "contact") brevoOk = true;
    } catch (e) { console.error(String(e)); brevoOk = false; }
    await db.from("site_leads").update({ brevo_ok: brevoOk }).eq("id", row.id);
  }

  return json({ ok: true, lien: item.lien || null, titre: item.titre }, 200, origin);
});

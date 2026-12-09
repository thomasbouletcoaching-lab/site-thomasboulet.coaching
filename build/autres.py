"""Boutique, remerciement, pages « liens » (bio Instagram), pages légales, 404."""
from lib import head, nav, foot, img, page, catalogue

CAT = {c["slug"]: c for c in catalogue()}

def boutique():
    p = "../"
    h = head(p, "Boutique · Thomas Boulet", "Formations, défis, e-books et accompagnement : toutes les offres de Thomas Boulet, coaching, Ecclesia et piano.", "boutique", og="og-accueil")
    h += nav(p, "boutique")
    h += '''
<section class="sec-tight" style="padding-bottom:16px"><div class="wrap">
  <p class="k">Boutique</p>
  <h1 class="mt-s" style="font-size:clamp(40px,7vw,72px);max-width:15ch">Tout ce que je propose, au même endroit.</h1>
  <p class="lead mt">Des prix bas, sans pression. Si l'argent t'empêche d'avancer sur Ecclesia, écris-moi : on trouvera une solution.</p>
</div></section>
<section class="sec" style="padding-top:28px"><div class="wrap">
  <div class="chips" role="group" aria-label="Univers" style="margin-bottom:24px">
    <button class="chip" type="button" data-f="tout" aria-pressed="true">Tout</button>
    <button class="chip" type="button" data-f="coaching" aria-pressed="false">Coaching</button>
    <button class="chip" type="button" data-f="ecclesia" aria-pressed="false">Ecclesia</button>
    <button class="chip" type="button" data-f="piano" aria-pressed="false">Piano</button>
  </div>
  <div class="rgrid" id="shop"></div>
  <p class="small mt-l">Paiement sécurisé par Stripe. Conditions dans les <a href="../cgv/">CGV</a>.</p>
</div></section>
'''
    js = '''<script>
{
  const T = window.TB, esc = window.TBesc, grid = document.getElementById("shop");
  const BG = { coaching: ["#13233D", "#FFFFFF", "#E66A28"], ecclesia: ["#F1DCC4", "#1B1915", "#B8642E"], piano: ["#4B2E45", "#FFFFFF", "#D9C6E8"] };
  let f = "tout";
  function card(p) {
    const [bg, ink, acc] = BG[p.univers] || BG.ecclesia;
    let btn;
    if (p.statut === "ouvert" && p.page) btn = `<a class="btn btn-ink" href="../${esc(p.page)}">Découvrir <span class="ar">→</span></a>`;
    else if (p.statut === "ouvert" && p.lienExterne) btn = `<a class="btn btn-ink" href="${esc(T[p.lienExterne] || "#")}" target="_blank" rel="noopener">Essayer <span class="ar">→</span></a>`;
    else if (p.statut === "ouvert" && p.stripe) btn = `<a class="btn btn-ink" href="${esc(p.stripe)}">Acheter <span class="ar">→</span></a>`;
    else btn = `<button type="button" class="btn btn-line" data-w="${esc(p.attente || "attente-boutique")}" data-t="${esc(p.titre)}">Bientôt : me prévenir</button>`;
    return `<article class="prod" style="--c-bg:${bg};--c-ink:${ink}">
      <div class="cv"><span class="u" style="color:${acc}">${esc(p.type)}</span><span class="t">${esc(p.titre)}</span><span class="u" style="opacity:.75">Thomas Boulet</span></div>
      <div class="bd"><p class="pr">${esc(p.prix || (p.statut === "ouvert" ? "" : "Bientôt"))}</p><p>${esc(p.texte)}</p>${btn}</div></article>`;
  }
  function render() {
    document.querySelectorAll("[data-f]").forEach((c) => c.setAttribute("aria-pressed", c.dataset.f === f));
    grid.innerHTML = T.boutique.filter((p) => f === "tout" || p.univers === f).map(card).join("");
  }
  document.querySelectorAll("[data-f]").forEach((c) => c.addEventListener("click", () => { f = c.dataset.f; render(); }));
  grid.addEventListener("click", (e) => { const b = e.target.closest("[data-w]"); if (b) TBopen({ slug: b.dataset.w, titre: b.dataset.t, kicker: "Liste d'attente", texte: "Je te préviens dès que c'est disponible.", bouton: "Me prévenir " }); });
  render();
}
</script>
'''
    h += foot(p, scripts=js)
    page("boutique/index.html", h)


def merci():
    p = "../"
    h = head(p, "Merci · Thomas Boulet", "Merci pour ta confiance.", "merci", robots="noindex,nofollow")
    h += nav(p, "merci")
    h += '''
<section class="sec"><div class="wrap" style="max-width:720px">
  <p class="k">Paiement reçu</p>
  <h1 class="mt-s" style="font-size:clamp(40px,7vw,68px)" id="mt">Merci pour ta confiance.</h1>
  <div class="prose mt" id="mx">
    <p>Ton paiement est bien passé. Tu reçois le reçu de Stripe par e-mail.</p>
  </div>
  <div class="ctas" id="mb"></div>
  <p class="small mt-l">Un souci ? Écris-moi à <a href="mailto:thomasboulet.coaching@gmail.com">thomasboulet.coaching@gmail.com</a>.</p>
</div></section>
'''
    js = '''<script>
{
  const T = window.TB, esc = window.TBesc, q = new URLSearchParams(location.search);
  const offre = q.get("offre"), prod = (T.boutique || []).find((x) => x.id === q.get("produit"));
  const mx = document.getElementById("mx"), mb = document.getElementById("mb");
  if (offre === "coaching") {
    document.getElementById("mt").textContent = "Bienvenue dans le cycle.";
    mx.innerHTML = "<p>Ton paiement est bien passé. Prochaine étape : on fixe ton Bilan de structure. Réserve un créneau maintenant, ou attends mon message sous 48 heures (hors dimanche).</p><p>Prépare tes créneaux réels de la semaine, ton matériel et tes douleurs éventuelles. C'est la base de ton plan.</p>";
    mb.innerHTML = `<a class="btn btn-ink" href="${esc(T.calendly)}" target="_blank" rel="noopener">Réserver mon Bilan <span class="ar">→</span></a>`;
  } else if (prod && prod.fichier) {
    mx.innerHTML = `<p>Ton achat : <strong>${esc(prod.titre)}</strong>. Télécharge-le maintenant et garde-le précieusement.</p>`;
    mb.innerHTML = `<a class="btn btn-ink" href="${esc(prod.fichier)}" target="_blank" rel="noopener">Télécharger <span class="ar">→</span></a>`;
  }
}
</script>
'''
    h += foot(p, scripts=js)
    page("merci/index.html", h)


LINKS_CSS = '''<style>
.lk{max-width:480px;margin:0 auto;padding:28px 18px 48px}
.lk .me{display:flex;align-items:center;gap:14px}
.lk .me img{width:76px;height:76px;border-radius:50%;object-fit:cover;object-position:50% 20%;border:3px solid var(--card)}
.lk h1{font-size:28px;line-height:1.1}
.lk .bio{margin-top:14px;color:var(--ink-2);font-size:16px}
.lk .bs{display:grid;gap:10px;margin-top:22px}
.lk .b{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px;padding:14px 18px;border-radius:16px;background:var(--card);border:1.5px solid var(--line);text-decoration:none;font:600 17px/1.25 var(--sans);transition:transform .15s}
.lk .b:active{transform:scale(.98)}
.lk .b small{display:block;font-weight:400;font-size:13px;color:var(--ink-2);margin-top:3px}
.lk .b.main{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.lk .b.main small{color:#CFC8BC}
.lk .b.acc{background:var(--accent);color:#fff;border-color:var(--accent)}
.lk .b.acc small{color:rgba(255,255,255,.85)}
.lk h2{font:600 12px/1 var(--sans);letter-spacing:.16em;text-transform:uppercase;color:var(--ink-2);margin:26px 0 2px}
.lk footer{margin-top:30px;text-align:center;font-size:13px;color:var(--ink-2)}
</style>
'''

def b(href, t, s="", cls="", attrs=""):
    sm = f"<small>{s}</small>" if s else ""
    return f'<a class="b {cls}" href="{href}"{attrs}><span>{t}{sm}</span><span aria-hidden="true">→</span></a>'

def res_b(p, slug, src, cls=""):
    c = CAT[slug]
    return b(f'{p}ressources/?r={slug}&src={src}', c["titre"], "Gratuit · " + c["domaine"], cls,
             f' data-lead="{slug}" data-doc="{c["lien"]}" data-titre="{c["titre"]}"')

def liens_page(slug, title, photo, u, bio, body, src):
    p = "../"
    h = head(p, title, "Tous les liens de Thomas Boulet.", slug, u=u, robots="noindex,follow", extra=LINKS_CSS)
    h += f'''<main id="contenu"><div class="lk">
 <div class="me">{img(p,photo,"Thomas Boulet",cls="",eager=True,sizes="76px")}<div><h1>Thomas Boulet</h1><p class="small">{bio}</p></div></div>
 {body}
 <footer><a href="{p}?src={src}">Le site</a> · <a href="{p}mentions-legales/">Mentions légales</a> · <a href="{p}confidentialite/">Confidentialité</a></footer>
</div></main>
'''
    h += foot(p).split("</main>", 1)[1].split("</footer>", 1)[1]  # garde la modale et les scripts, pas le pied de page
    h = h.replace('<body data-page="', f'<body data-src="{src}" data-page="')
    page(f"{slug}/index.html", h)

def liens():
    p = "../"
    liens_page("liens", "Thomas Boulet · liens", "coach-bras-croises", "ecclesia",
      "Coach STAPS, mari, papa. Corps, âme et esprit.",
      f'''<p class="bio">Choisis ce qui te parle. Tout est gratuit sauf ce qui est marqué.</p>
 <div class="bs">
  {b(p+"ressources/?src=bio", "Les 20 ressources gratuites", "Sport, foi, mariage, discipline, budget", "main")}
  {b(p+"ecclesia/?src=bio", "Ecclesia : l'académie des hommes", "Identité, liberté, mariage, mission", "acc")}
  {b("#", "Rencontrer Jésus : être prévenu", "La formation gratuite arrive", "", ' data-lead="attente-jesus" data-titre="Rencontrer Jésus" data-kicker="Liste d\'attente" data-texte="Je te préviens dès que la formation gratuite est en ligne." data-bouton="Me prévenir "')}
 </div>
 <h2>Pour ton corps</h2>
 <div class="bs">
  {b(p+"coaching/?src=bio", "Coaching 12 semaines", "Pour les 30-45 ans qui ont déjà abandonné")}
  {b("#", "Appel découverte de 15 min", "Gratuit, sans engagement", "", ' data-lien="calendly"')}
  {b("#", "App TB my Coach : 14 jours offerts", "", "", ' data-lien="app"')}
 </div>
 <h2>Pour ton âme</h2>
 <div class="bs">
  {b(p+"piano/?src=bio", "Piano à l'oreille pour la louange", "Liste d'attente")}
  {b(p+"boutique/?src=bio", "La boutique")}
  {b("#", "M'écrire", "Je réponds moi-même", "", ' data-lead="contact" data-titre="M\'écrire" data-kicker="Contact" data-texte="Raconte-moi où tu en es." data-bouton="Envoyer "')}
 </div>''', "bio")

    liens_page("liens-muscu", "Thomas Boulet · coaching", "coach-curl", "coaching",
      "Coach diplômé STAPS · Basic-Fit Paris 19e et en ligne.",
      f'''<p class="bio">52 kg à 14 ans, 92 kg aujourd'hui. J'aide les hommes de 30 à 45 ans à tenir enfin.</p>
 <div class="bs">
  {b("#", "Réserver mon appel de 15 min", "Gratuit, sans engagement", "main", ' data-lien="calendly"')}
  {b(p+"coaching/?src=bio-muscu", "Coaching 12 semaines", "3 séances par semaine, sans régime", "acc")}
  {b("#", "App TB my Coach : 14 jours offerts", "", "", ' data-lien="app"')}
 </div>
 <h2>Gratuit</h2>
 <div class="bs">
  {res_b(p,"dos","bio-muscu")}
  {res_b(p,"stagne","bio-muscu")}
  {res_b(p,"25min","bio-muscu")}
  {res_b(p,"ventre","bio-muscu")}
  {b(p+"ressources/?u=coaching&src=bio-muscu", "Toutes les ressources coaching", "12 guides gratuits")}
 </div>''', "bio-muscu")

    liens_page("liens-piano", "Thomas Boulet · piano", "piano-nord-face", "piano",
      "Piano à l'oreille, pour la louange.",
      f'''<p class="bio">J'ai appris seul, sur YouTube. Aujourd'hui je conduis la louange. Je te montre le chemin, sans partition.</p>
 <div class="bs">
  {b("#", "Formation piano : liste d'attente", "Sois prévenu à l'ouverture", "acc", ' data-lead="attente-piano" data-titre="Formation piano à l\'oreille" data-kicker="Liste d\'attente" data-texte="Je te préviens dès l\'ouverture, avant tout le monde." data-bouton="Me prévenir "')}
  {b(p+"piano/?src=bio-piano", "La méthode", "L'oreille d'abord, la théorie ensuite")}
  {b(p+"ecclesia/?src=bio-piano", "Ecclesia : l'académie des hommes")}
  {b("#", "Le compte principal", "", "", ' data-lien="instagram.principal"')}
 </div>''', "bio-piano")


def legal(slug, title, html):
    p = "../"
    h = head(p, title + " · Thomas Boulet", title + " du site de Thomas Boulet.", slug, robots="noindex,follow")
    h += nav(p, slug)
    h += f'<section class="sec"><div class="wrap legal">{html}</div></section>'
    h += foot(p)
    page(f"{slug}/index.html", h)

ADR = "[ADRESSE DE DOMICILIATION À COMPLÉTER]"

def legaux():
    legal("mentions-legales", "Mentions légales", f'''
<p class="k">Dernière mise à jour : 9 décembre 2026</p>
<h1 class="mt-s">Mentions légales</h1>
<h2>Éditeur du site</h2>
<p>Thomas Boulet, entrepreneur individuel (micro-entreprise)<br>Nom commercial : Thomas Boulet Coaching<br>SIRET : 932 127 962 00011 · Code APE : 96.09Z<br>Adresse : {ADR}<br>E-mail : <a href="mailto:thomasboulet.coaching@gmail.com">thomasboulet.coaching@gmail.com</a><br>TVA non applicable, article 293 B du Code général des impôts.</p>
<p>Directeur de la publication : Thomas Boulet.</p>
<h2>Hébergement</h2>
<p>Site : GitHub Pages, GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.<br>Base de données des contacts : Supabase Inc., serveurs situés à Paris (Union européenne).</p>
<h2>Propriété intellectuelle</h2>
<p>Les textes, photos, ressources et formations de ce site appartiennent à Thomas Boulet. Toute reproduction sans accord écrit est interdite. Les versets bibliques sont cités dans la traduction Louis Segond 1910, du domaine public.</p>
<h2>Santé</h2>
<p>Les contenus sportifs et nutritionnels sont des repères généraux. Ils ne remplacent pas l'avis d'un médecin. Consulte un professionnel de santé avant de reprendre une activité physique, surtout en cas de douleur, de traitement ou de problème cardiaque.</p>
<h2>Accompagnement spirituel</h2>
<p>Thomas Boulet n'est ni thérapeute, ni médecin, ni psychologue. Ecclesia ne remplace ni un suivi médical ou psychologique, ni une église locale.</p>
''')
    legal("confidentialite", "Politique de confidentialité", '''
<p class="k">Dernière mise à jour : 9 décembre 2026</p>
<h1 class="mt-s">Politique de confidentialité</h1>
<p>Je respecte ta vie privée. Je collecte peu de données, je ne les vends jamais et je ne fais aucun suivi publicitaire sur ce site.</p>
<h2>Qui est responsable ?</h2>
<p>Thomas Boulet, entrepreneur individuel, SIRET 932 127 962 00011, joignable à <a href="mailto:thomasboulet.coaching@gmail.com">thomasboulet.coaching@gmail.com</a>.</p>
<h2>Quelles données, pour quoi faire ?</h2>
<table>
<tr><th>Données</th><th>Pourquoi</th><th>Base légale</th></tr>
<tr><td>Prénom, e-mail, ressource demandée</td><td>T'envoyer la ressource ou te prévenir d'une ouverture</td><td>Ta demande (mesures précontractuelles)</td></tr>
<tr><td>E-mail, prénom</td><td>T'envoyer des conseils et des offres, si tu as coché la case</td><td>Ton consentement</td></tr>
<tr><td>Numéro de téléphone</td><td>Te rappeler ou t'écrire sur WhatsApp, seulement si tu as coché la case dédiée</td><td>Ton consentement</td></tr>
<tr><td>Source de la visite (par exemple « bio Instagram »)</td><td>Savoir quels contenus aident le plus</td><td>Intérêt légitime</td></tr>
<tr><td>Données de paiement</td><td>Traiter ta commande. Je ne vois jamais ta carte : Stripe s'en charge</td><td>Exécution du contrat</td></tr>
</table>
<h2>Qui y a accès ?</h2>
<p>Moi seul, et mes prestataires techniques, qui agissent sur mes instructions :</p>
<ul>
<li>Supabase (stockage des contacts, serveurs à Paris) ;</li>
<li>Brevo (envoi des e-mails, société française, serveurs dans l'Union européenne) ;</li>
<li>Stripe (paiements) ;</li>
<li>GitHub Pages (hébergement du site, États-Unis, encadré par les clauses contractuelles types de la Commission européenne).</li>
</ul>
<h2>Combien de temps ?</h2>
<p>Trois ans après notre dernier échange, puis les données sont supprimées. Les factures sont gardées dix ans, comme l'exige la loi.</p>
<h2>Tes droits</h2>
<p>Tu peux à tout moment consulter, corriger, supprimer tes données, t'opposer à leur utilisation ou retirer ton consentement. Chaque e-mail contient un lien de désinscription. Pour le reste, écris-moi : je réponds sous un mois. Si tu n'es pas satisfait, tu peux saisir la CNIL (cnil.fr).</p>
<h2>Cookies</h2>
<p>Ce site n'utilise aucun cookie publicitaire ni outil de mesure d'audience. Ton navigateur garde seulement ton prénom et ton e-mail après une demande, pour t'éviter de les retaper. Tu peux l'effacer depuis les réglages de ton navigateur. Les polices de caractères sont hébergées sur le site lui-même.</p>
''')
    legal("cgv", "Conditions générales de vente", '''
<p class="k">Dernière mise à jour : 9 décembre 2026</p>
<h1 class="mt-s">Conditions générales de vente</h1>
<h2>1. Vendeur</h2>
<p>Thomas Boulet, entrepreneur individuel, SIRET 932 127 962 00011. Contact : thomasboulet.coaching@gmail.com. Les présentes conditions s'appliquent à toute commande passée depuis ce site.</p>
<h2>2. Offres</h2>
<p><strong>Coaching 12 semaines</strong> : accompagnement sportif en ligne pendant 12 semaines (bilan, feuille de route, séances dans l'application TB my Coach, ajustement hebdomadaire, check-in WhatsApp, un bilan visio par mois). Les séances en salle ne sont pas comprises.</p>
<p><strong>Application TB my Coach Premium</strong> : abonnement mensuel, avec un essai gratuit dont la durée est indiquée sur le site. Résiliable à tout moment depuis l'application ; la résiliation prend effet à la fin de la période payée.</p>
<p><strong>Formations, défis et produits numériques</strong> (Ecclesia, e-books, piano) : contenus en ligne ou téléchargeables, décrits sur leur page.</p>
<h2>3. Prix et paiement</h2>
<p>Les prix sont indiqués en euros, toutes taxes comprises. TVA non applicable, article 293 B du CGI. Le paiement se fait par carte via Stripe. Le paiement en plusieurs fois prend la forme de mensualités prélevées automatiquement, qui s'arrêtent d'elles-mêmes après la dernière échéance. Un tarif fondateur peut être limité en nombre de places et dans le temps.</p>
<h2>4. Droit de rétractation</h2>
<p>Tu disposes de 14 jours après ta commande pour te rétracter, en m'écrivant par e-mail.</p>
<ul>
<li><strong>Coaching</strong> : si tu demandes que le coaching commence avant la fin de ce délai et que tu te rétractes ensuite, tu paies seulement la part déjà réalisée, au prorata des semaines commencées.</li>
<li><strong>Contenus numériques</strong> (e-books, formations) : en accédant au contenu avant la fin du délai, avec ton accord exprès, tu renonces à ton droit de rétractation.</li>
</ul>
<p>Le remboursement est fait sous 14 jours, par le même moyen de paiement.</p>
<h2>5. Santé et responsabilité</h2>
<p>Tu confirmes être apte à la pratique sportive et je te recommande un avis médical avant de commencer. Les résultats dépendent de ta régularité, de ton sommeil et de ta santé : aucun résultat n'est garanti. Je ne remplace pas un médecin, un kinésithérapeute ni un thérapeute.</p>
<h2>6. Propriété intellectuelle</h2>
<p>Les programmes, formations et e-books sont réservés à ton usage personnel. Tu ne peux ni les revendre ni les partager.</p>
<h2>7. Données personnelles</h2>
<p>Voir la <a href="../confidentialite/">politique de confidentialité</a>.</p>
<h2>8. Litiges et médiation</h2>
<p>En cas de désaccord, écris-moi d'abord : on cherche une solution ensemble. Tu peux aussi recourir gratuitement au médiateur de la consommation : [NOM ET SITE DU MÉDIATEUR À COMPLÉTER]. Le droit français s'applique.</p>
''')


def p404():
    page("404.html", """<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page introuvable · Thomas Boulet</title><meta name="robots" content="noindex">
<style>body{margin:0;min-height:100svh;display:grid;place-items:center;background:#F4EEE3;color:#1B1915;font:17px/1.6 Georgia,serif;text-align:center;padding:24px}h1{font-weight:400;font-size:clamp(34px,6vw,56px);line-height:1.1;margin:10px 0}a{display:inline-block;margin:8px;padding:14px 22px;border-radius:999px;background:#1B1915;color:#F4EEE3;text-decoration:none;font:600 15px system-ui,sans-serif}</style></head>
<body><main><p style="font:600 12px system-ui;letter-spacing:.16em;text-transform:uppercase;color:#5B544A">Erreur 404</p><h1>Cette page n'existe pas.</h1><p>Elle a peut-être changé d'adresse.</p><a id="h" href="/">Retour à l'accueil</a></main>
<script>var b=location.pathname.indexOf('/site-thomasboulet.coaching/')===0?'/site-thomasboulet.coaching/':'/';document.getElementById('h').href=b;</script></body></html>""")


if __name__ == "__main__":
    boutique(); merci(); liens(); legaux(); p404()
    print("ok")

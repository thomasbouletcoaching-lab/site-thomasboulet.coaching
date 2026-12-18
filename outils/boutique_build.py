# -*- coding: utf-8 -*-
"""Génère /boutique/index.html et une page de vente par produit (/boutique/<id>/index.html).
Lancer depuis la racine du dépôt : python3 outils/boutique_build.py"""
import html, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from boutique_produits import P, DOMAINES, CHARTE, FICHIERS
import json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/"
TPL = open(os.path.join(ROOT, "outils", "boutique_gabarit.html")).read()
BYID = {p["id"]: p for p in P}
e = lambda s: html.escape(s, quote=True)

TYPE_ICON = {"E-book": "¶", "Google Sheet": "▦", "Template Notion": "◧", "Programme": "◆", "Défi 40 jours": "40", "Formation": "▶", "Accompagnement": "✦", "Application": "◉", "Pack": "❒"}

POOL = {
    "foi": ["profil-soleil", "scene-chemise", "enseigne", "guitare-louange", "chant-piano", "guitare-rue"],
    "liberte": ["profil-soleil", "souleve-terre", "abdos-2022", "pouce-terrasse"],
    "amour": ["mariage-pont", "mariage-marches", "couple", "demande", "diana-enceinte", "papa-torse"],
    "corps": ["dips-lestes", "souleve-terre", "tractions-lestees", "dips-bebe", "coaching-squat", "equilibre-halteres", "coach-curl", "halteres-sourire", "salle-marche", "coaching-developpe"],
    "finances": ["courses-1", "courses-2", "coach-bras-croises", "profil-debardeur"],
    "piano": ["piano-scene", "piano-nord-face", "piano-groupe", "piano-debuts", "guitare-studio", "chant-piano", "piano-ado"],
}
# photo choisie à la main pour chaque produit (sinon : tirage dans POOL)
IMG = {
 "rencontrer-jesus":"profil-soleil","formation-ecclesia":"enseigne","fraternite-ecclesia":"ami-terrasse",
 "coaching-12-semaines":"coaching-squat","app-tb-my-coach":"coach-bras-croises",
 "preparer-son-mariage":"demande-surprise","preparer-le-mariage-a-deux":"demande-bague","restaurer-son-mariage":"couple",
 "apprendre-le-piano":"piano-scene","defi-relation-avec-dieu":"chant-piano","defi-liberte":"dos-plage","defi-corps":"dips-lestes",
 "defi-mariage":"demande-silhouette","defi-mission":"evang-rue-1",
 "planificateur-budgetaire":"courses-2","mon-budget-selon-la-bible":"courses-1","calculateur-1rm":"coaching-developpe",
 "tableau-habitudes-90-jours":"coach-bras-croises","ma-journee-d-homme-de-dieu":"profil-debardeur",
 "se-construire-4-semaines":"pompes-chambre","tracker-entrainement-alimentation":"coach-curl","cycle-base-12-semaines":"souleve-halteres",
 "blocs-4-6-semaines":"equilibre-halteres","cycles-16-semaines":"apres-miroir","athlete-hybride-annuel":"halteres-sourire",
 "sbd-mastery":"souleve-terre","programme-sur-mesure":"coach-dos","plans-alimentaires":"salle-marche",
 "sept-jours-corps-esprit":"halteres-sourire","trente-jours-de-purete":"mariage-lune","suis-je-pret":"demande-famille",
 "le-pere-present":"dips-bebe","revenir":"espagne-priere","budget-homme-qui-batit":"courses-1","jean-21-jours":"scene-chemise",
 "partager-l-evangile":"evang-rue-2","trouver-tes-dons":"guitare-louange","se-preparer-a-rencontrer-sa-femme":"mariage-pont",
 "quatre-accords":"piano-nord-face","bible-en-un-an":"scene-chemise","bien-debuter-musculation":"curl-ado",
 "calcule-tes-besoins":"equilibre-halteres","plan-anti-rechute":"pouce-terrasse","partenaire-redevabilite":"ami-pelouse",
 "ecrans-et-dopamine":"profil-debardeur","trente-jours-de-priere":"espagne-priere","jeune-guide-pratique":"profil-soleil",
 "lire-la-bible":"scene-chemise","nutrition-simple":"coach-curl","routine-du-matin":"profil-debardeur",
 "cinquante-repas-proteines":"halteres-sourire","cinquante-questions-fiancailles":"mariage-marches",
 "trente-jours-aimer-ta-femme":"mariage-voile","celibat-salle-d-attente":"profil-soleil","ecrire-ton-temoignage":"mariage-micro",
 "donner-generosite":"coach-bras-croises","batir-pour-l-eternite":"mariage-lune","vanite-ou-eternite":"dos-vestiaire",
 "cent-versets":"enseigne","progressions-accords-louange":"piano-groupe","grilles-20-cantiques":"chant-piano",
 "guide-complet-musculation":"salle-marche","nutrition-du-sportif":"coaching-developpe","jouer-a-l-oreille":"piano-maison",
 "bibliotheque-homme-de-dieu":"scene-chemise",
}
_seen = {}
def photo(p):
    if p.get("img"): return p["img"]
    if p["id"] in IMG: return IMG[p["id"]]
    if p["id"] not in _seen:
        pool = POOL[p["dom"]]; k = sum(1 for v in _seen.values() if v[0] == p["dom"])
        _seen[p["id"]] = (p["dom"], pool[k % len(pool)])
    return _seen[p["id"]][1]

UP = "../../"
def cover(p, small=False, up=None):
    up = up or UP
    dom, col = DOMAINES[p["dom"]]
    cls = "pcover ph" + (" sm" if small else "")
    badge = '<span class="pc-free">Gratuit</span>' if p["gratuit"] else ""
    return (f'<div class="{cls}" style="--pc:{col}" aria-hidden="true"><img src="{up}assets/img/{photo(p)}-640.webp" alt="" loading="lazy" decoding="async">{badge}<span class="pc-ic">{TYPE_ICON.get(p["type"], "◆")}</span>'
            f'<span class="pc-ty">{e(p["type"])}</span><span class="pc-t">{e(p["titre"])}</span>'
            f'<span class="pc-a">Thomas Boulet</span></div>')

# Aucun bouton de paiement sans mode vente explicite : TB_MODE=vente python3 outils/boutique_build.py
VENTE = os.environ.get("TB_MODE") == "vente"

def status(p):
    if p["statut"] == "dispo":
        return '<span class="pstat ok">Disponible</span>' if VENTE else '<span class="pstat">En préparation</span>'
    return '<span class="pstat">Bientôt</span>'

def cta(p, up):
    k, v = p["action"]
    t = e(p["titre"])
    if k == "ressource":
        return f'<a class="btn btn-ink btn-lg" href="{up}ressources/?r={v}">Recevoir gratuitement <span class="ar">→</span></a>'
    if k == "lien" and not VENTE:
        k, v = "attente", "attente-boutique"
    if k == "lien":
        return f'<a class="btn btn-ink btn-lg" href="{v}" target="_blank" rel="noopener">Acheter maintenant <span class="ar">→</span></a>'
    if k == "page":
        url = v.replace("../../", up)
        return f'<a class="btn btn-ink btn-lg" href="{url}">Découvrir l\'offre <span class="ar">→</span></a>'
    txt = f"Laisse ton prénom et ton e-mail : je te préviens dès que « {p['titre']} » est disponible."
    return (f'<a class="btn btn-ink btn-lg" href="#" data-lead="{v}" data-titre="{t}" data-kicker="Bientôt" '
            f'data-texte="{e(txt)}" data-bouton="Me prévenir ">Être prévenu de la sortie <span class="ar">→</span></a>')

def page(title, desc, canon, body, up, current_boutique=True, extra_js=""):
    s = TPL
    s = s.replace("{{TITLE}}", e(title)).replace("{{DESC}}", e(desc)).replace("{{CANON}}", canon)
    s = s.replace("{{MAIN}}", body).replace("{{JS}}", extra_js)
    s = s.replace("{{UP}}", up)
    return s

def card(p, up):
    dom, col = DOMAINES[p["dom"]]
    return (f'<a class="pcard" href="{up}boutique/{p["id"]}/" data-dom="{p["dom"]}" data-free="{1 if p["gratuit"] else 0}" style="--pc:{col}">'
            f'{cover(p, True, up)}<div class="pcard-in"><p class="pcard-k">{e(p["type"])} · {e(dom)}</p>'
            f'<h3 class="pcard-t">{e(p["titre"])}</h3><p class="pcard-p">{e(p["promesse"])}</p>'
            f'<div class="pcard-f"><b>{e(p["prix"])}</b>{status(p)}</div></div></a>')

EBOOKS = [x for x in P if x["type"] == "E-book" and not x["gratuit"] and x["id"] != "sbd-mastery"]
VALEUR = sum(int(x["prix"].split()[0]) for x in EBOOKS)

def free_start(p):
    """Ressource gratuite du même domaine, pour commencer sans payer (effet du gratuit, petit premier pas)."""
    if p["gratuit"]:
        return None
    c = [x for x in P if x["dom"] == p["dom"] and x["gratuit"] and x["id"] != p["id"]]
    c.sort(key=lambda x: (x["statut"] != "dispo", x["type"] != "E-book"))
    return c[0] if c else None

def author(up):
    txt = ("23 ans, coach sportif diplômé STAPS, mari et papa. De 52 à 92 kg, qui a mené seul un combat de près de dix ans, "
           "musicien autodidacte. Je transmets ce que j'ai vécu, pas une théorie.")
    return ('<section class="sec-tight"><div class="wrap"><div class="pauth rv">'
            f'<img src="{up}assets/img/coach-bras-croises-640.webp" alt="Thomas Boulet" loading="lazy" decoding="async">'
            f'<div><p class="k">Écrit par</p><p class="pauth-n">Thomas Boulet</p><p class="pauth-p">{e(txt)}</p>'
            f'<a class="pil-link" style="color:var(--ink)" href="{up}mon-histoire/">Lire mon histoire</a></div></div></div></section>')

def extras(p, up):
    out = ""
    # ancrage honnête : le pack, valeur réelle = somme des prix
    if p in EBOOKS:
        pack = BYID["bibliotheque-homme-de-dieu"]
        out += (f'<section class="sec-tight"><div class="wrap"><div class="pcompare rv">'
                f'<div class="pc-opt"><p class="k">Ce guide</p><p class="pc-pr">{e(p["prix"])}</p><p>{e(p["titre"])}</p></div>'
                f'<div class="pc-opt best"><span class="pc-badge">Le plus avantageux</span><p class="k">Les {len(EBOOKS)} guides</p><p class="pc-pr">97 €</p>'
                f'<p>Celui-ci et les {len(EBOOKS)-1} autres. Valeur séparée : {VALEUR} €, soit {VALEUR-97} € d\'économie.</p>'
                f'<a class="pil-link" style="color:var(--ink)" href="{up}boutique/{pack["id"]}/">Voir la bibliothèque</a></div></div></div></section>')
    f = free_start(p)
    if f:
        out += (f'<section class="sec-tight"><div class="wrap"><div class="pfree rv"><p class="k">Pas encore prêt ?</p>'
                f'<p class="pfree-t">Commence gratuitement avec « {e(f["titre"])} ».</p>'
                f'<a class="btn btn-line" href="{up}boutique/{f["id"]}/">Découvrir la ressource gratuite <span class="ar">→</span></a></div></div></section>')
    return out

def product_page(p):
    up = "../../"
    dom, col = DOMAINES[p["dom"]]
    contenu = "".join(f'<li><i>{n:02d}</i><span>{e(c)}</span></li>' for n, c in enumerate(p["contenu"], 1))
    faq = "".join(f'<details class="pfaq"><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in p["faq"])
    if not p["gratuit"] and p["action"][0] != "ressource":
        faq += f'<details class="pfaq"><summary>Et si je n\'ai pas les moyens ?</summary><p>{e(CHARTE)} Les ventes font vivre ma famille et financent la mission.</p></details>'
    pour = ""
    if p["pour"] or p["pas_pour"]:
        pour = '<section class="sec-tight"><div class="wrap pfor">'
        if p["pour"]:
            pour += f'<div class="pfor-c yes"><p class="k">C\'est pour toi si</p><p>{e(p["pour"])}</p></div>'
        if p["pas_pour"]:
            pour += f'<div class="pfor-c no"><p class="k">Ce n\'est pas pour toi si</p><p>{e(p["pas_pour"])}</p></div>'
        pour += '</div></section>'
    res = f'<section class="sec-tight"><div class="wrap"><div class="pres rv"><p class="k">Le résultat</p><p class="pres-t">{e(p["resultat"])}</p></div></div></section>' if p["resultat"] else ""
    nxt = BYID.get(p["ensuite"])
    ens = f'<section class="sec-tight"><div class="wrap"><p class="k">Et ensuite</p><div class="pnext mt-s">{card(nxt, up)}</div></div></section>' if nxt else ""
    charte = "" if p["gratuit"] else f'<p class="pcharte">{e(CHARTE)}</p>'
    note = {"fraternite-ecclesia": "Soit 1,60 € par jour. Sans engagement.",
            "bibliotheque-homme-de-dieu": f"Valeur séparée : {VALEUR} €. Tu économises {VALEUR-97} €.",
            "formation-ecclesia": "Tarif de référence. Modalités de règlement à confirmer avant l'ouverture.",
            "coaching-12-semaines": "Paiement possible en 4 fois."}.get(p["id"], "")
    if note:
        charte = f'<p class="pnote">{e(note)}</p>' + charte
    body = f'''
<section class="phero" style="--pc:{col}"><div class="wrap phero-in">
  <div class="rv">
    <p class="pcrumb"><a href="{up}boutique/">Boutique</a> · <a href="{up}boutique/?d={p["dom"]}">{e(dom)}</a></p>
    <p class="ptype">{e(p["type"])} {status(p)}</p>
    <h1 class="ph1">{e(p["titre"])}</h1>
    <p class="lead mt">{e(p["promesse"])}</p>
    <div class="pbuy"><p class="pprice">{e(p["prix"])}</p>{cta(p, up)}</div>
    {charte}
  </div>
  <div class="phero-cov rv">{cover(p)}</div>
</div></section>
{pour}
<section class="sec-tight"><div class="wrap">
  <p class="k">Ce que tu reçois</p>
  <ol class="pinc mt-s">{contenu}</ol>
</div></section>
{res}
{f'<section class="sec-tight"><div class="wrap pfaqs"><p class="k">Questions</p>{faq}</div></div></section>' if faq else ''}
{extras(p, up)}
{author(up)}
{ens}
<section class="sec-tight"><div class="wrap"><div class="pend" style="--pc:{col}">
  <div><p class="k">{e(p["type"])}</p><h2 class="mt-s">{e(p["titre"])}</h2><p class="pprice">{e(p["prix"])}</p></div>
  <div>{cta(p, up)}</div>
</div></div></section>
'''
    return page(f'{p["titre"]} · Boutique · Thomas Boulet', p["promesse"], f'{BASE}boutique/{p["id"]}/', body, up)

PARCOURS = [
    ("Je lutte contre une habitude difficile à changer", "liberte", "trente-jours-de-purete", "plan-anti-rechute", "bibliotheque-homme-de-dieu",
     "Tu n'as pas besoin de tout acheter : commence par la lumière, puis le plan qui te donne les premières secondes."),
    ("Je veux reprendre mon corps", "corps", "sept-jours-corps-esprit", "parcours-temple", "coaching-12-semaines",
     "Une semaine pour commencer, puis le parcours qui correspond à ton niveau et à ton objectif."),
    ("Je pense au mariage, ou je veux raviver mon couple", "amour", "suis-je-pret", "trente-jours-aimer-ta-femme", "preparer-son-mariage",
     "Des questions honnêtes d'abord, un guide pour agir, puis la formation si tu veux aller loin."),
    ("Je veux une vie de prière et de Parole", "foi", "jean-21-jours", "trente-jours-de-priere", "bibliotheque-homme-de-dieu",
     "Lire, prier, puis une bibliothèque pour grandir domaine par domaine."),
    ("Je veux jouer pour la louange", "piano", "quatre-accords", "progressions-accords-louange", "apprendre-le-piano",
     "Quatre accords pour commencer dès cette semaine, puis la méthode complète."),
]

def parcours_page(up):
    blocs = ""
    for titre, dom, free, guide, aller, texte in PARCOURS:
        cols = ""
        for n, (lib, pid) in enumerate([("Gratuit pour commencer", free), ("Le guide", guide), ("Aller plus loin", aller)], 1):
            q = BYID[pid]
            cols += (f'<a class="parc-step" href="{up}boutique/{pid}/" style="--pc:{DOMAINES[q["dom"]][1]}">'
                     f'<i>{n}</i><span class="parc-lib">{e(lib)}</span><b>{e(q["titre"])}</b>'
                     f'<span class="parc-pr">{e(q["prix"])}</span></a>')
        blocs += (f'<div class="parc rv" style="--pc:{DOMAINES[dom][1]}"><p class="k">{e(titre)}</p>'
                  f'<p class="parc-t">{e(texte)}</p><div class="parc-steps">{cols}</div></div>')
    return blocs

def index_page():
    up = "../"
    chips = '<button class="chip" type="button" data-f="tout" aria-pressed="true">Tout</button>'
    chips += '<button class="chip" type="button" data-f="gratuit" aria-pressed="false">Gratuit</button>'
    chips += "".join(f'<button class="chip" type="button" data-f="{k}" aria-pressed="false">{e(v[0])}</button>' for k, v in DOMAINES.items())
    order = {"Formation": 0, "Accompagnement": 1, "Application": 2, "Défi 40 jours": 3, "Pack": 4, "Programme": 5, "Google Sheet": 6, "Template Notion": 7, "E-book": 8}
    allp = sorted(P, key=lambda p: (order.get(p["type"], 9), p["gratuit"] is False and 0 or 1))
    cards = "".join(card(p, up) for p in allp)
    START = [("Je tombe et je retombe", "trente-jours-de-purete"), ("Je me sens loin de Dieu", "revenir"), ("Je veux reprendre mon corps", "sept-jours-corps-esprit"),
             ("Je pense au mariage", "suis-je-pret"), ("Je suis papa et débordé", "le-pere-present"), ("Mes finances me stressent", "budget-homme-qui-batit")]
    starts = "".join(f'<a class="pst" href="{up}boutique/{i}/" style="--pc:{DOMAINES[BYID[i]["dom"]][1]}"><span>{e(q)}</span><b>{e(BYID[i]["titre"])}</b><i>Gratuit →</i></a>' for q, i in START)
    n = len(P); nfree = sum(p["gratuit"] for p in P)
    body = f'''
<section class="bhero"><div class="wrap">
  <p class="k">Boutique</p>
  <h1 class="bh1">Dis-moi où tu en es, je te dis par où commencer.</h1>
  <p class="lead mt" style="max-width:52ch">Chaque chemin commence par une ressource gratuite, puis un guide à petit prix. L'accompagnement n'arrive que si tu le veux.</p>
  <p class="pcharte" style="max-width:52ch">{e(CHARTE)}</p>
</div></section>
<section class="sec-tight"><div class="wrap">
  <p class="k">Commence gratuitement</p>
  <div class="pstart mt-s">{starts}</div>
</div></section>
<section class="sec-tight"><div class="wrap">
  <p class="k">Choisis ton chemin</p>
  <div class="mt-s">{parcours_page(up)}</div>
</div></section>
<section class="sec-tight"><div class="wrap">
  <div class="pprix rv">
    <div><p class="k">Gratuit</p><p>{nfree} ressources gratuites pour commencer, sans carte bancaire.</p></div>
    <div><p class="k">Guides</p><p>Entre 9 € et 27 €. Un guide suffit pour avancer.</p></div>
    <div><p class="k">Accompagnement</p><p>Quand tu veux un suivi personnel, sur candidature.</p></div>
  </div>
</div></section>
<section class="sec" style="padding-top:20px"><div class="wrap">
  <details class="shop-all">
    <summary>Voir les {n} produits, classés par domaine (gratuits et payants)</summary>
    <div class="chips" role="group" aria-label="Domaines" style="margin:24px 0">{chips}</div>
    <p class="bcount small" aria-live="polite"></p>
    <div class="pgrid" id="shop">{cards}</div>
  </details>
  <p class="small mt-l">Paiement sécurisé par Stripe. Conditions dans les <a href="../cgv/">CGV</a>.</p>
</div></section>
'''
    js = '''<script>(function(){var cs=document.querySelectorAll(".chip"),ps=document.querySelectorAll("#shop .pcard"),n=document.querySelector(".bcount");
function f(v){var c=0;cs.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.f===v)});ps.forEach(function(p){var ok=v==="tout"||(v==="gratuit"?p.dataset.free==="1":p.dataset.dom===v);p.hidden=!ok;if(ok)c++});n.textContent=c+" ressource"+(c>1?"s":"")}
cs.forEach(function(b){b.addEventListener("click",function(){f(b.dataset.f);history.replaceState(null,"",b.dataset.f==="tout"?location.pathname:"?d="+b.dataset.f)})});
var d=new URLSearchParams(location.search).get("d");if(d){var el=document.querySelector(".shop-all");if(el)el.open=true}f(d&&document.querySelector('.chip[data-f="'+d+'"]')?d:"tout")})();</script>'''
    return page("Boutique · Thomas Boulet", "Formations, défis, programmes, outils et e-books de Thomas Boulet : par où commencer selon ton besoin, et tous les produits.", f"{BASE}boutique/", body, up, extra_js=js)

def main():
    open(os.path.join(ROOT, "boutique", "index.html"), "w").write(index_page())
    for p in P:
        d = os.path.join(ROOT, "boutique", p["id"])
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, "index.html"), "w").write(product_page(p))
    # livraisons (page /merci/?produit=id)
    liv = [{"id": p["id"], "titre": p["titre"], "fichier": FICHIERS[p["id"]]} for p in P if FICHIERS.get(p["id"])]
    open(os.path.join(ROOT, "assets", "js", "livraisons.js"), "w").write(
        "/* Généré par outils/boutique_build.py : fichiers remis après paiement. */\nwindow.TB=window.TB||{};TB.boutique=(TB.boutique||[]).concat(" + json.dumps(liv, ensure_ascii=False) + ");\n")
    # plan du site
    sm = os.path.join(ROOT, "sitemap.xml")
    s = open(sm).read()
    s = re.sub(r"\s*<url><loc>[^<]*boutique/[^<]+/</loc></url>", "", s)
    add = "".join(f"\n  <url><loc>{BASE}boutique/{p['id']}/</loc></url>" for p in P)
    s = s.replace("</urlset>", add + "\n</urlset>")
    open(sm, "w").write(s)
    missing = [p["id"] + "->" + p["ensuite"] for p in P if p["ensuite"] and p["ensuite"] not in BYID]
    print(len(P), "produits ;", "liens « ensuite » manquants :", missing or "aucun")

main()

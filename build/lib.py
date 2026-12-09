"""Gabarits communs du site (en-tête, menu, pied de page, images)."""
import json, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE_URL = "https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching"  # remplacé par le domaine à la mise en ligne
VERSION = "1"

_dims = {}
def dims(name, w):
    key = (name, w)
    if key not in _dims:
        with Image.open(os.path.join(ROOT, "assets/img", f"{name}-{w}.webp")) as im:
            _dims[key] = im.size
    return _dims[key]

def img(p, name, alt, cls="cover", eager=False, sizes="(min-width:900px) 50vw, 100vw", style=""):
    w, h = dims(name, 640)
    big = os.path.exists(os.path.join(ROOT, "assets/img", f"{name}-1100.webp"))
    srcset = f' srcset="{p}assets/img/{name}-640.webp 640w, {p}assets/img/{name}-1100.webp 1100w" sizes="{sizes}"' if big else ""
    load = ' fetchpriority="high"' if eager else ' loading="lazy" decoding="async"'
    st = f' style="{style}"' if style else ""
    return f'<img class="{cls}" src="{p}assets/img/{name}-640.webp"{srcset} width="{w}" height="{h}" alt="{alt}"{load}{st}>'

NAV = [("ecclesia/", "Ecclesia", "ecclesia"), ("coaching/", "Coaching", "coaching"), ("piano/", "Piano", "piano"),
       ("ressources/", "Ressources", "ressources"), ("boutique/", "Boutique", "boutique")]

def head(p, title, desc, page, u="", og="og-accueil", robots="index,follow", extra=""):
    url = SITE_URL + "/" + ("" if page == "accueil" else page + "/")
    return f'''<!DOCTYPE html>
<html lang="fr" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="{robots}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Thomas Boulet">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE_URL}/assets/img/{og}.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F4EEE3">
<link rel="icon" href="{p}assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{p}assets/img/apple-touch-icon.png">
<link rel="preload" href="{p}assets/fonts/fraunces-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{p}assets/fonts/instrument-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{p}assets/css/site.css?v={VERSION}">
{extra}</head>
<body data-page="{page}"{f' data-u="{u}"' if u else ''}>
<a class="skip" href="#contenu">Aller au contenu</a>
'''

def nav(p, page):
    links = "".join(f'<a href="{p}{h}"{" aria-current=page" if k == page else ""}>{t}</a>' for h, t, k in NAV)
    dlinks = f'<a href="{p}">Accueil</a>' + "".join(f'<a href="{p}{h}">{t}</a>' for h, t, k in NAV)
    return f'''<header class="nav"><div class="wrap">
  <a class="logo" href="{p}">Thomas Boulet</a>
  <nav class="nav-links" aria-label="Principal">{links}</nav>
  <a class="btn btn-ink nav-cta" href="{p}ressources/">Ressources gratuites</a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="drawer">Menu</button>
</div></header>
<nav class="drawer" id="drawer" aria-label="Menu mobile">{dlinks}<a class="btn btn-ink" href="{p}ressources/">Ressources gratuites</a></nav>
<main id="contenu">
'''

MODAL = '''<div class="modal" id="lead" role="dialog" aria-modal="true" aria-labelledby="m-t">
 <div class="sheet">
  <button class="x" type="button" data-close aria-label="Fermer">×</button>
  <p class="k acc m-k">Gratuit</p>
  <h3 class="m-t" id="m-t" style="margin-top:10px;padding-right:50px">Ressource</h3>
  <p class="small m-p" style="margin-top:8px"></p>
  <form class="form" novalidate>
   <div class="field"><label for="f-prenom">Prénom</label><input class="inp" id="f-prenom" name="prenom" autocomplete="given-name" required maxlength="60"></div>
   <div class="field"><label for="f-email">E-mail</label><input class="inp" id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required maxlength="160"></div>
   <div class="field"><label for="f-tel">Téléphone <small>(facultatif)</small></label><input class="inp" id="f-tel" name="telephone" type="tel" autocomplete="tel" inputmode="tel" maxlength="30" placeholder="06 12 34 56 78"></div>
   <div class="field msg-f" hidden><label for="f-msg">Ton message</label><textarea class="inp" id="f-msg" name="message" maxlength="1000"></textarea></div>
   <div class="hp" aria-hidden="true"><label>Site <input name="site" tabindex="-1" autocomplete="off"></label></div>
   <label class="cb"><input type="checkbox" name="consent_email"><span>J'accepte de recevoir les e-mails de Thomas : conseils et offres. Je peux me désinscrire en un clic.</span></label>
   <label class="cb"><input type="checkbox" name="consent_tel"><span>J'accepte d'être contacté par téléphone ou WhatsApp.</span></label>
   <p class="err" role="alert" aria-live="polite"></p>
   <button class="btn btn-ink btn-wide" type="submit">Recevoir maintenant <span class="ar" aria-hidden="true">→</span></button>
   <p class="small">La ressource t'est envoyée même sans cocher de case. Tes données restent chez moi, jamais revendues. <a href="{p}confidentialite/">Confidentialité</a></p>
  </form>
  <div class="ok" hidden>
   <p class="k acc">Merci</p>
   <h3 class="ok-t">C'est prêt.</h3>
   <p class="ok-p small"></p>
   <a class="btn btn-ink btn-wide ok-a mt" href="#" target="_blank" rel="noopener">Ouvrir ma ressource <span class="ar">→</span></a>
   <button class="btn btn-line btn-wide mt-s" type="button" data-close>Fermer</button>
  </div>
 </div>
</div>
'''

def foot(p, scripts=""):
    return f'''</main>
<footer class="foot"><div class="wrap">
 <div>
  <a class="logo" href="{p}">Thomas Boulet</a>
  <p class="mt-s" style="max-width:34ch">Coach sportif diplômé STAPS, mari, papa. Corps, âme et esprit.</p>
 </div>
 <div class="cols">
  <div><h4>Univers</h4><a href="{p}ecclesia/">Ecclesia</a><a href="{p}coaching/">Coaching sportif</a><a href="{p}piano/">Piano</a></div>
  <div><h4>Pour toi</h4><a href="{p}ressources/">Ressources gratuites</a><a href="{p}boutique/">Boutique</a><a href="#" data-lead="contact" data-titre="M'écrire" data-kicker="Contact" data-texte="Une question, une situation à m'expliquer ? Je te réponds moi-même." data-bouton="Envoyer ">M'écrire</a></div>
  <div><h4>Suivre</h4><a href="#" data-lien="instagram.principal">Instagram</a><a href="#" data-lien="instagram.muscu">Instagram muscu</a><a href="#" data-lien="instagram.piano">Instagram piano</a></div>
 </div>
 <div class="bot"><span>© 2026 Thomas Boulet · Micro-entreprise · SIRET 932 127 962 00011</span><span><a style="display:inline" href="{p}mentions-legales/">Mentions légales</a> · <a style="display:inline" href="{p}confidentialite/">Confidentialité</a> · <a style="display:inline" href="{p}cgv/">CGV</a></span></div>
</div></footer>
{MODAL.replace("{p}", p)}<script src="{p}assets/js/config.js?v={VERSION}"></script>
<script src="{p}assets/js/site.js?v={VERSION}"></script>
{scripts}</body>
</html>
'''

def page(path, html):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(html)

def catalogue():
    with open(os.path.join(ROOT, "assets/data/ressources.json"), encoding="utf-8") as f:
        return json.load(f)

"""Génère /mon-histoire/physique/ et /mon-histoire/musique/ à partir de l'histoire complète,
et ajoute le défilement d'évolution physique + les onglets dans /mon-histoire/.
Idempotent : relancer après chaque modification de l'histoire."""
import re, os
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
P = 'mon-histoire/index.html'
s = open(P).read()
BASE = 'https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/'

def h(n):
    return Image.open(f'assets/img/{n}-640.webp').height

def img(n, alt, pre='../', pos='50% 30%', sizes='(min-width:900px) 420px, 90vw'):
    return (f'<img src="{pre}assets/img/{n}-640.webp" srcset="{pre}assets/img/{n}-640.webp 640w, {pre}assets/img/{n}-1100.webp 1100w" '
            f'sizes="{sizes}" width="640" height="{h(n)}" alt="{alt}" loading="lazy" decoding="async" style="object-position:{pos}">')

def pair(a, b, pre):
    out = '      <div class="rv sfig2">'
    for n, alt, cap in (a, b):
        out += f'<figure>{img(n, alt, pre)}' + (f'<figcaption>{cap}</figcaption>' if cap else '') + '</figure>'
    return out + '</div>\n'

# ---------- Défilement physique ----------
EVO = [
    ('serviette-14', 'Août 2017', '14 ans, tout maigre.', '50% 20%'),
    ('curl-ado', '15 ans', 'Mes deux premiers haltères.', '50% 30%'),
    ('confinement-16', 'Début 2020', '16 ans et demi, le confinement.', '50% 30%'),
    ('torse-17-2020', 'Été 2020', '17 ans.', '50% 30%'),
    ('onair-2022', '26 mai 2022', 'Premier jour en salle. 85 kg.', '50% 30%'),
    ('abdos-2022', 'Septembre 2022', '', '50% 30%'),
    ('double-biceps-2023', '2023', 'Autour de 92 kg.', '50% 30%'),
    ('salle-2024-biceps', '2024', '', '50% 30%'),
    ('piscine-2024-face', 'Août 2024', '', '50% 30%'),
    ('shoot-2024-biceps', '3 septembre 2024', '', '50% 30%'),
    ('shoot-2024-dos', '3 septembre 2024', '', '50% 30%'),
    ('nov-2025-face', 'Novembre 2025', '', '50% 30%'),
    ('avr-2026-biceps', 'Avril 2026', '', '50% 30%'),
    ('juil-2026-biceps', 'Juillet 2026', '', '50% 30%'),
]

def evo(pre, title='Mon évolution physique, en photos'):
    items = ''.join(
        f'<figure class="evo-item">{img(n, "Thomas, " + d, pre, pos, "(min-width:900px) 300px, 72vw")}'
        f'<figcaption><b>{d}</b>' + (f'<span>{c}</span>' if c else '') + '</figcaption></figure>'
        for n, d, c, pos in EVO)
    return ('<div class="evo rv" aria-roledescription="carrousel">'
            f'<p class="evo-h">{title}</p>'
            f'<div class="evo-track" tabindex="0" aria-label="{title}. Faire défiler.">{items}</div>'
            '<div class="evo-ctl"><button class="evo-prev" type="button" aria-label="Photo précédente">←</button>'
            '<input class="evo-range" type="range" min="0" value="0" aria-label="Choisir l\'année">'
            '<button class="evo-next" type="button" aria-label="Photo suivante">→</button>'
            '<span class="evo-n" aria-live="polite"></span></div></div>')

def tabs(cur, pre):
    L = [('histoire', 'Toute l\'histoire', f'{pre}mon-histoire/'),
         ('physique', 'Le physique', f'{pre}mon-histoire/physique/'),
         ('musique', 'La musique', f'{pre}mon-histoire/musique/')]
    return '<nav class="htabs" aria-label="Lire">' + ''.join(
        f'<a href="{u}"' + (' aria-current="page"' if k == cur else '') + f'>{t}</a>' for k, t, u in L) + '</nav>'

def put(s, key, html, anchor, after=True):
    """Insère html entre marqueurs <!--key--> ... <!--/key--> (remplace si déjà présent)."""
    block = f'<!--{key}-->{html}<!--/{key}-->'
    if f'<!--{key}-->' in s:
        return re.sub(rf'<!--{key}-->.*?<!--/{key}-->', lambda m: block, s, flags=re.S)
    assert anchor in s, anchor
    return s.replace(anchor, anchor + block if after else block + anchor, 1)

# ---------- 1. Histoire complète ----------
s = put(s, 'tabs', tabs('histoire', '../'), '<p class="k">Mon histoire</p>', after=False)
pecs = re.search(r'      <div class="rv sfig2"><figure><img src="\.\./assets/img/vestiaire-2023-640.*?</div>\n', s).group(0)
s = put(s, 'evo', '\n      ' + evo('../') + '\n      <p><a class="solo-link" href="physique/">Voir seulement mon évolution physique →</a></p>\n', pecs)
s = put(s, 'solo-mus', '\n      <p><a class="solo-link" href="musique/">Voir seulement mon parcours musical →</a></p>\n',
        '<p>Mais je n\'osais toujours pas chanter. Chanter, c\'était m\'exposer : peur qu\'on m\'entende, peur de chanter faux. Le piano me laissait me cacher derrière lui. Ma voix, non.</p>')
s = s.replace('<script src="../assets/js/site.js?v=1"></script>\n<script src="../assets/js/evo.js?v=1"></script>', '<script src="../assets/js/site.js?v=1"></script>')
s = s.replace('<script src="../assets/js/site.js?v=1"></script>', '<script src="../assets/js/site.js?v=1"></script>\n<script src="../assets/js/evo.js?v=1"></script>', 1)
open(P, 'w').write(s)

# ---------- Outils d'extraction ----------
clean = re.sub(r'<!--(evo|solo-mus|tabs)-->.*?<!--/\1-->', '', s, flags=re.S)

def chap(cid):
    # Sous-sections : <h3 id> ou <h4 class="sub" id> selon la page ; la fin reste le prochain <h3> (chapitre).
    m = re.search(r'<h[34][^>]*\sid="' + re.escape(cid) + r'"[^>]*>', clean)
    if not m: raise ValueError(f'ancrage introuvable : {cid}')
    i = clean.index('\n', m.start()) + 1
    j = clean.find('<h3 id=', i)
    k = clean.find('</div></div></section>', i)
    j = k if j == -1 or (k != -1 and k < j) else j
    return clean[i:j]

def between(seg, start, end=None):
    i = seg.index(start)
    j = seg.index(end, i) if end else len(seg)
    return seg[i:j]

head = clean[:clean.index('<main id="contenu">') + len('<main id="contenu">')]
tail = clean[clean.index('</main>'):]

def page(slug, title, desc, body):
    pre = '../../'
    hd = head.replace('<title>Mon histoire · Thomas Boulet</title>', f'<title>{title} · Thomas Boulet</title>')
    hd = re.sub(r'(<meta (?:name="description"|property="og:description") content=")[^"]*', lambda m: m.group(1) + desc, hd)
    hd = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + f'{title} · Thomas Boulet', hd)
    hd = hd.replace(f'{BASE}mon-histoire/"', f'{BASE}mon-histoire/{slug}/"')
    hd = hd.replace('data-page="histoire"', f'data-page="histoire-{slug}"')
    hd = re.sub(r'(?<=["\s,])\.\./', pre, hd)
    tl = re.sub(r'(?<=["\s,])\.\./', pre, tail)
    tl = re.sub(r'<script>\(function\(\)\{var cs=document\.querySelectorAll\("\.etoi-c"\).*?</script>\n', '', tl, flags=re.S)
    if 'evo.js' not in tl:
        tl = tl.replace(f'<script src="{pre}assets/js/site.js?v=1"></script>', f'<script src="{pre}assets/js/site.js?v=1"></script>\n<script src="{pre}assets/js/evo.js?v=1"></script>')
    body = re.sub(r'(?<=["\s,])\.\./', pre, body)
    os.makedirs(f'mon-histoire/{slug}', exist_ok=True)
    open(f'mon-histoire/{slug}/index.html', 'w').write(hd + body + tl)

def wrapsec(inner, cls='sec story-sec'):
    return f'\n<section class="{cls}"><div class="wrap"><div class="prose story story-col">\n{inner}</div></div></section>\n'

def hero(slug, kicker, h1, lead, figs):
    return (f'\n<section class="sec alt"><div class="wrap story-top">\n  <div class="rv">\n    {tabs(slug, "../")}\n'
            f'    <p class="k">{kicker}</p>\n    <h1 class="mt-s story-h1">{h1}</h1>\n    {lead}\n  </div>\n'
            f'  <div class="ba rv">{figs}</div>\n</div></section>\n')

def ba(a, b):
    out = ''
    for n, alt, cap in (a, b):
        out += (f'<figure><img class="cover" src="../assets/img/{n}-640.webp" srcset="../assets/img/{n}-640.webp 640w, ../assets/img/{n}-1100.webp 1100w" '
                f'sizes="(min-width:900px) 25vw, 50vw" width="640" height="{h(n)}" alt="{alt}"><figcaption>{cap}</figcaption></figure>')
    return out

def outro(text, ctas):
    btn = ''.join(f'<a class="btn {c}" href="{u}">{t} <span class="ar">→</span></a>' for t, u, c in ctas)
    return (f'\n<section class="dark sec"><div class="wrap"><div class="rv" style="max-width:640px">'
            f'<p class="k">Et toi ?</p><p class="lead mt">{text}</p><div class="ctas">{btn}</div></div></div></section>\n')

# ---------- 2. Page physique ----------
cx = chap('complexe'); co = chap('corps'); va = chap('vanite')
corps_photos = between(co, '      <p>Le jour de mon inscription', '      <p>J\'étais plus musclé')
plage = re.search(r'      <figure class="rv sfig port"><img src="\.\./assets/img/dos-plage-640.*?</figure>\n', co).group(0)
P24 = ('      <p class="stamp">2024</p>\n'
       + pair(('salle-2024-face', 'Thomas en short dans un vestiaire, 2024', '2024.'), ('salle-2024-dos-biceps', 'Thomas de dos, double biceps, 2024', ''), '../')
       + pair(('salle-2024-biceps', 'Thomas, double biceps à la salle, 2024', ''), ('salle-2024-dos-pose', 'Thomas de dos à la salle, 2024', ''), '../')
       + pair(('salle-2024-miroir', 'Thomas torse nu devant le miroir, 2024', ''), ('salle-2024-dos', 'Thomas de dos dans le vestiaire, 2024', ''), '../')
       + '      <p class="stamp">Août 2024</p>\n'
       + pair(('piscine-2024-face', 'Thomas à la piscine, août 2024', 'Août 2024.'), ('piscine-2024-dos', 'Thomas de dos à la piscine, août 2024', ''), '../')
       + '      <figure class="rv sfig port">' + img('miroir-2024', 'Thomas torse nu devant le miroir, août 2024') + '</figure>\n'
       + '      <p class="stamp">3 septembre 2024</p>\n'
       + pair(('shoot-2024-biceps', 'Thomas, double biceps, séance photo', ''), ('shoot-2024-dos', 'Thomas de dos, séance photo', ''), '../')
       + pair(('shoot-2024-abdos', 'Thomas, bras derrière la tête', ''), ('shoot-2024-dos-bras', 'Thomas de dos, bras le long du corps', ''), '../')
       + pair(('shoot-2024-bras', 'Thomas, biceps', ''), ('shoot-2024-dorsaux', 'Thomas, ouverture des dorsaux', ''), '../')
       + pair(('shoot-2024-profil', 'Thomas de profil, triceps', ''), ('shoot-2024-dos-large', 'Thomas de dos, dorsaux', ''), '../')
       + '      <p class="stamp">Novembre 2025</p>\n'
       + pair(('nov-2025-face', 'Thomas, biceps, novembre 2025', 'Novembre 2025.'), ('nov-2025-dos', 'Thomas de dos, double biceps, novembre 2025', ''), '../')
       + '      <p>Entre 2022 et 2025, j\'ai peu progressé. Je m\'entraînais au feeling, sans structure.</p>\n'
       + '      <p>Puis j\'ai commencé à m\'entraîner autrement : des séances écrites, une programmation dans le temps, de la planification, de la périodisation. <mark>Là, j\'ai vraiment commencé à progresser.</mark></p>\n'
       + '      <p class="stamp">2026</p>\n'
       + '      <figure class="rv sfig port">' + img('jan-2026-face', 'Thomas torse nu au vestiaire, janvier 2026') + '<figcaption>Janvier 2026.</figcaption></figure>\n'
       + pair(('avr-2026-biceps', 'Thomas, double biceps, avril 2026', 'Avril 2026.'), ('avr-2026-dos', 'Thomas de dos, double biceps, avril 2026', ''), '../')
       + pair(('avr-2026-profil', 'Thomas de profil, avril 2026', ''), ('juin-2026-miroir', 'Thomas au vestiaire, juin 2026', 'Juin 2026.'), '../')
       + pair(('juil-2026-biceps', 'Thomas, biceps, juillet 2026', 'Juillet 2026.'), ('juil-2026-dos', 'Thomas de dos, biceps, juillet 2026', ''), '../')
       + '      <p class="stamp">Octobre 2026</p>\n'
       + '      <p>En octobre 2026, j\'ai atteint 60 kg aux tractions lestées et 100 kg aux dips. Pas par vanité : <mark>c\'est le fruit d\'un entraînement enfin structuré.</mark></p>\n'
       + pair(('dips-lestes', 'Thomas aux dips lestés', 'Dips lestés.'), ('tractions-lestees', 'Thomas aux tractions lestées', 'Tractions lestées.'), '../'))
vanite_phys = (between(va, '      <p>Pendant des années, j\'ai couru', '      <p>Au piano, c\'était pareil')
               + between(va, '      <p>Aujourd\'hui, je m\'entraîne toujours', '      <p>Nous sommes corps'))
phys = (hero('physique', 'Mon histoire · Le physique', 'De tout maigre à 92 kg.',
             '<p class="lead mt">J\'ai fourni beaucoup d\'efforts pour prendre du muscle et gagner 40 kg. Voici le chemin, en photos.</p>',
             ba(('avant-14-ans', 'Thomas à 14 ans, très mince', '<b>14 ans</b>'), ('avr-2026-biceps', 'Thomas en 2026, musclé', '<b>2026</b>')))
        + wrapsec('      ' + evo('../') + '\n')
        + wrapsec('      <h3 id="debuts">Plus de muscle, le même complexe</h3>\n' + cx)
        + wrapsec('      <h3 id="salle">En salle</h3>\n' + corps_photos
                  + '      <p>J\'étais plus musclé, plus beau, plus attirant. Mais <mark>toujours aussi vide, timide et peu confiant.</mark></p>\n' + plage
                  + P24 + '      <h3 id="aujourdhui">Aujourd\'hui</h3>\n' + vanite_phys
                  + '      <p><a class="solo-link" href="../mon-histoire/">Lire toute l\'histoire →</a></p>\n')
        + outro('J\'ai perdu des années à m\'entraîner sans structure. Tu n\'as pas besoin de refaire mes erreurs.',
                [('Faire le diagnostic gratuit', '../diagnostic/', 'btn-bone'), ('Calculer mon 1RM', '../calculateur-1rm/', 'btn-line btn-onDark'), ('Le cycle de 12 semaines', '../coaching/', 'btn-line btn-onDark')]))
page('physique', 'Mon évolution physique', 'De 14 ans à aujourd\'hui : 40 kg de plus, en photos. Des pompes dans ma chambre au premier jour en salle, et ce que j\'ai appris en chemin.', phys)

# ---------- 3. Page musique ----------
mu = chap('musique'); pr = chap('predicateur')
mu_body = mu
pr_mus = (between(pr, '      <p>Avec le temps, j\'ai développé', '      <p class="stamp">Août 2025</p>'))
vanite_mus = between(va, '      <p>Au piano, c\'était pareil', '      <p>L\'Ecclésiaste').replace('Au piano, c\'était pareil. ', '')
musi = (hero('musique', 'Mon histoire · La musique', 'La musique, apprise seul.',
             '<p class="lead mt">Le piano à 16 ans, la guitare ensuite, puis la louange chaque dimanche. Et enfin, ma voix.</p>',
             ba(('piano-debuts', 'Thomas à ses débuts au piano', '<b>2019</b>'), ('piano-trocadero', 'Thomas au piano au Trocadéro', '<b>Juillet 2023</b>')))
        + wrapsec('      <h3 id="piano">Le piano, à l\'oreille</h3>\n' + mu_body)
        + wrapsec('      <h3 id="voix">Ma voix</h3>\n'
                  + '      <p>Au piano, je n\'avais plus peur. Restait ma voix.</p>\n'
                  + pr_mus + vanite_mus
                  + '      <p>Aujourd\'hui, je ne cherche plus ma valeur derrière un clavier. <mark>Je donne ce que j\'ai, avec le cœur.</mark></p>\n'
                  + '      <p><a class="solo-link" href="../mon-histoire/">Lire toute l\'histoire →</a></p>\n')
        + outro('Tu veux servir à la louange, mais tu ne sais pas par où commencer ? Je prépare une méthode pour apprendre le piano à l\'oreille.',
                [('Rejoindre la liste d\'attente', '../piano/', 'btn-bone'), ('Faire le diagnostic piano', '../diagnostic/', 'btn-line btn-onDark')]))
page('musique', 'Mon parcours musical', 'Le piano appris seul à 16 ans, la guitare, la louange chaque dimanche, puis le chant : mon parcours musical, en photos.', musi)

# ---------- sitemap ----------
sm = open('sitemap.xml').read()
for slug in ('physique', 'musique'):
    u = f'  <url><loc>{BASE}mon-histoire/{slug}/</loc></url>\n'
    if f'mon-histoire/{slug}/' not in sm:
        sm = sm.replace(f'  <url><loc>{BASE}mon-histoire/</loc></url>\n', f'  <url><loc>{BASE}mon-histoire/</loc></url>\n' + u)
open('sitemap.xml', 'w').write(sm)
print('ok')

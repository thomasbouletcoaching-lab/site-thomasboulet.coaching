# -*- coding: utf-8 -*-
"""Génère /diagnostic/ (accueil des quiz), /diagnostic/<id>/ et /calculateur-1rm/.
Usage : python3 outils/quiz_build.py   (depuis la racine du dépôt)
Écrit aussi outils/quiz_catalogue.sql (lignes site_catalogue pour la capture des contacts)."""
import json, re, sys, os, html
sys.path.insert(0, os.path.dirname(__file__))
import quiz_data as QD
import boutique_produits as B

SITE = "https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/"
TPL = open("ressources/index.html", encoding="utf-8").read()
CAT = {c["slug"]: c for c in json.loads(re.search(r'<script id="cat"[^>]*>(.*?)</script>', TPL, re.S).group(1))}
PROD = {p["id"]: p for p in B.P}
LABELS = {k: v[0] for k, v in B.DOMAINES.items()}
QUIZ_DOM = {"corps": "corps", "foi": "foi", "liberte": "liberte", "mariage": "amour", "finances": "finances", "piano": "piano"}
e = html.escape


def page(depth, title, desc, path, body_page, main, scripts, nav_cur=None):
    t = TPL
    t = re.sub(r"<title>.*?</title>", f"<title>{e(title)}</title>", t)
    t = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + e(desc), t)
    t = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + e(desc), t)
    t = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + e(title), t)
    t = t.replace(SITE + "ressources/", SITE + path)
    t = t.replace('data-page="ressources"', f'data-page="{body_page}"')
    t = t.replace(' aria-current=page', '')
    t = re.sub(r"<main id=\"contenu\">.*?</main>", lambda m: '<main id="contenu">\n' + main + "\n</main>", t, flags=re.S)
    t = t.replace('<script src="../assets/js/ressources.js?v=1"></script>', scripts)
    if depth == 2:
        t = re.sub(r'(href|src)="\.\./', r'\1="../../', t)
    return t


def reco(code, base):
    kind, val = code.split(":", 1)
    if kind == "r":
        c = CAT[val]
        return {"href": f"{base}ressources/?r={val}", "titre": c["titre"], "type": "Ressource · " + c["domaine"], "gratuit": True}
    if kind == "p":
        p = PROD[val]
        dispo = p.get("statut") == "dispo"
        prix = p["prix"] if dispo or p["gratuit"] else (p["prix"] + " · bientôt" if "venir" not in p["prix"] else "Bientôt")
        return {"href": f"{base}boutique/{val}/", "titre": p["titre"], "type": p["type"], "gratuit": bool(p["gratuit"]), "prix": prix, **({"bientot": True} if p["gratuit"] and not dispo else {})}
    if kind == "u":
        path, label = val.split("|")
        if path == "#contact":
            return {"href": "#", "titre": label, "type": "Contact", "page": True, "lead": "contact"}
        return {"href": base + path, "titre": label, "type": "Sur le site", "page": True}
    raise ValueError(code)


def data_for(qid, base):
    q = QD.Q[qid]
    d = {"id": qid, "titre": q["titre"], "intro": q["intro"], "note": q.get("note", ""), "base": base, "mode": q.get("mode", "profils")}
    if d["mode"] == "bilan":
        d["questions"] = [{"d": dom, "q": txt, "o": [{"t": o} for o in opts]} for dom, txt, opts in q["questions"]]
        d["labels"] = LABELS
    else:
        d["questions"] = [{"q": txt, "o": [{"t": o[0], "p": o[1], **({"add": [reco(a, base) for a in o[2]]} if len(o) > 2 else {})} for o in opts]} for txt, opts in q["questions"]]
    d["profils"] = {k: {"nom": p["nom"], "texte": p["texte"], "plan": p["plan"], "reco": [reco(r, base) for r in p["reco"]]} for k, p in q["profils"].items()}
    return d


SCRIPTS2 = '<script src="../../assets/js/quiz.js?v=1"></script>'


def quiz_page(qid):
    q = QD.Q[qid]
    base = "../../"
    data = json.dumps(data_for(qid, base), ensure_ascii=False).replace("</", "<\\/")
    main = f'''<section class="sec-tight qz-sec" style="--qc:{q['couleur']}"><div class="wrap qz-wrap">
  <a class="small qz-crumb" href="./../">← Tous les diagnostics</a>
  <div id="quiz" class="mt-s"><noscript><p>Active JavaScript pour faire le diagnostic.</p></noscript></div>
</div></section>
<script id="quiz-data" type="application/json">{data}</script>'''
    title = f"{q['titre']} · Diagnostic gratuit · Thomas Boulet"
    out = page(1, title, q["accroche"], f"diagnostic/{qid}/", "diagnostic", main, '<script src="../assets/js/quiz.js?v=1"></script>')
    out = re.sub(r'(href|src)="\.\./', r'\1="../../', out)
    os.makedirs(f"diagnostic/{qid}", exist_ok=True)
    open(f"diagnostic/{qid}/index.html", "w", encoding="utf-8").write(out)


def hub():
    cards = []
    for qid in QD.ORDRE:
        q = QD.Q[qid]
        n = len(q["questions"])
        big = " qz-big" if qid == "bilan" else ""
        if qid == "corps":  # le Bilan TEMPLE remplace l'ancien test Corps (outils/temple_build.py)
            cards.append('''<a class="qz-tile" href="corps/" style="--qc:#E66A28"><span class="k">Corps, âme, esprit · 48 questions · 10 min</span><b>Le Bilan TEMPLE</b><span class="small">Ton profil, ta carte des 18 facettes, ton niveau, ton cap à 12 semaines et tes 3 premiers pas.</span><span class="qz-go">Faire le Bilan <span class="ar" aria-hidden="true">→</span></span></a>''')
            continue
        cards.append(f'''<a class="qz-tile{big}" href="{qid}/" style="--qc:{q['couleur']}"><span class="k">{e(q['court'])} · {n} questions</span><b>{e(q['titre'])}</b><span class="small">{e(q['accroche'])}</span><span class="qz-go">Faire le test <span class="ar" aria-hidden="true">→</span></span></a>''')
    cards.append('''<a class="qz-tile" href="../piano/test/" style="--qc:#7B5BA6"><span class="k">Piano · 10 minutes</span><b>Test de positionnement piano</b><span class="small">Connaissances, pratique et oreille : ton niveau pour la louange, tes 3 priorités et ton premier exercice.</span><span class="qz-go">Faire le test <span class="ar" aria-hidden="true">→</span></span></a>''')
    cards.append('''<a class="qz-tile" href="../calculateur-1rm/" style="--qc:#1B1915"><span class="k">Outil · 30 secondes</span><b>Calculateur de 1RM</b><span class="small">Ta charge maximale estimée et tes charges de travail pour la force, le muscle et l'endurance.</span><span class="qz-go">Calculer <span class="ar" aria-hidden="true">→</span></span></a>''')
    main = f'''<section class="sec-tight" style="padding-bottom:20px"><div class="wrap">
  <p class="k">Diagnostics gratuits</p>
  <h1 class="mt-s" style="font-size:clamp(40px,7vw,72px);max-width:15ch">Où en es-tu <em>vraiment</em> ?</h1>
  <p class="lead mt">Réponds à quelques questions, découvre ton profil, et repars avec un plan d'action et les bonnes ressources. 2 minutes par test.</p>
</div></section>
<section class="sec" style="padding-top:20px"><div class="wrap"><div class="qz-tiles">
{chr(10).join(cards)}
</div></div></section>'''
    out = page(1, "Diagnostics gratuits · Thomas Boulet", "Corps, foi, liberté, mariage, finances, piano : fais le diagnostic gratuit, découvre ton profil et reçois ton plan d'action.", "diagnostic/", "diagnostic", main, "")
    os.makedirs("diagnostic", exist_ok=True)
    open("diagnostic/index.html", "w", encoding="utf-8").write(out)


def rm_page():
    main = '''<section class="sec-tight qz-sec" style="--qc:#E66A28"><div class="wrap qz-wrap">
  <a class="small qz-crumb" href="../diagnostic/">← Tous les diagnostics</a>
  <div class="qz-card mt-s">
    <p class="k acc">Outil gratuit</p>
    <h1 class="qz-h">Calculateur de 1RM</h1>
    <p class="lead mt-s">Entre une série que tu as faite récemment, proche de l'échec. Je calcule ta charge maximale estimée sur une répétition et tes charges de travail.</p>
    <form class="rm-form mt" id="rm" novalidate>
      <div class="field"><label for="rm-ex">Exercice</label><select class="inp" id="rm-ex"><option>Développé couché</option><option>Squat</option><option>Soulevé de terre</option><option>Développé militaire</option><option>Tractions lestées</option><option>Dips lestés</option><option>Autre</option></select></div>
      <div class="rm-2">
        <div class="field"><label for="rm-kg">Charge (kg)</label><input class="inp" id="rm-kg" type="number" inputmode="decimal" min="1" max="500" step="0.5" value="80"></div>
        <div class="field"><label for="rm-reps">Répétitions</label><input class="inp" id="rm-reps" type="number" inputmode="numeric" min="1" max="15" step="1" value="5"></div>
      </div>
      <div class="field rm-pdc" hidden><label for="rm-pc">Ton poids de corps (kg)</label><input class="inp" id="rm-pc" type="number" inputmode="decimal" min="30" max="200" step="0.5" value="75"><span class="small">Pour les tractions et les dips, la charge = poids de corps + lest.</span></div>
    </form>
    <div class="rm-out mt" aria-live="polite">
      <p class="k">Ton 1RM estimé</p>
      <p class="rm-big"><span id="rm-1rm">0</span> kg</p>
      <p class="small" id="rm-note"></p>
    </div>
  </div>
  <div class="qz-card">
    <p class="k acc">Tes charges de travail</p>
    <div class="rm-table" id="rm-table"></div>
    <p class="small mt">Estimation : moyenne des formules d'Epley et de Brzycki, fiable entre 3 et 10 répétitions. Arrondi à 2,5 kg. Échauffe-toi bien, et ne teste jamais ton maximum seul ou sans pareur.</p>
  </div>
  <div class="qz-card">
    <p class="k acc">Et maintenant ?</p>
    <p class="mt-s">Connaître ses charges, c'est bien. Savoir les faire progresser semaine après semaine, c'est ce qui change ton corps.</p>
    <div class="qz-recos mt-s">
      <a class="qz-reco" href="../diagnostic/corps/"><span class="qz-type">Diagnostic gratuit</span><b>Le Bilan TEMPLE : ton profil en 10 minutes</b><span class="qz-tag free">Gratuit</span><span class="ar" aria-hidden="true">→</span></a>
      <a class="qz-reco" href="../ressources/?r=effort"><span class="qz-type">Ressource · Progresser</span><b>Jusqu'où pousser une série ?</b><span class="qz-tag free">Gratuit</span><span class="ar" aria-hidden="true">→</span></a>
      <a class="qz-reco" href="../boutique/calculateur-1rm/"><span class="qz-type">Google Sheet</span><b>Calculateur de 1RM et de charges</b><span class="qz-tag">Bientôt</span><span class="ar" aria-hidden="true">→</span></a>
      <a class="qz-reco" href="../coaching/"><span class="qz-type">Accompagnement</span><b>Coaching 12 semaines</b><span class="ar" aria-hidden="true">→</span></a>
    </div>
  </div>
</div></section>'''
    out = page(1, "Calculateur de 1RM gratuit · Thomas Boulet", "Calcule ton 1RM estimé et tes charges de travail pour la force, l'hypertrophie et l'endurance. Gratuit, en 30 secondes.", "calculateur-1rm/", "outil", main, '<script src="../assets/js/rm.js?v=1"></script>')
    os.makedirs("calculateur-1rm", exist_ok=True)
    open("calculateur-1rm/index.html", "w", encoding="utf-8").write(out)


def catalogue_sql():
    rows = []
    for qid in QD.ORDRE:
        q = QD.Q[qid]
        for k, p in q["profils"].items():
            if qid == "bilan":
                univ = {"piano": "piano", "corps": "coaching"}.get(k, "ecclesia")
                offre = QD.OFFRE[k]
            else:
                univ = q["univers"]
                offre = p.get("offre") or QD.OFFRE[q["dom"]]
            titre = "Ton plan d'action · " + (p["nom"].replace("Ton chantier prioritaire : ", "chantier prioritaire, ") if qid == "bilan" else "profil « " + p["nom"] + " »")
            lien = f"{SITE}diagnostic/{qid}/?p={k}"
            dom = "Diagnostic " + q["court"]
            vals = [f"diag-{qid}-{k}", univ, dom, titre, offre, lien]
            rows.append("(" + ",".join("'" + v.replace("'", "''") + "'" for v in vals) + ",true)")
    sql = ("insert into site_catalogue (slug,univers,domaine,titre,offre,lien,actif) values\n" + ",\n".join(rows) +
           "\non conflict (slug) do update set univers=excluded.univers,domaine=excluded.domaine,titre=excluded.titre,offre=excluded.offre,lien=excluded.lien,actif=true;")
    open("outils/quiz_catalogue.sql", "w", encoding="utf-8").write(sql)
    return len(rows)


if __name__ == "__main__":
    for qid in QD.ORDRE:
        if qid != "corps":  # page générée par outils/temple_build.py
            quiz_page(qid)
    hub()
    rm_page()
    print("lignes catalogue :", catalogue_sql())
    sm = open("sitemap.xml", encoding="utf-8").read()
    sm = re.sub(r"\s*<url><loc>[^<]*boulet\.coaching/(diagnostic/[^<]*|calculateur-1rm/|piano/test/)</loc></url>", "", sm)
    urls = ["diagnostic/"] + [f"diagnostic/{q}/" for q in QD.ORDRE] + ["calculateur-1rm/", "piano/test/"]
    sm = sm.replace("</urlset>", "".join(f"\n  <url><loc>{SITE}{u}</loc></url>" for u in urls) + "\n</urlset>")
    open("sitemap.xml", "w", encoding="utf-8").write(sm)

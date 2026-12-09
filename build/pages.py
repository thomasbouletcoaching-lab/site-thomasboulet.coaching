"""Pages principales : accueil, Ecclesia, Coaching, Piano, Ressources."""
import json
from lib import head, nav, foot, img, page, catalogue

CAT = catalogue()
UCOL = {"coaching": "var(--orange)", "ecclesia": "var(--ecc)", "piano": "var(--piano)"}
ULAB = {"coaching": "Coaching", "ecclesia": "Ecclesia", "piano": "Piano"}

I = {  # icônes au trait
 "cal": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
 "map": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V6l5-2 6 2 5-2v13l-5 2-6-2-5 2zM9 4v13M15 6v13"/></svg>',
 "clock": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 "life": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/></svg>',
 "book": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
 "users": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.9.7 3.1 2.5 3.5 5.2"/></svg>',
 "flame": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5.5 1 1.5 2 2 2 2S10 6 12 3z"/></svg>',
 "home": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
 "ear": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 9a5 5 0 0 1 10 0c0 3-3 3.5-3 6.5a2.5 2.5 0 0 1-5 0"/><path d="M10 9.5a2 2 0 0 1 4 0"/></svg>',
 "keys": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 5v9M12 5v9M16 5v9M8 14v5M12 14v5M16 14v5"/></svg>',
 "mic": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
}

def res_links(p, univers, n=None, extra_cls=""):
    items = [c for c in CAT if c["univers"] == univers][: n or 99]
    return "".join(
        f'<a href="{p}ressources/?r={c["slug"]}" data-lead="{c["slug"]}" data-doc="{c["lien"]}" data-titre="{c["titre"]}">{c["titre"]} <small>{c["domaine"]}</small></a>'
        for c in items)

def wait_btn(slug, titre, cls="btn btn-line btn-wide", label="Rejoindre la liste d'attente"):
    return (f'<button type="button" class="{cls}" data-lead="{slug}" data-titre="{titre}" data-kicker="Liste d\'attente" '
            f'data-texte="Laisse ton prénom et ton e-mail : je te préviens dès l\'ouverture, avant tout le monde." data-bouton="Me prévenir ">{label} <span class="ar">→</span></button>')

# ---------------------------------------------------------------- ACCUEIL
def accueil():
    p = ""
    h = head(p, "Thomas Boulet · Coach, mentor, pianiste. Corps, âme et esprit",
             "Coach sportif diplômé STAPS, mari et papa. Je forme des hommes solides : coaching sportif, académie Ecclesia et piano à l'oreille. 20 ressources gratuites.",
             "accueil")
    h += nav(p, "accueil")
    h += f'''
<section class="hero"><div class="wrap hero-grid">
  <div class="rv">
    <p class="k">Coach · mari · papa · chrétien</p>
    <h1 style="margin-top:18px">Je forme des hommes <em>solides</em>. Corps, âme et esprit.</h1>
    <p class="lead mt">J'ai 23 ans. Coach sportif diplômé STAPS, marié à Diana, papa de Timothée. Je transmets trois choses : l'entraînement, la Parole et la musique.</p>
    <div class="ctas"><a class="btn btn-ink" href="#portes">Choisis ta porte <span class="ar">→</span></a><a class="btn btn-line" href="#histoire">Mon histoire</a></div>
  </div>
  <div class="collage">
    <figure class="c1">{img(p,"coach-bras-croises","Thomas Boulet en polo noir, bras croisés, dans la salle de sport",eager=True)}<figcaption class="tagph">En salle, Paris 19e</figcaption></figure>
    <figure class="c2">{img(p,"piano-scene","Thomas au clavier pendant la louange, sous des lumières bleues",eager=True,sizes="(min-width:900px) 25vw, 45vw")}<figcaption class="tagph">À la louange</figcaption></figure>
    <figure class="c3">{img(p,"mariage-sourire","Thomas et Diana, souriants, le jour de leur mariage",sizes="(min-width:900px) 25vw, 45vw")}<figcaption class="tagph">24 octobre 2025</figcaption></figure>
  </div>
</div></section>

<section class="sec alt" id="histoire"><div class="wrap">
  <div class="grid2">
    <div class="ba rv">
      <figure>{img(p,"avant-14-ans","Thomas à 14 ans, très mince",sizes="(min-width:900px) 25vw, 50vw")}<figcaption><b>52 kg</b>14 ans</figcaption></figure>
      <figure>{img(p,"apres-miroir","Thomas à 23 ans, musclé, photo dans un vestiaire",sizes="(min-width:900px) 25vw, 50vw")}<figcaption><b>92 kg</b>23 ans</figcaption></figure>
    </div>
    <div class="rv prose">
      <p class="k">Mon histoire</p>
      <h2 class="mt-s">À 14 ans, on me prenait pour le petit frère de mon frère.</h2>
      <p>J'étais tout maigre. En 3e, j'ai commencé les pompes dans ma chambre pour ne plus être « le petit ». Neuf ans plus tard, j'ai pris 40 kg. Avec un plan, de la patience et beaucoup d'erreurs que je t'éviterai.</p>
      <p>Mais le vrai changement n'est pas sur la photo. J'ai grandi à l'église et j'ai lutté seul pendant des années contre une addiction. Ma volonté n'a jamais suffi. C'est la Parole, et un frère à qui j'ai tout avoué, qui m'ont rendu libre.</p>
      <p class="quote">« Même avec le meilleur corps possible, tu resteras complexé si tu ne sais pas que Dieu t'approuve. »<small>Lettre au Thomas de 15 ans</small></p>
    </div>
  </div>
  <ol class="timeline rv">
    <li><span class="d">En 3e</span><span>Premières pompes dans ma chambre.</span></li>
    <li><span class="d">Mai 2018</span><span>Baptisé. Le début d'un long combat.</span></li>
    <li><span class="d">Février 2024</span><span>Je conduis la louange pour la première fois.</span></li>
    <li><span class="d">Octobre 2025</span><span>Marié à Diana.</span></li>
    <li><span class="d">Septembre 2026</span><span>Timothée naît. Tout prend un autre poids.</span></li>
  </ol>
</div></section>

<section class="sec center"><div class="wrap rv">
  <p class="k">Ma vision</p>
  <h2 class="mt-s" style="max-width:18ch;margin-left:auto;margin-right:auto">Des hommes debout. Forts, libres, présents pour leur famille.</h2>
  <p class="verse">« Que personne ne méprise ta jeunesse ; mais sois un modèle pour les fidèles, en parole, en conduite, en charité, en foi, en pureté. »<cite>1 Timothée 4:12</cite></p>
  <div class="pills"><span>Paroles</span><span>Conduite</span><span>Amour</span><span>Foi</span><span>Pureté</span></div>
</div></section>

<section class="dark sec" id="portes" style="padding-bottom:0">
  <div class="wrap head"><p class="k">Trois portes</p><h2 class="disp" style="font-size:clamp(48px,9vw,112px)">Choisis la tienne.</h2></div>
  <div class="doors">
    <a class="door rv" href="ecclesia/" style="--c:var(--gold)">{img(p,"enseigne","Thomas qui enseigne, assis devant un groupe",cls="",sizes="(min-width:900px) 33vw, 100vw",style="object-position:30% 30%")}<div class="in"><div class="bar"></div><h3>Ecclesia</h3><p>L'académie des hommes de 18 à 35 ans. Identité, liberté, discipline, mariage, finances, mission. Croyant ou non.</p><span class="go">Entrer <span aria-hidden="true">→</span></span></div></a>
    <a class="door rv" href="coaching/" style="--c:var(--orange)">{img(p,"coaching-developpe","Thomas guide un client au développé couché",cls="",sizes="(min-width:900px) 33vw, 100vw")}<div class="in"><div class="bar"></div><h3>Coaching</h3><p>30-45 ans, travail, enfants, déjà abandonné ? 12 semaines, 3 séances par semaine, sans régime.</p><span class="go">Voir le cycle <span aria-hidden="true">→</span></span></div></a>
    <a class="door rv" href="piano/" style="--c:var(--lilas)">{img(p,"piano-groupe","Thomas au piano avec le groupe de louange",cls="",sizes="(min-width:900px) 33vw, 100vw")}<span class="soon">Bientôt</span><div class="in"><div class="bar"></div><h3>Piano</h3><p>Jouer à l'oreille pour accompagner la louange. J'ai appris seul, je te montre le chemin.</p><span class="go">Liste d'attente <span aria-hidden="true">→</span></span></div></a>
  </div>
</section>

<section class="dark sec"><div class="wrap">
  <p class="k">Ce que j'ai construit</p>
  <h2 class="mt-s" style="max-width:20ch">Je ne te demande rien que je n'aie fait <em>moi-même</em>.</h2>
  <div class="marks mt-l rv">
    <div><b>52 → 92</b><span>kilos, en 9 ans d'entraînement</span></div>
    <div><b>+100 kg</b><span>de lest aux dips</span></div>
    <div><b>+60 kg</b><span>de lest aux tractions</span></div>
    <div><b>STAPS</b><span>diplômé, coach à Basic-Fit Paris 19e</span></div>
  </div>
  <div class="strip rv">
    <figure>{img(p,"dips-lestes","Dips avec 100 kg de disques accrochés à la ceinture",sizes="(min-width:640px) 25vw, 50vw")}</figure>
    <figure>{img(p,"tractions-lestees","Traction avec 60 kg de lest",sizes="(min-width:640px) 25vw, 50vw")}</figure>
    <figure>{img(p,"coaching-squat","Thomas corrige le squat d'un client",sizes="(min-width:640px) 25vw, 50vw")}</figure>
    <figure>{img(p,"dos-plage","Thomas de dos, bras fléchis, dans la mer",sizes="(min-width:640px) 25vw, 50vw")}</figure>
  </div>
</div></section>

<section class="sec"><div class="wrap grid2">
  <div class="mosaic rv">
    <figure class="tall">{img(p,"naissance","Thomas tient Timothée nouveau-né contre lui",sizes="(min-width:900px) 28vw, 55vw",style="object-position:38% 50%")}</figure>
    <figure>{img(p,"couple","Thomas et Diana, enlacés et souriants",sizes="(min-width:900px) 22vw, 45vw")}</figure>
    <figure>{img(p,"guitare-dehors","Thomas joue de la guitare en plein air",sizes="(min-width:900px) 22vw, 45vw")}</figure>
  </div>
  <div class="rv prose">
    <p class="k">Pourquoi je fais ça</p>
    <h2 class="mt-s">J'ai lutté trop longtemps seul.</h2>
    <p>Trop d'hommes tombent seuls : dans leur corps, dans leur tête, dans leur couple. Je veux leur donner ce que j'aurais aimé avoir à 15 ans : un grand frère qui montre le chemin et qui ne lâche pas.</p>
    <p>Un business au service de ma vie. Pas l'inverse. Je ne travaille ni le soir après 20 h, ni le dimanche.</p>
  </div>
</div></section>

<section class="sec-tight" id="ressources" data-u="ecclesia"><div class="wrap">
  <div class="rbox rv">
    <div>
      <p class="k acc">Gratuit</p>
      <h2 class="mt-s">20 ressources pour commencer aujourd'hui.</h2>
      <p class="mt-s" style="color:var(--ink-2)">Courtes, concrètes, à lire en 10 minutes. Tu choisis, tu reçois tout de suite.</p>
      <a class="btn btn-ink mt" href="ressources/">Voir toute la bibliothèque <span class="ar">→</span></a>
    </div>
    <div class="rlist">
      {"".join(f'<a href="ressources/?r={s}" data-lead="{s}" data-doc="{d["lien"]}" data-titre="{d["titre"]}">{d["titre"]} <small>{ULAB[d["univers"]]}</small></a>' for s,d in [(c["slug"],c) for c in CAT if c["slug"] in ("dos","discipline","sommeil","pere")])}
    </div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="cta-band rv">
    <div><h2>Tu ne sais pas par où commencer ?</h2><p class="mt-s">Réserve 15 minutes avec moi. On regarde ta situation et je te dis honnêtement si je peux t'aider. Si ce n'est pas moi, je te le dis aussi.</p></div>
    <a class="btn btn-bone" href="#" data-lien="calendly">Réserver mon appel <span class="ar">→</span></a>
  </div>
</div></section>
'''
    h += foot(p)
    page("index.html", h)


# ---------------------------------------------------------------- ECCLESIA
def ecclesia():
    p = "../"
    h = head(p, "Ecclesia · L'académie des hommes solides · Thomas Boulet",
             "Ecclesia : l'académie de mentorat pour les hommes de 18 à 35 ans, croyants ou non. Identité, liberté face aux addictions, discipline, mariage, finances, mission. Fondée sur la Parole.",
             "ecclesia", "ecclesia", og="og-ecclesia")
    h += nav(p, "ecclesia")
    pil = [("Paroles","Ce que tu dis construit ou détruit. Apprendre à parler vrai, à encourager, à tenir ta parole."),
           ("Conduite","La discipline, les habitudes, le corps, l'argent, le travail. Une vie qui tient debout."),
           ("Amour","Ta femme, ta future femme, tes enfants, tes frères. Aimer en actes, pas seulement en mots."),
           ("Foi","Connaître Jésus, pas seulement savoir des choses sur lui. Croire la Parole plus que tes émotions."),
           ("Pureté","Sortir des addictions, des écrans, de la honte. Être libre, et le rester avec d'autres.")]
    offres = [
      ("jesus","Rencontrer Jésus","Gratuit","La formation gratuite pour découvrir qui est Jésus, avec un plan de lecture de l'Évangile de Jean en 21 jours.",["Des leçons courtes en vidéo et en fiches","Le plan Jean en 21 jours","Une fiche « Ma première semaine »"],"attente-jesus"),
      ("defis","Défis de 40 jours","Petit prix","Un défi par thème, une étape par jour : relation avec Dieu, liberté, corps, mariage, mission.",["Un contenu débloqué chaque jour","Un verset, une action, une question","À faire seul ou avec un frère"],"attente-defi"),
      ("ecclesia","Formation Ecclesia","<span data-prix=\"ecclesia.prix\">790 €</span> <small style=\"font-size:.4em;color:var(--ink-2)\">tarif fondateur</small>","Le parcours complet de l'homme de Dieu, construit sur 1 Timothée 4:12 : 64 leçons en 7 modules.",["Identité, liberté, discipline, mariage, finances, mission","Chaque leçon finit par un regard d'éternité","À vivre avec ton église locale, jamais à sa place"],"attente-ecclesia"),
      ("mariage","Préparer son mariage","Bientôt","Pour l'homme qui veut demander, ou qui est fiancé. Savoir où tu vas avant de dire oui.",["8 étapes, une par module","Les questions à se poser avant","Une version à vivre à deux"],"attente-mariage"),
      ("couple","Restaurer son mariage","Bientôt","Pour les couples qui s'usent. Remettre Dieu au centre, réapprendre à se parler.",["7 étapes à vivre à deux","Des exercices concrets chaque semaine","Orientation vers un professionnel si besoin"],"attente-couple"),
    ]
    def offre_html(k, t, prix, d, li, ws):
        lis = "".join(f"<li>{x}</li>" for x in li)
        return f'''<article class="offer rv"><span class="badge">Bientôt</span><h3>{t}</h3><p class="price" style="font-size:clamp(30px,4vw,40px)">{prix}</p><p class="mt-s" style="color:var(--ink-2)">{d}</p><ul>{lis}</ul>
<div class="btns"><div data-statut="{k}:bientot">{wait_btn(ws,t,cls="btn btn-acc btn-wide")}</div><div data-statut="{k}:ouvert" hidden><a class="btn btn-acc btn-wide" href="#" data-lien="offres.{k}.stripe">Rejoindre <span class="ar">→</span></a></div></div></article>'''
    h += f'''
<section class="uhero">
  {img(p,"enseigne","Thomas qui enseigne, assis, à côté d'un autre homme",cls="",eager=True,sizes="100vw",style="object-position:35% 25%")}
  <div class="wrap">
    <span class="tag">Ecclesia · Esprit</span>
    <h1>L'académie des hommes solides.</h1>
    <p class="lead">Pour les hommes de 18 à 35 ans, croyants ou non, qui veulent devenir l'homme qu'ils sont appelés à être. Dans leur foi, leur corps, leur mariage et leur mission.</p>
    <div class="ctas"><a class="btn btn-bone" href="#offres">Voir les parcours <span class="ar">→</span></a>{wait_btn("attente-ecclesia","Formation Ecclesia",cls="btn btn-line",label="Être prévenu de l'ouverture")}</div>
  </div>
</section>

<section class="sec"><div class="wrap grid2">
  <div class="rv">
    <p class="k acc">À qui je m'adresse</p>
    <h2 class="mt-s">Tu te reconnais peut-être là-dedans.</h2>
    <ul class="checks">
      <li>Tu commences plein de choses et tu n'en finis aucune.</li>
      <li>Tu retombes toujours dans la même addiction, et tu te caches.</li>
      <li>Tu ne sais pas qui tu es sans ton travail, ton corps ou le regard des autres.</li>
      <li>Tu veux te marier, ou ton couple s'use, et personne ne t'a montré comment faire.</li>
      <li>Tu crois encore, mais tu te sens loin de Dieu.</li>
      <li>Ton argent file sans que tu saches où.</li>
    </ul>
  </div>
  <div class="rv prose">
    <p class="k acc">Le vrai problème</p>
    <h2 class="mt-s">Tu luttes seul. Et seul, on perd.</h2>
    <p>Pendant des années, j'ai fait le même cycle : je tombe, je demande pardon, je promets, je retombe. J'ai tenu onze mois une fois, par ma seule volonté. Puis j'ai craqué.</p>
    <p>Ce qui m'a libéré, ce n'est pas un effort de plus. C'est la Parole, crue plus fort que mes émotions. Et un coup de fil qui m'a coûté : tout avouer à un frère.</p>
    <p class="quote">« Il n'y a donc maintenant aucune condamnation pour ceux qui sont en Jésus-Christ. »<small>Romains 8:1</small></p>
  </div>
</div></section>

<section class="sec alt"><div class="wrap">
  <div class="head rv"><p class="k acc">Ma façon de faire</p><h2>Cinq piliers. Une seule Parole.</h2><p class="lead">Tout repose sur un verset que Paul écrit à un jeune homme : Timothée. C'est aussi le prénom de mon fils.</p></div>
  <div class="grid3">
    {"".join(f'<article class="card rv"><div class="ico">{I[["mic","users","home","book","flame"][i]]}</div><h3>{t}</h3><p>{d}</p></article>' for i,(t,d) in enumerate(pil))}
    <article class="card rv" style="background:var(--ink);color:var(--paper);border-color:var(--ink)"><h3>Et toujours</h3><p style="color:#CFC8BC">La Bible en Louis Segond 1910. Un regard d'éternité à la fin de chaque leçon. Et un renvoi vers ton église locale : je ne la remplace pas.</p></article>
  </div>
</div></section>

<section class="sec" id="offres"><div class="wrap">
  <div class="head rv"><p class="k acc">Les parcours</p><h2>Commence par la porte qui te correspond.</h2><p class="lead">Tout est écrit. J'ouvre les parcours un par un. Inscris-toi pour être prévenu en premier.</p></div>
  <div class="offers three">{"".join(offre_html(*o) for o in offres[:3])}</div>
</div></section>

<section class="sec dark"><div class="wrap grid2">
  <div class="mosaic rv">
    <figure class="tall">{img(p,"demande","Thomas à genou fait sa demande en mariage à Diana sur une plage",sizes="(min-width:900px) 28vw, 55vw")}</figure>
    <figure>{img(p,"mariage-pont","Thomas et Diana, mariés, sur un petit pont en automne",sizes="(min-width:900px) 22vw, 45vw",style="object-position:50% 40%")}</figure>
    <figure>{img(p,"attente","Thomas embrasse le ventre de Diana enceinte, de nuit",sizes="(min-width:900px) 22vw, 45vw")}</figure>
  </div>
  <div class="rv prose">
    <p class="k">Mariage et famille</p>
    <h2 class="mt-s">Le mariage ne remplit pas le vide. Mais il se prépare.</h2>
    <p>J'ai fait ma demande sur une plage. On s'est mariés le 24 octobre 2025. Timothée est né le 6 septembre 2026. Avec Diana, on se forme aujourd'hui comme couple pastoral dans notre église.</p>
    <p>J'ai appris une chose que je veux dire à chaque célibataire : ce que tu désires ne te remplira pas de l'intérieur. Seul Dieu le fait. Alors deviens d'abord l'homme que ta femme pourra suivre.</p>
    <div class="ctas">{wait_btn("attente-mariage","Préparer son mariage",cls="btn btn-bone",label="Préparer son mariage")}{wait_btn("attente-couple","Restaurer son mariage",cls="btn btn-line",label="Restaurer son mariage")}</div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="rbox rv">
    <div><p class="k acc">Gratuit</p><h2 class="mt-s">8 ressources pour avancer dès ce soir.</h2><p class="mt-s" style="color:var(--ink-2)">Écrites en grand frère, avec les versets en Louis Segond 1910. Tu choisis, tu reçois tout de suite.</p><a class="btn btn-ink mt" href="{p}ressources/?u=ecclesia">Toute la bibliothèque <span class="ar">→</span></a></div>
    <div class="rlist">{res_links(p,"ecclesia")}</div>
  </div>
</div></section>

<section class="sec alt"><div class="wrap">
  <div class="head center rv"><p class="k acc">Questions</p><h2>Ce qu'on me demande souvent</h2></div>
  <div class="faq rv">
    <details><summary>Je ne suis pas chrétien. C'est pour moi ?</summary><div>Oui. Ecclesia parle à tous les hommes. Le langage reste simple, sans jargon d'église. Mais je ne cache pas le fondement : tout part de la Bible et de Jésus.</div></details>
    <details><summary>Tu es pasteur ?</summary><div>Non. Avec Diana, on se forme comme couple pastoral stagiaire dans notre église, et mes pasteurs me confient la prédication. Ecclesia ne remplace pas une église : je t'encourage toujours à en rejoindre une près de chez toi.</div></details>
    <details><summary>C'est une thérapie ?</summary><div>Non. Je ne suis ni thérapeute ni médecin. Pour une dépendance lourde, une dépression ou des violences, je t'oriente vers un professionnel. Ecclesia t'accompagne à côté, pas à la place.</div></details>
    <details><summary>Et si je n'ai pas les moyens ?</summary><div>L'Évangile reste gratuit, pour toujours. La formation Rencontrer Jésus et les ressources sont gratuites. Pour le reste, personne ne doit être empêché par l'argent : écris-moi, on trouvera une solution.</div></details>
    <details><summary>Pourquoi seulement des hommes ?</summary><div>Parce que c'est mon histoire et mon appel. Les couples ont leurs propres parcours : préparer le mariage à deux, et restaurer son mariage.</div></details>
    <details><summary>Quelle traduction de la Bible ?</summary><div>La Louis Segond 1910, partout. Tu peux bien sûr lire avec la tienne à côté.</div></details>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="cta-band rv">
    <div><h2>Ne reste pas seul.</h2><p class="mt-s">Inscris-toi pour l'ouverture d'Ecclesia, ou écris-moi directement. Je lis tout et je réponds moi-même.</p></div>
    <div style="display:grid;gap:10px">{wait_btn("attente-ecclesia","Formation Ecclesia",cls="btn btn-bone",label="Être prévenu")}<button type="button" class="btn btn-line" data-lead="contact" data-titre="M'écrire" data-kicker="Contact" data-texte="Raconte-moi où tu en es. Je te réponds moi-même." data-bouton="Envoyer ">M'écrire</button></div>
  </div>
</div></section>
'''
    h += foot(p)
    page("ecclesia/index.html", h)


# ---------------------------------------------------------------- COACHING
def coaching():
    p = "../"
    h = head(p, "Coaching 12 semaines pour les hommes de 30 à 45 ans · Thomas Boulet",
             "Tu as un travail, une famille et déjà abandonné ? Un cycle de 12 semaines, 3 séances par semaine, sans régime, avec un coach diplômé STAPS. Appel découverte de 15 minutes.",
             "coaching", "coaching", og="og-coaching")
    h += nav(p, "coaching")
    beliefs = [("J'ai abandonné parce que je manque de volonté.","Ton plan était calibré pour une vie que tu n'as pas."),
               ("Il faut 5 séances par semaine.","3 séances structurées suffisent si elles sont priorisées."),
               ("Une semaine ratée annule tout.","Un cycle prévoit les semaines ratées."),
               ("À 40 ans, c'est trop tard.","C'est plus lent. Ce n'est pas plus dur."),
               ("Je dois supprimer ce que j'aime pour maigrir.","Sans marge, aucun plan ne tient 12 semaines.")]
    h += f'''
<section class="uhero">
  {img(p,"coaching-developpe","Thomas guide un client au développé couché à Basic-Fit",cls="",eager=True,sizes="100vw",style="object-position:40% 35%")}
  <div class="wrap">
    <span class="tag">Coaching · Corps</span>
    <h1>Tiens enfin, cette fois.</h1>
    <p class="lead">Pour les hommes de 30 à 45 ans, avec un travail et une famille, qui ont déjà essayé et abandonné. 12 semaines, 3 séances par semaine, sans régime.</p>
    <div class="ctas"><a class="btn btn-bone" href="#" data-lien="calendly">Réserver mon appel de 15 min <span class="ar">→</span></a><a class="btn btn-line" href="#offre">Voir l'offre</a></div>
  </div>
</section>

<section class="sec"><div class="wrap grid2">
  <div class="rv">
    <p class="k acc">À qui je m'adresse</p>
    <h2 class="mt-s">Tu as déjà essayé trois fois.</h2>
    <ul class="checks">
      <li>Tu as été sportif avant 30 ans. Depuis, les reprises ne tiennent pas.</li>
      <li>Tu as trois créneaux par semaine au mieux, et ils bougent tout le temps.</li>
      <li>Le dos tire, le souffle est court, tu as quelques kilos de trop.</li>
      <li>Tu as payé une salle en janvier et arrêté en mars.</li>
      <li>Ou tu t'entraînes encore, mais tes charges ne bougent plus depuis des mois.</li>
    </ul>
  </div>
  <div class="rv prose">
    <p class="k acc">Le vrai problème</p>
    <h2 class="mt-s">Tu n'as pas manqué de discipline.</h2>
    <p>Tu as suivi un plan calibré pour quelqu'un d'autre : six séances par semaine, des repas pesés, zéro imprévu. Tu tiens six semaines. Un enfant tombe malade, tu sautes trois séances, tu arrêtes.</p>
    <p>Le problème n'était ni ta volonté, ni ta génétique, ni ton âge. C'était le plan.</p>
  </div>
</div></section>

<section class="sec alt"><div class="wrap">
  <div class="head rv"><p class="k acc">Ce qu'on croit, ce qui est vrai</p><h2>Cinq idées qui t'ont fait lâcher.</h2></div>
  <div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))">
    {"".join(f'<article class="card rv"><p style="text-decoration:line-through;text-decoration-color:var(--orange)">{a}</p><h3 class="mt-s" style="font-size:22px">{b}</h3></article>' for a,b in beliefs)}
  </div>
</div></section>

<section class="sec navy"><div class="wrap">
  <div class="head rv"><p class="k">Ma façon de faire</p><h2>Un plan qui survit à ta vraie vie.</h2><p class="lead" style="color:#C3CCDB">On ne construit pas un corps avec des séances isolées. On le construit pièce par pièce, dans un ordre précis, avec un plan tracé à l'avance.</p></div>
  <div class="steps row">
    <div class="step rv"><h3>Le Bilan de structure</h3><p>Ta vie réelle : tes créneaux, ton matériel, ton point de départ, tes douleurs. Le plan part de là, pas d'un modèle.</p></div>
    <div class="step rv"><h3>La Feuille de route</h3><p>Tes 12 semaines écrites dès la semaine 1, chaque semaine avec une intention. Tu sais toujours où tu vas.</p></div>
    <div class="step rv"><h3>L'ajustement chaque semaine</h3><p>Je lis tes séances dans l'app et j'ajuste à partir de ce que tu as vraiment fait, pas de ce que tu étais censé faire.</p></div>
  </div>
  <div class="grid2 mt-l">
    <div class="rv prose">
      <h3 style="font-size:clamp(26px,3vw,34px)">Le Plan de secours</h3>
      <p>C'est ce qui change tout. Ton plan prévoit les semaines où ta vie déraille : un enfant malade, un déplacement, une nuit blanche. Au lieu de s'écrouler, il bascule sur le Minimum utile : la séance de 25 minutes qui garde le cap.</p>
      <p>Pas de comptage de calories. Pas d'aliment interdit. Un plan alimentaire construit sur des plats que tu manges déjà.</p>
    </div>
    <div class="ba rv">
      <figure>{img(p,"coaching-squat","Thomas corrige la position d'un client au squat",sizes="(min-width:900px) 25vw, 50vw")}</figure>
      <figure>{img(p,"coach-dos","Thomas de dos, polo marqué COACH",sizes="(min-width:900px) 25vw, 50vw")}</figure>
    </div>
  </div>
</div></section>

<section class="sec dark"><div class="wrap grid2">
  <div class="rv prose">
    <p class="k">Qui va te coacher</p>
    <h2 class="mt-s">52 kg à 14 ans. 92 kg aujourd'hui.</h2>
    <p>Je suis diplômé STAPS. Je coache en salle à Basic-Fit Paris 19e et en ligne. J'ai construit mon corps en neuf ans, en faisant toutes les erreurs : tester mon max à chaque séance, copier des programmes d'athlètes, tout arrêter après une mauvaise semaine.</p>
    <p>Je suis aussi marié et papa d'un bébé. Je sais ce qu'est une nuit coupée avant une séance.</p>
    <div class="marks sm mt">
      <div><b>+100 kg</b><span>de lest aux dips</span></div>
      <div><b>+60 kg</b><span>de lest aux tractions</span></div>
    </div>
  </div>
  <div class="ba rv">
    <figure>{img(p,"dips-lestes","Dips avec 100 kg de lest",sizes="(min-width:900px) 25vw, 50vw")}</figure>
    <figure>{img(p,"tractions-lestees","Traction avec 60 kg de lest",sizes="(min-width:900px) 25vw, 50vw")}</figure>
  </div>
</div></section>

<section class="sec" id="offre"><div class="wrap">
  <div class="head rv"><p class="k acc">L'offre</p><h2>Un cycle. Pas un abonnement.</h2></div>
  <div class="offers">
    <article class="offer main rv">
      <span class="badge"><span data-fondateur="oui">Tarif fondateur jusqu'au <span data-prix="coaching.fin">31 décembre 2026</span></span><span data-fondateur="non" hidden>12 semaines</span></span>
      <h3>Coaching 12 semaines</h3>
      <p class="price"><span data-prix="coaching.actuel">790 €</span><s data-fondateur="oui" data-prix="coaching.normal">1 600 €</s></p>
      <p class="pnote">En une fois, ou en <span data-prix="coaching.versements">4</span> fois <span data-prix="coaching.mensuel">197,50 €</span>. <span data-fondateur="oui">Contre ton retour honnête à la fin.</span></p>
      <ul>
        <li>Bilan de structure et mesures de départ</li>
        <li>Feuille de route des 12 semaines</li>
        <li>Séances dans l'app TB my Coach, lues et ajustées chaque semaine</li>
        <li>Check-in WhatsApp chaque semaine</li>
        <li>Un bilan visio de 30 minutes chaque mois</li>
        <li>Plan alimentaire sur des plats, Minimum utile, Plan de secours</li>
      </ul>
      <div class="btns">
        <a class="btn btn-acc" href="#" data-lien="calendly">Réserver mon appel de 15 min <span class="ar">→</span></a>
        <a class="btn btn-line" href="#" data-lien="offres.coaching.stripe1x">Je suis décidé : payer en une fois</a>
        <a class="btn btn-line" href="#" data-lien="offres.coaching.stripe4x">Payer en <span data-prix="coaching.versements">4</span> fois</a>
      </div>
    </article>
    <article class="offer rv">
      <span class="badge">En autonomie</span>
      <h3>App TB my Coach</h3>
      <p class="price"><span data-prix="app.prix">19,99 €</span><small style="font-size:.38em;color:var(--ink-2)"> / mois</small></p>
      <p class="pnote"><span data-prix="app.essai">14</span> jours de Premium offerts, sans carte bancaire.</p>
      <ul>
        <li>Ton programme et ton carnet d'entraînement</li>
        <li>Suivi des charges, des mesures et des photos</li>
        <li>Journal alimentaire</li>
        <li>Sans engagement</li>
      </ul>
      <div class="btns"><a class="btn btn-ink" href="#" data-lien="app">Essayer 14 jours <span class="ar">→</span></a></div>
    </article>
  </div>
  <p class="small mt rv" style="max-width:70ch">Pas compris : modules vidéo, disponibilité 24 h/24, séances en salle (possibles à Basic-Fit Paris 19e, facturées à part). Aucun résultat n'est garanti : tes progrès dépendent de ta régularité, de ton sommeil et de ta santé. Si je ne suis pas la bonne solution pour toi, je te le dirai pendant l'appel.</p>
</div></section>

<section class="sec alt"><div class="wrap">
  <div class="rbox rv" data-u="coaching">
    <div><p class="k acc">Gratuit</p><h2 class="mt-s">12 ressources pour reprendre en main.</h2><p class="mt-s" style="color:var(--ink-2)">Des repères concrets, à lire en 10 minutes. Tu choisis, tu reçois tout de suite.</p><a class="btn btn-ink mt" href="{p}ressources/?u=coaching">Toute la bibliothèque <span class="ar">→</span></a></div>
    <div class="rlist">{res_links(p,"coaching",6)}</div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="head center rv"><p class="k acc">Questions</p><h2>Avant de réserver ton appel</h2></div>
  <div class="faq rv">
    <details><summary>Je n'ai vraiment que 3 heures par semaine.</summary><div>C'est le cadre prévu : 3 séances d'environ une heure, une 4e facultative. Les jours où tu n'as que 25 minutes, tu fais le Minimum utile.</div></details>
    <details><summary>Je m'entraîne à la maison, pas en salle.</summary><div>Le Bilan de structure part de ton matériel. On en parle pendant l'appel pour vérifier que c'est suffisant pour ton objectif.</div></details>
    <details><summary>Je vais devoir compter mes calories ?</summary><div>Non. Pas de pesée, pas d'aliment interdit. Ton plan alimentaire est construit sur des plats, avec une marge pour la vie de famille et les restaurants.</div></details>
    <details><summary>Et si je rate une semaine ?</summary><div>Elle est prévue. Le Plan de secours prend le relais et la Feuille de route s'ajuste. Une semaine ratée ne fait pas tomber le cycle.</div></details>
    <details><summary>Tu as 23 ans. Tu peux comprendre ma vie ?</summary><div>Je suis marié, papa d'un nourrisson et beau-père. Je connais les nuits coupées et les semaines qui débordent. Et je n'ai pas besoin d'avoir 40 ans pour lire tes séances et ajuster ton plan : c'est mon métier.</div></details>
    <details><summary>J'ai mal au dos ou aux genoux.</summary><div>On adapte les mouvements et la charge. Si une douleur demande un avis médical, je te demande de consulter avant de commencer. Je ne remplace pas un médecin ni un kiné.</div></details>
    <details><summary>Comment se passe le paiement ?</summary><div>En une fois ou en 4 fois, par carte, via un lien de paiement sécurisé Stripe. Les conditions sont dans les <a href="{p}cgv/">CGV</a>.</div></details>
  </div>
</div></section>

<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="cta-band rv">
    <div><h2>15 minutes pour savoir si c'est pour toi.</h2><p class="mt-s">On regarde ta situation, ce que tu as déjà essayé, ton emploi du temps. Je te dis honnêtement si je peux t'aider.</p></div>
    <a class="btn btn-bone" href="#" data-lien="calendly">Réserver mon appel <span class="ar">→</span></a>
  </div>
</div></section>
'''
    h += foot(p)
    page("coaching/index.html", h)


# ---------------------------------------------------------------- PIANO
def piano():
    p = "../"
    h = head(p, "Piano à l'oreille pour la louange · Thomas Boulet",
             "Apprendre à jouer du piano à l'oreille pour accompagner la louange, sans partition. Formation en préparation : inscris-toi sur la liste d'attente.",
             "piano", "piano", og="og-piano")
    h += nav(p, "piano")
    h += f'''
<section class="uhero">
  {img(p,"piano-scene","Thomas joue du clavier sur scène pendant la louange, lumières bleues",cls="",eager=True,sizes="100vw",style="object-position:60% 35%")}
  <div class="wrap">
    <span class="tag">Piano · Âme</span>
    <h1>Joue à l'oreille. Sers la louange.</h1>
    <p class="lead">Apprendre le piano sans partition, pour accompagner le chant de ton église. La formation arrive bientôt.</p>
    <div class="ctas">{wait_btn("attente-piano","Formation piano à l'oreille",cls="btn btn-bone",label="Rejoindre la liste d'attente")}</div>
  </div>
</section>

<section class="sec"><div class="wrap grid2">
  <div class="rv">
    <p class="k acc">À qui je m'adresse</p>
    <h2 class="mt-s">Tu veux jouer, pas déchiffrer.</h2>
    <ul class="checks">
      <li>Tu connais quelques accords, mais tu bloques dès qu'il faut accompagner un chant.</li>
      <li>Tu ne lis pas la partition et tu n'as pas envie d'y passer trois ans.</li>
      <li>Tu rêves de jouer dans le groupe de louange de ton église.</li>
      <li>Tu as un clavier à la maison qui prend la poussière.</li>
    </ul>
  </div>
  <div class="rv prose">
    <p class="k acc">Mon parcours</p>
    <h2 class="mt-s">J'ai appris sur YouTube.</h2>
    <p>Personne ne m'a appris le solfège. J'ai appris le piano seul, en vidéo, en écoutant et en recommençant. Le 18 février 2024, j'ai conduit la louange pour la première fois. Moi, le garçon timide.</p>
    <p>Je lis encore mal une partition. Et pourtant je joue chaque semaine. C'est ce chemin-là que je veux te montrer.</p>
    <p class="quote">« Car ce n'est pas un esprit de timidité que Dieu nous a donné, mais un esprit de force, d'amour et de sagesse. »<small>2 Timothée 1:7</small></p>
  </div>
</div></section>

<section class="sec dark"><div class="wrap">
  <div class="head rv"><p class="k">Ma façon de faire</p><h2>L'oreille d'abord. La théorie ensuite.</h2></div>
  <div class="grid3">
    <article class="card rv" style="background:rgba(255,255,255,.05);border-color:var(--dline)"><div class="ico" style="background:rgba(168,137,207,.18);color:var(--lilas)">{I["ear"]}</div><h3>Entendre</h3><p style="color:#CFC8BC">Reconnaître la tonalité d'un chant, repérer les accords qui reviennent, retrouver une mélodie.</p></article>
    <article class="card rv" style="background:rgba(255,255,255,.05);border-color:var(--dline)"><div class="ico" style="background:rgba(168,137,207,.18);color:var(--lilas)">{I["keys"]}</div><h3>Accompagner</h3><p style="color:#CFC8BC">Les accords, les renversements et les progressions des chants de louange. Des rythmes simples pour la main gauche.</p></article>
    <article class="card rv" style="background:rgba(255,255,255,.05);border-color:var(--dline)"><div class="ico" style="background:rgba(168,137,207,.18);color:var(--lilas)">{I["users"]}</div><h3>Jouer en groupe</h3><p style="color:#CFC8BC">Laisser de la place au chant, suivre le conducteur, transposer, tenir quand un musicien se trompe.</p></article>
  </div>
  <div class="strip rv">
    <figure>{img(p,"piano-nord-face","Thomas au clavier Nord rouge",sizes="(min-width:640px) 25vw, 50vw")}</figure>
    <figure>{img(p,"guitare-louange","Thomas à la guitare pendant une répétition",sizes="(min-width:640px) 25vw, 50vw")}</figure>
    <figure>{img(p,"piano-maison","Thomas au piano à la maison",sizes="(min-width:640px) 25vw, 50vw")}</figure>
    <figure>{img(p,"guitare-ami","Thomas joue de la guitare pendant qu'un ami chante",sizes="(min-width:640px) 25vw, 50vw")}</figure>
  </div>
</div></section>

<section class="sec" data-u="piano"><div class="wrap">
  <div class="offers">
    <article class="offer soon-o rv">
      <span class="badge">Bientôt</span>
      <h3>Formation piano à l'oreille</h3>
      <p class="mt-s" style="color:var(--ink-2)">Une formation en vidéo, par niveaux, du premier accord à l'accompagnement d'un chant complet en groupe.</p>
      <ul><li>Débutant, intermédiaire, avancé</li><li>Notes, intervalles, gammes et accords, expliqués simplement</li><li>Des chants de louange pour pratiquer</li></ul>
      <div class="btns"><div data-statut="piano:bientot">{wait_btn("attente-piano","Formation piano à l'oreille",cls="btn btn-acc btn-wide")}</div><div data-statut="piano:ouvert" hidden><a class="btn btn-acc btn-wide" href="#" data-lien="offres.piano.stripe">Rejoindre <span class="ar">→</span></a></div></div>
    </article>
    <div class="rv prose" style="align-self:center">
      <h2>Inscris-toi, je te préviens.</h2>
      <p>Tu recevras un e-mail à l'ouverture, avant tout le monde. Et en attendant, suis le compte piano sur Instagram.</p>
      <div class="ctas"><a class="btn btn-line" href="#" data-lien="instagram.piano">Le compte piano <span class="ar">→</span></a></div>
    </div>
  </div>
</div></section>

<section class="sec alt"><div class="wrap">
  <div class="head center rv"><p class="k acc">Questions</p><h2>Avant de t'inscrire</h2></div>
  <div class="faq rv">
    <details><summary>Je pars de zéro. C'est possible ?</summary><div>Oui. Le premier niveau part du clavier vide : où sont les notes, comment poser les mains, ton premier accord.</div></details>
    <details><summary>Il me faut un vrai piano ?</summary><div>Non. Un clavier de 61 touches suffit pour commencer. Un clavier avec des touches lestées est plus confortable si tu peux.</div></details>
    <details><summary>C'est seulement pour les chrétiens ?</summary><div>La formation est pensée pour la louange et utilise des chants d'église. Si tu veux juste apprendre à jouer à l'oreille, elle te servira aussi.</div></details>
  </div>
</div></section>
'''
    h += foot(p)
    page("piano/index.html", h)


# ---------------------------------------------------------------- RESSOURCES
def ressources():
    p = "../"
    data = [{k: c[k] for k in ("slug", "univers", "domaine", "titre", "probleme", "lien")} for c in CAT]
    h = head(p, "Ressources gratuites · Thomas Boulet",
             "20 ressources gratuites à lire en 10 minutes : reprendre le sport, dos, stagnation, nutrition sans régime, discipline, pureté, mariage, foi, budget.",
             "ressources", og="og-ressources")
    h += nav(p, "ressources")
    h += f'''
<section class="sec-tight" style="padding-bottom:20px"><div class="wrap">
  <p class="k">Bibliothèque gratuite</p>
  <h1 class="mt-s" style="font-size:clamp(40px,7vw,72px);max-width:16ch">Choisis ce qui te parle. <em>Reçois-le</em> tout de suite.</h1>
  <p class="lead mt">Chaque ressource se lit en 10 minutes et te donne des repères concrets. Prénom et e-mail, et elle s'ouvre.</p>
</div></section>

<section class="sec" style="padding-top:20px"><div class="wrap">
  <div class="filters">
    <div class="chips" role="group" aria-label="Univers">
      <button class="chip" type="button" data-u="tout" aria-pressed="true">Tout</button>
      <button class="chip" type="button" data-u="coaching" aria-pressed="false">Coaching</button>
      <button class="chip" type="button" data-u="ecclesia" aria-pressed="false">Ecclesia</button>
      <button class="chip" type="button" data-u="piano" aria-pressed="false">Piano</button>
    </div>
    <label><span class="hp">Domaine</span><select class="sel" id="dom" aria-label="Domaine"><option value="">Tous les domaines</option></select></label>
  </div>
  <p class="small" id="count" aria-live="polite"></p>
  <div class="rgrid mt-s" id="grid"></div>
</div></section>

<script id="cat" type="application/json">{json.dumps(data, ensure_ascii=False)}</script>
'''
    h += foot(p, scripts=f'<script src="{p}assets/js/ressources.js?v=1"></script>\n')
    page("ressources/index.html", h)


if __name__ == "__main__":
    accueil(); ecclesia(); coaching(); piano(); ressources()
    print("ok")

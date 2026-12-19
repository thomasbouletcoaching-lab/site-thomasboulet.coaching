# -*- coding: utf-8 -*-
"""Catalogue de la boutique. Modifier ici, puis lancer : python3 outils/boutique_build.py

Champs :
  id        : adresse de la page (/boutique/<id>/)
  dom       : domaine (voir DOMAINES)
  type      : E-book, Google Sheet, Template Notion, Programme, Défi 40 jours, Formation, Accompagnement, Application, Pack
  titre, promesse, pour, pas_pour, contenu (liste), resultat, faq (liste de (question, réponse)), ensuite (id d'un autre produit)
  prix      : texte affiché (« 0 € », « 12 € », « Prix à venir »…)
  gratuit   : True / False
  statut    : "dispo" (achetable ou téléchargeable) ou "bientot" (liste d'attente)
  action    : ("ressource", "purete")  -> ouvre la ressource gratuite existante
              ("attente", "attente-boutique") -> liste d'attente (slug présent dans site_catalogue)
              ("lien", "https://buy.stripe.com/...") -> lien de paiement Stripe
              ("page", "../../coaching/") -> page existante du site
  vedette   : True pour la mettre en avant en haut de la boutique
"""

DOMAINES = {
    "foi":      ("Foi et Bible", "#C9962F"),
    "liberte":  ("Liberté", "#B8642E"),
    "amour":    ("Mariage et couple", "#A8473A"),
    "corps":    ("Corps et nutrition", "#E66A28"),
    "finances": ("Finances et organisation", "#3D6B52"),
    "piano":    ("Piano et louange", "#7B5BA6"),
}

CHARTE = "Si l'argent est un obstacle, écris-moi : personne ne sera empêché."

P = []
def add(**k):
    k.setdefault("pas_pour", "")
    k.setdefault("faq", [])
    k.setdefault("ensuite", "")
    k.setdefault("vedette", False)
    k.setdefault("resultat", "")
    k.setdefault("pour", "")
    P.append(k)

AB = ("attente", "attente-boutique")

# Liens de paiement Stripe (compte « Thomas Boulet Transformation », créés le 12/12/2026).
# Un produit passe en vente quand son statut est "dispo" ET que son fichier est prêt (voir FICHIERS).
STRIPE = {
    "planificateur-budgetaire": "https://buy.stripe.com/dRm14m33uf3E4iG1DaeUU0V",
    "mon-budget-selon-la-bible": "https://buy.stripe.com/28EeVccE408K9D06XueUU0W",
    "calculateur-1rm": "https://buy.stripe.com/3cI28qavWdZA02q95CeUU0X",
    "tableau-habitudes-90-jours": "https://buy.stripe.com/14A7sK33u4p03eC81yeUU0Y",
    "tracker-entrainement-alimentation": "https://buy.stripe.com/7sYeVccE46x86qO2HeeUU0Z",
    "plan-anti-rechute": "https://buy.stripe.com/eVq14mavWbRs5mKdlSeUU06",
    "partenaire-redevabilite": "https://buy.stripe.com/9B66oGdI86x8g1o1DaeUU07",
    "ecrans-et-dopamine": "https://buy.stripe.com/5kQeVc0Vm1cO6qO5TqeUU08",
    "trente-jours-de-priere": "https://buy.stripe.com/8x25kC7jKf3E2aygy4eUU09",
    "jeune-guide-pratique": "https://buy.stripe.com/bJe8wO33u4p04iGchOeUU0a",
    "lire-la-bible": "https://buy.stripe.com/28E5kCbA02gS8yW81yeUU0b",
    "nutrition-simple": "https://buy.stripe.com/5kQ14mdI81cO2ay81yeUU0c",
    "routine-du-matin": "https://buy.stripe.com/3cIcN47jK7Bc4iG2HeeUU0d",
    "cinquante-repas-proteines": "https://buy.stripe.com/dRm00i1Zq4p0eXk0z6eUU0e",
    "cinquante-questions-fiancailles": "https://buy.stripe.com/6oUaEW1Zq9Jk5mK2HeeUU0f",
    "trente-jours-aimer-ta-femme": "https://buy.stripe.com/8x2cN40Vm08KeXk6XueUU0g",
    "celibat-salle-d-attente": "https://buy.stripe.com/bJe7sKavW7BceXkdlSeUU0h",
    "ecrire-ton-temoignage": "https://buy.stripe.com/bJe9AS6fG08KbL8bdKeUU0i",
    "donner-generosite": "https://buy.stripe.com/8x26oG7jKbRs9D0bdKeUU0j",
    "batir-pour-l-eternite": "https://buy.stripe.com/7sYfZg33u8Fg6qO3LieUU0k",
    "vanite-ou-eternite": "https://buy.stripe.com/9B66oG5bC08K16ugy4eUU0l",
    "cent-versets": "https://buy.stripe.com/bJe28q7jK7Bc9D02HeeUU0m",
    "progressions-accords-louange": "https://buy.stripe.com/aFa9AS47y3kW3eC6XueUU0n",
    "grilles-20-cantiques": "https://buy.stripe.com/eVq14m8nOcVw7uS1DaeUU0o",
    "guide-complet-musculation": "https://buy.stripe.com/eVq9AS5bC5t4dTgepWeUU0p",
    "nutrition-du-sportif": "https://buy.stripe.com/eVq4gyavW5t44iG3LieUU0q",
    "jouer-a-l-oreille": "https://buy.stripe.com/00weVc6fGf3E7uS2HeeUU0r",
    "bibliotheque-homme-de-dieu": "https://buy.stripe.com/5kQ9AS33u1cO8yW0z6eUU0s",
    "sbd-mastery": "https://buy.stripe.com/5kQdR8cE42gSeXk5TqeUU0t",
    "cycle-base-12-semaines": "https://buy.stripe.com/bJe28q33u9Jk4iGfu0eUU0u",
    "preparer-son-mariage": "https://buy.stripe.com/4gMfZg7jKdZA6qO4PmeUU0v",
    "preparer-le-mariage-a-deux": "https://buy.stripe.com/bJefZg47ycVw02qfu0eUU0w",
    "restaurer-son-mariage": "https://buy.stripe.com/aFa5kC7jK9JkbL82HeeUU0x",
    "apprendre-le-piano": "https://buy.stripe.com/7sY7sK47y1cO8yWgy4eUU0y",
    "defi-relation-avec-dieu": "https://buy.stripe.com/cNieVceMc7Bc2aydlSeUU0z",
    "defi-liberte": "https://buy.stripe.com/9B64gy7jK7Bc02q81yeUU0A",
    "defi-corps": "https://buy.stripe.com/5kQ7sK33u08K9D02HeeUU0B",
    "defi-mariage": "https://buy.stripe.com/6oU6oG9rSdZAbL84PmeUU0C",
    "defi-mission": "https://buy.stripe.com/3cI4gyfQg6x8g1o0z6eUU0D",
    "temple-reprendre": "https://buy.stripe.com/dRm3cu47ybRs6qO0z6eUU0I",
    "temple-fonder": "https://buy.stripe.com/4gMaEWdI86x8dTggy4eUU0J",
    "temple-construire": "https://buy.stripe.com/5kQ9AS33u7BcaH45TqeUU0K",
    "temple-forger": "https://buy.stripe.com/14AfZgeMc2gS5mK1DaeUU0L",
    "cap-secher": "https://buy.stripe.com/14AbJ09rS8Fg4iG3LieUU0M",
    "cap-se-construire": "https://buy.stripe.com/4gM14mfQgg7I02qdlSeUU0N",
    "cap-devenir-fort": "https://buy.stripe.com/cNi5kCeMcg7IeXkfu0eUU0O",
    "cap-sec-et-muscle": "https://buy.stripe.com/bJefZg47ycVwaH495CeUU0P",
    "cap-retrouver-la-forme": "https://buy.stripe.com/7sY9AS1ZqaNodTgepWeUU0Q",
    "cap-athlete-hybride": "https://buy.stripe.com/fZudR86fGg7IcPcdlSeUU0R",
    "cap-maitrise-poids-du-corps": "https://buy.stripe.com/4gM6oGcE4bRs02q1DaeUU0S",
    "parcours-temple": "https://buy.stripe.com/28E7sK0Vm1cO7uSfu0eUU0T",
    "bibliotheque-temple": "https://buy.stripe.com/cNi14mdI8dZAbL84PmeUU0U",
}
# Lien de téléchargement remis après paiement (page /merci/?produit=id). Vide = pas encore en vente.
FICHIERS = {}
# Produits payants livrés par la fonction Supabase « livraison » (PDF dans le stockage privé « ebooks »).
PRETS = {"plan-anti-rechute", "partenaire-redevabilite", "ecrans-et-dopamine", "trente-jours-de-priere", "jeune-guide-pratique",
    "lire-la-bible", "nutrition-simple", "routine-du-matin", "cinquante-repas-proteines", "cinquante-questions-fiancailles",
    "trente-jours-aimer-ta-femme", "celibat-salle-d-attente", "ecrire-ton-temoignage", "donner-generosite", "batir-pour-l-eternite",
    "vanite-ou-eternite", "cent-versets", "progressions-accords-louange", "grilles-20-cantiques", "guide-complet-musculation",
    "nutrition-du-sportif", "jouer-a-l-oreille", "bibliotheque-homme-de-dieu", "sbd-mastery",
    "temple-reprendre", "temple-fonder", "temple-construire", "temple-forger", "cap-secher", "cap-se-construire", "cap-devenir-fort",
    "cap-sec-et-muscle", "cap-retrouver-la-forme", "cap-athlete-hybride", "cap-maitrise-poids-du-corps", "parcours-temple", "bibliotheque-temple",
    "planificateur-budgetaire", "mon-budget-selon-la-bible", "calculateur-1rm", "tableau-habitudes-90-jours", "tracker-entrainement-alimentation", "cycle-base-12-semaines"}
# Guides gratuits en PDF (site_catalogue Supabase, envoyés par e-mail via le formulaire).
GRATUITS_PDF = {"jean-21-jours", "partager-l-evangile", "trouver-tes-dons", "se-preparer-a-rencontrer-sa-femme", "quatre-accords",
    "bible-en-un-an", "bien-debuter-musculation", "calcule-tes-besoins", "se-construire-4-semaines"}

# ======================= FORMATIONS ET ACCOMPAGNEMENT =======================
add(id="rencontrer-jesus", dom="foi", type="Formation", titre="Rencontrer Jésus", prix="0 €", gratuit=True, statut="bientot",
    action=("attente", "attente-jesus"), vedette=True,
    promesse="Découvrir qui est Jésus, simplement, sans jargon.",
    pour="Celui qui ne connaît pas Jésus, ou qui se pose des questions.",
    contenu=["10 modules en vidéo", "Une fiche par module", "Le plan de lecture « Jean en 21 jours »"],
    resultat="Comprendre l'Évangile, et pouvoir faire un choix libre.",
    faq=[("Je ne suis pas croyant.", "C'est justement pour toi."), ("C'est vraiment gratuit ?", "Oui. L'Évangile reste gratuit, toujours.")],
    ensuite="jean-21-jours")
add(id="formation-ecclesia", dom="foi", type="Formation", titre="Formation Ecclesia", prix="297 € TTC · tarif de référence", gratuit=False, statut="bientot",
    action=("page", "../../ecclesia/"), vedette=True,
    promesse="Le parcours complet de l'homme de Dieu : corps, âme et esprit.",
    pour="Les hommes, croyants ou non, qui veulent devenir solides dans tous les domaines.",
    contenu=["77 leçons en 12 parcours : rencontre, guérison, renouvellement, construction, envoi", "Les 5 défis de 40 jours", "Toute la bibliothèque de ressources", "12 mois de communauté (la Fraternité) et 1 live par mois", "Accès aux vidéos à vie"],
    resultat="Un homme debout : libre, discipliné, présent pour sa famille, envoyé.",
    faq=[("Quel est le tarif ?", "297 € TTC, tarif de référence. Les modalités de règlement seront confirmées avant l'ouverture des inscriptions.")],
    ensuite="fraternite-ecclesia")
add(id="fraternite-ecclesia", dom="foi", type="Accompagnement", titre="La Fraternité Ecclesia", prix="49 € / mois", gratuit=False, statut="bientot",
    action=("attente", "attente-ecclesia"),
    promesse="La communauté et du contenu nouveau chaque mois, pour ne plus avancer seul.",
    pour="Celui qui veut commencer petit, et les anciens de la formation après leurs 12 mois inclus.",
    contenu=["1 enseignement par mois sur un thème", "1 défi court par mois (7 à 10 jours)", "1 live par mois", "La communauté, les binômes, la prière", "2 e-books ou outils par trimestre"],
    resultat="Un rythme, des frères, et la Parole au centre chaque mois.",
    faq=[("Je peux arrêter quand je veux ?", "Oui, la résiliation se fait en un clic."), ("Existe-t-il une formule annuelle ?", "Oui : 490 € par an.")],
    ensuite="formation-ecclesia")
add(id="coaching-12-semaines", dom="corps", type="Accompagnement", titre="Coaching 12 semaines · Méthode TEMPLE", prix="1 200 € TTC · sur candidature", gratuit=False, statut="dispo",
    action=("page", "../../coaching/#offre"), vedette=True,
    promesse="En 12 semaines : plus fort, plus sec et plus discipliné, sans régime, en 3 séances par semaine. Le corps d'abord, l'homme avec.",
    pour="Les hommes qui ont déjà essayé et abandonné, et qui veulent un plan qui tient dans leur vraie vie.",
    pas_pour="Celui qui cherche un résultat express, ou qui ne veut pas remplir son bilan chaque semaine.",
    contenu=["Programme écrit pour toi dans l'app TB my Coach", "Plan alimentaire sur de vrais plats, sans régime", "Un bilan chaque semaine, avec mon retour écrit sous 48 h", "3 appels visio de 30 minutes", "Correction de tes mouvements sur vidéo", "Bonus : défi de 40 jours Corps, 12 méditations « Le corps, temple », concours de transformation"],
    resultat="Un corps plus fort, une routine qui tient, et un homme qui tient sa parole.",
    faq=[("Combien de places ?", "10 hommes en même temps, sur candidature : on commence par un appel de 15 minutes."), ("Comment se passe le règlement ?", "Aucun paiement n'est demandé sur ce site. Les modalités te sont confirmées par écrit après l'appel."), ("Et si je ne progresse pas ?", "Garantie Tenue : si tu as fait tes séances et rempli tes 12 bilans sans progresser, je te suis un mois de plus, gratuitement.")],
    ensuite="app-tb-my-coach")
add(id="app-tb-my-coach", dom="corps", type="Application", titre="App TB my Coach Premium", prix="19,99 € / mois", gratuit=False, statut="dispo",
    action=("page", "../../coaching/"),
    promesse="Ton programme, ton carnet et ton suivi, dans ta poche.",
    pour="Celui qui veut s'entraîner en autonomie avec un vrai programme.",
    contenu=["Programmes et carnet d'entraînement", "Journal alimentaire", "Suivi des progrès", "14 jours d'essai offerts"],
    resultat="Des séances claires, et des progrès que tu vois.",
    ensuite="coaching-12-semaines")
add(id="preparer-son-mariage", dom="amour", type="Formation", titre="Préparer son mariage", prix="Tarif à confirmer", gratuit=False, statut="bientot",
    action=("attente", "attente-mariage"), vedette=True,
    promesse="Deviens l'homme avant de chercher la femme : 8 modules pour te préparer au mariage avec Dieu au centre.",
    pour="Le célibataire qui veut se préparer, l'homme en couple sérieux, le fiancé.",
    pas_pour="Celui qui cherche une technique de séduction.",
    contenu=["Devenir l'homme avant de chercher la femme", "Pureté, liberté, guérison", "Relation avec Dieu, dons, appel", "Corps et santé", "Le mariage selon la Bible", "Reconnaître, approcher, fréquenter", "Les fiançailles", "Préparer le foyer"],
    resultat="Arriver au mariage sans offrir tes blessures, tes habitudes envahissantes et tes flous à ta femme dès le premier jour.",
    faq=[("Je ne suis même pas en couple.", "C'est le meilleur moment : tu as le temps de te construire."), ("On a déjà la préparation de l'église.", "Très bien, garde-la. Cette formation travaille surtout l'homme que tu deviens."), ("Je n'ai pas le temps.", "Une leçon par semaine, 20 à 30 minutes.")],
    ensuite="preparer-le-mariage-a-deux")
add(id="preparer-le-mariage-a-deux", dom="amour", type="Formation", titre="Préparer le mariage à deux", prix="297 € par couple", gratuit=False, statut="bientot",
    action=("attente", "attente-couple"),
    promesse="Préparez votre mariage, pas seulement votre fête.",
    pour="Les fiancés, ou les couples sérieux qui pensent au mariage.",
    pas_pour="Les couples en crise grave (violence, difficultés de maîtrise de soi très lourdes) : il faut d'abord un accompagnement professionnel.",
    contenu=["Le mariage selon Dieu", "Se connaître", "Communication et conflits", "La pureté pendant les fiançailles", "Argent et projets", "Les familles d'origine", "L'intimité dans le mariage", "Une vision commune"],
    resultat="Commencer votre mariage sur le roc, en ayant parlé de tout.",
    faq=[("On s'entend très bien.", "Tant mieux. La préparation, c'est pour garder ce que vous avez."), ("Mon ou ma fiancé(e) n'est pas motivé(e).", "Commence par la formation homme, puis proposez-la ensemble.")],
    ensuite="restaurer-son-mariage")
add(id="restaurer-son-mariage", dom="amour", type="Formation", titre="Restaurer son mariage", prix="297 € par couple", gratuit=False, statut="bientot",
    action=("attente", "attente-couple"),
    promesse="7 étapes à vivre à deux pour revenir à Dieu, pardonner, se reparler et rebâtir.",
    pour="Les couples mariés fatigués, éloignés ou blessés, même si un seul des deux commence.",
    pas_pour="Les situations de violence ou de danger : cherchez d'abord de l'aide.",
    contenu=["Revenir à Dieu ensemble", "Les rôles du mari et de la femme", "Pardon et blessures", "Communication", "Ne pas se priver l'un de l'autre", "Les familles recomposées", "Rebâtir une vision"],
    resultat="Un couple qui se retrouve, avec Dieu au centre.",
    faq=[("Mon conjoint ne veut pas.", "Commence seul : un cœur qui revient à Dieu change l'atmosphère d'une maison."), ("Ça remplace un conseiller conjugal ?", "Non. Cette formation ne remplace pas un professionnel.")],
    ensuite="trente-jours-aimer-ta-femme")
add(id="apprendre-le-piano", dom="piano", type="Formation", titre="Apprendre le piano pour la louange", prix="297 € TTC · tarif de référence", gratuit=False, statut="bientot",
    action=("attente", "attente-piano"), vedette=True,
    promesse="Accompagne la louange au piano, sans solfège : de zéro à jouer en groupe à l'église.",
    pour="Le débutant complet, ou l'ancien musicien qui veut reprendre.",
    pas_pour="Celui qui veut apprendre le classique ou le solfège.",
    contenu=["Les bases du clavier", "Les accords", "Jouer à l'oreille", "Accompagner un chant", "Progressions et voicings", "Jouer en groupe à l'église", "Bonus : les grilles de 20 cantiques"],
    resultat="Servir à la louange, 15 minutes de pratique par jour.",
    faq=[("Je n'ai pas de piano.", "Un clavier numérique d'entrée de gamme suffit."), ("Je n'ai pas d'oreille.", "L'oreille s'entraîne : c'est tout l'objet du module 3. J'ai appris seul, sur YouTube.")],
    ensuite="progressions-accords-louange")

DEFIS = [
    ("defi-relation-avec-dieu", "foi", "Défi 40 jours : Relation avec Dieu", "40 jours pour passer de la religion à une vraie relation avec Dieu.", "Celui qui va à l'église mais se sent loin de Dieu, ou qui veut commencer.", ["Un contenu débloqué chaque jour", "Un verset, un enseignement court, une action", "Une grille de suivi des 40 jours"], "trente-jours-de-priere"),
    ("defi-liberte", "liberte", "Défi 40 jours : Liberté", "40 jours pour être libre, pas seulement pour arrêter.", "L'homme qui lutte contre des comportements répétitifs (pornographie, écrans).", ["La lumière : la grâce plus forte que la honte", "Tes déclencheurs", "Remplacer", "Te tenir redevable", "Inclus : le plan anti-rechute et le guide du partenaire de redevabilité"], "plan-anti-rechute"),
    ("defi-corps", "corps", "Défi 40 jours : Corps", "40 jours pour reprendre ton corps, avec Dieu au centre.", "Le débutant, ou celui qui reprend.", ["Le corps, temple du Saint-Esprit", "Les bases de l'entraînement", "Nourrir son corps", "Sommeil et discipline", "Inclus : le programme des 40 jours, en salle ou à la maison"], "cycle-base-12-semaines"),
    ("defi-mariage", "amour", "Défi 40 jours : Préparer son mariage", "40 jours pour devenir l'homme qu'elle pourra suivre.", "Le célibataire ou le fiancé qui veut se préparer.", ["Devenir l'homme", "La pureté", "Mission et provision", "Le mariage biblique", "Reconnaître et fréquenter"], "preparer-son-mariage"),
    ("defi-mission", "foi", "Défi 40 jours : Mission", "40 jours pour découvrir pourquoi tu es sur terre.", "Celui qui avance sans direction.", ["Pourquoi je suis sur terre", "Mes dons et talents", "Mon pourquoi", "Habitudes et organisation", "Passer à l'action, et l'argent selon Dieu", "Inclus : le guide « Trouver tes dons et ton appel »"], "batir-pour-l-eternite"),
]
for i, d, t, pr, po, co, en in DEFIS:
    add(id=i, dom=d, type="Défi 40 jours", titre=t, prix="27 €", gratuit=False, statut="bientot", action=("attente", "attente-defi"),
        promesse=pr, pour=po, contenu=co, resultat="Une étape par jour, et 40 jours plus tard, une habitude qui a changé ta vie.",
        faq=[("Et si je rate un jour ?", "Tu reprends le lendemain, sans culpabilité."), ("Combien de temps par jour ?", "10 à 20 minutes.")], ensuite=en)

# ======================= OUTILS =======================
add(id="planificateur-budgetaire", dom="finances", type="Google Sheet", titre="Mon planificateur budgétaire", prix="27 €", gratuit=False, statut="bientot",
    action=AB, vedette=True,
    promesse="L'outil que j'ai construit pour gérer les finances de mon foyer, l'année où je suis devenu mari, beau-père et indépendant.",
    pour="Le couple ou l'homme qui veut savoir où va son argent, et l'indépendant qui doit séparer le pro et le perso.",
    contenu=["Saisie transaction par transaction", "Budget prévu et réel, par catégorie", "Tableau de bord du mois", "Trésorerie et objectifs d'épargne", "Une partie pro pour les indépendants"],
    resultat="Voir clair, même les mois serrés. Certains mois, il me restait moins de 300 € net : grâce à Dieu et à cet outil, nous n'avons jamais été en galère.",
    faq=[("Il faut un compte Google ?", "Oui. Tu reçois ta propre copie du Google Sheet."), ("C'est compliqué ?", "Non : tu saisis tes dépenses, le tableau fait les calculs.")],
    ensuite="mon-budget-selon-la-bible")
add(id="mon-budget-selon-la-bible", dom="finances", type="Google Sheet", titre="Mon budget selon la Bible", prix="19 €", gratuit=False, statut="bientot", action=AB,
    promesse="Savoir où va ton argent, et lui donner une mission.",
    pour="Celui qui finit le mois à zéro.",
    contenu=["Revenus et 11 catégories, la générosité en premier", "Prévu, réel, écart", "Part du revenu et reste à affecter", "Un guide pour s'en servir"],
    resultat="Un budget clair, de l'épargne, et de la générosité.",
    faq=[("Je gagne peu.", "C'est justement là que le budget aide le plus.")], ensuite="donner-generosite")
add(id="calculateur-1rm", dom="corps", type="Google Sheet", titre="Calculateur de 1RM et de charges", prix="9 €", gratuit=False, statut="bientot", action=AB,
    promesse="Connaître tes vraies charges, sans te blesser.",
    pour="Celui qui s'entraîne en salle.",
    contenu=["Ton 1RM estimé à partir d'une série de 3 à 10 répétitions", "La table des charges de 55 à 100 %", "Charges arrondies à tes disques", "Le guide d'utilisation"],
    resultat="Des séances au bon niveau : force, muscle ou endurance.",
    faq=[("C'est fiable ?", "C'est une estimation, précise entre 3 et 10 répétitions.")], ensuite="guide-complet-musculation")
add(id="tableau-habitudes-90-jours", dom="finances", type="Google Sheet", titre="Tableau d'habitudes 90 jours", prix="9 €", gratuit=False, statut="bientot", action=AB,
    promesse="Tenir tes habitudes 90 jours, case après case.",
    pour="Celui qui commence et ne finit pas.",
    contenu=["6 habitudes à renommer", "Cases à cocher et score du jour", "Taux de réussite par habitude", "Version PDF à imprimer"],
    resultat="Des habitudes ancrées.",
    faq=[("Je peux changer les habitudes ?", "Oui, elles se renomment.")], ensuite="routine-du-matin")
add(id="ma-journee-d-homme-de-dieu", dom="finances", type="Template Notion", titre="Ma journée d'homme de Dieu", prix="0 €", gratuit=True, statut="bientot", action=AB,
    promesse="Organiser ta journée autour de l'essentiel.",
    pour="Celui qui se sent débordé.",
    contenu=["Le matin avec Dieu", "Tes priorités du jour", "Le bilan du soir"],
    resultat="Des journées qui ont un sens.",
    faq=[("Il faut Notion ?", "Oui, la version gratuite suffit.")], ensuite="tableau-habitudes-90-jours")
add(id="se-construire-4-semaines", dom="corps", type="Programme", titre="Se construire en 4 semaines", prix="0 €", gratuit=True, statut="bientot", action=AB,
    promesse="Reprendre ton corps en 4 semaines, sans matériel.",
    pour="Le débutant, ou celui qui reprend.",
    contenu=["3 séances par semaine, sans matériel", "Un Google Sheet de suivi", "Séries et répétitions réglables"],
    resultat="Une base physique, et une habitude.",
    faq=[("Il faut une salle ?", "Non.")], ensuite="cycle-base-12-semaines")
add(id="tracker-entrainement-alimentation", dom="corps", type="Google Sheet", titre="Tracker d'entraînement et d'alimentation", prix="9 €", gratuit=False, statut="bientot", action=AB,
    promesse="Suivre tes séances, tes repas et tes mesures au même endroit.",
    pour="Celui qui s'entraîne seul et veut voir ses progrès.",
    contenu=["Carnet d'entraînement", "Suivi alimentaire", "Mensurations et poids", "Graphiques de progression"],
    resultat="Des progrès mesurés, et des décisions plus justes.",
    ensuite="calculateur-1rm")

# ======================= PROGRAMMES =======================
add(id="cycle-base-12-semaines", dom="corps", type="Programme", titre="Cycle Base 12 semaines", prix="97 €", gratuit=False, statut="bientot", action=AB, vedette=True,
    promesse="Un programme complet de 12 semaines, adapté à ton planning.",
    pour="Du débutant à l'intermédiaire, de 3 à 6 séances par semaine.",
    pas_pour="Celui qui veut un suivi personnel : c'est le coaching 12 semaines.",
    contenu=["4 versions en Google Sheets : 3, 4, 5 ou 6 séances", "Hypertrophie et reprise du cardio", "Le guide « Comment suivre ton programme »", "Un verset et une réflexion par semaine"],
    resultat="De la force et un physique qui progressent de façon mesurable.",
    faq=[("Je n'ai que 3 jours.", "Il y a une version 3 séances."), ("Il y a un suivi ?", "Non, c'est un programme en autonomie.")],
    ensuite="coaching-12-semaines")
add(id="blocs-4-6-semaines", dom="corps", type="Programme", titre="Blocs d'entraînement de 4 à 6 semaines", prix="Prix à venir", gratuit=False, statut="bientot", action=AB,
    promesse="Un objectif précis, un bloc court, répétable.",
    pour="L'intermédiaire ou l'avancé qui veut travailler une qualité à la fois.",
    contenu=["Force (squat, développé couché, soulevé de terre)", "Powerbuilding", "Hypertrophie", "Street lifting : tractions et dips lestés, muscle-up", "Skills de calisthénie", "Reprise de la course", "Vitesse et explosivité"],
    resultat="3 semaines de progression, 1 semaine de décharge ou de tests.",
    faq=[("En combien de séances ?", "3, 4, 5 ou 6 séances par semaine, en 2 niveaux.")], ensuite="sbd-mastery")
add(id="cycles-16-semaines", dom="corps", type="Programme", titre="Cycles transformation de 16 semaines", prix="Prix à venir", gratuit=False, statut="bientot", action=AB,
    promesse="16 semaines pour une vraie transformation.",
    pour="Celui qui a un objectif clair et veut un plan complet.",
    contenu=["Prise de muscle, pour le maigre qui veut se construire", "Sèche, en gardant le muscle", "Remise en forme, après des années d'arrêt", "Le père pressé : 3 heures par semaine"],
    resultat="Un avant et un après.",
    ensuite="plans-alimentaires")
add(id="athlete-hybride-annuel", dom="corps", type="Programme", titre="Athlète hybride : le programme annuel", prix="Prix à venir", gratuit=False, statut="bientot", action=AB,
    promesse="Une année complète pour devenir fort, rapide et endurant.",
    pour="L'avancé qui veut un corps capable de tout.",
    contenu=["Base : hypertrophie et reprise cardio", "Force : squat, développé couché, soulevé de terre et street", "Athlète : vitesse, puissance, VO2max", "Hybride et skills", "Des tests à la fin de chaque cycle"],
    resultat="Un corps solide, polyvalent, et des tests pour le prouver.",
    ensuite="blocs-4-6-semaines")
add(id="sbd-mastery", dom="corps", type="E-book", titre="SBD Mastery : la technique du powerlifting", prix="49 €", gratuit=False, statut="bientot", action=AB,
    promesse="Maîtriser le squat, le développé couché et le soulevé de terre.",
    pour="Celui qui veut devenir fort sur les trois mouvements.",
    contenu=["La technique de chaque mouvement", "Les erreurs fréquentes et leurs corrections", "Les exercices d'assistance"],
    resultat="Des charges plus lourdes, avec une technique propre.",
    ensuite="blocs-4-6-semaines")
add(id="programme-sur-mesure", dom="corps", type="Programme", titre="Programme sur mesure", prix="Prix à venir", gratuit=False, statut="bientot", action=AB,
    promesse="Un programme conçu pour toi, que tu suis seul.",
    pour="Celui qui veut un plan personnel sans suivi hebdomadaire.",
    pas_pour="Celui qui veut un suivi chaque semaine : c'est le coaching 12 semaines.",
    contenu=["Un questionnaire : objectifs, séances, matériel, blessures, sommeil", "Tes tests de départ", "Ton programme dans TB my Coach", "Une vidéo d'explication", "Un ajustement après 2 semaines"],
    resultat="Un programme qui colle à ta vie.",
    faq=[("Quels formats ?", "Bloc de 4 à 6 semaines, cycle de 12 ou 16 semaines, ou année complète.")], ensuite="coaching-12-semaines")
add(id="plans-alimentaires", dom="corps", type="Programme", titre="Plans alimentaires", prix="Prix à venir", gratuit=False, statut="bientot", action=AB,
    promesse="Des plans bâtis sur de vrais plats, pas sur des ingrédients isolés.",
    pour="Celui qui veut savoir quoi manger, simplement.",
    contenu=["Prise de muscle", "Sèche", "Maintien", "Petit budget", "Bonus : un livre de recettes rapides"],
    resultat="Manger juste, sans te prendre la tête.",
    ensuite="nutrition-du-sportif")

# ======================= E-BOOKS GRATUITS =======================
FREE = [
    ("sept-jours-corps-esprit", "corps", "7 jours pour reprendre ton corps et ton esprit", "20 minutes par jour. Une action pour ton corps, une pour ton esprit, une pour ton âme. Sans matériel, sans régime, sans discours compliqué.", ["Le réveil", "Bouger", "Manger", "Ranger", "Les écrans", "Les gens", "Le bilan", "Grille de suivi"], "bien-debuter-musculation", "7jours"),
    ("trente-jours-de-purete", "liberte", "30 jours de pureté", "Sortir des comportements répétitifs autrement. Pas en serrant les dents, mais par la lumière, en comprenant tes déclencheurs, en remplaçant, et en marchant avec un frère.", ["La lumière", "Les déclencheurs", "Remplacer", "Durer", "Plan anti-rechute", "Grille de suivi"], "plan-anti-rechute", "purete"),
    ("suis-je-pret", "amour", "Suis-je prêt à demander en mariage ?", "17 questions honnêtes à te poser avant de faire ta demande. À faire seul d'abord, puis à prier, puis à partager.", ["Toi et Dieu", "Toi", "Elle", "Vous deux", "Autour de vous", "La paix", "Résultat"], "cinquante-questions-fiancailles", "pret"),
    ("le-pere-present", "amour", "Le père présent", "Le rituel des 15 minutes par jour pour retrouver ta femme, tes enfants et ton Dieu, même quand tu donnes tout à tout le monde.", ["5 blocs de 3 minutes", "Bonus de la semaine", "Grille de 4 semaines"], "trente-jours-aimer-ta-femme", "pere"),
    ("revenir", "foi", "Revenir", "7 jours pour retrouver Dieu quand tu crois encore, mais que tu ne sens plus rien. Sans te remettre en ordre avant.", ["Le fils qui revient", "Dire la vérité", "Le pardon", "La honte", "Les blessures", "Revenir à la maison", "Les premières œuvres"], "trente-jours-de-priere", "revenir"),
    ("budget-homme-qui-batit", "finances", "Le budget de l'homme qui bâtit", "Une méthode simple en 5 étapes pour voir clair, donner, te protéger, sortir des dettes et bâtir, sur terre et dans le ciel.", ["Voir clair", "Donner d'abord", "Se protéger", "Sortir des dettes", "Bâtir", "Budget du mois"], "planificateur-budgetaire", "budget"),
    ("jean-21-jours", "foi", "Jean en 21 jours", "Lire un Évangile entier en 3 semaines. Un chapitre par jour, une clé de lecture, une question. 10 à 15 minutes.", ["Qui est-il ?", "Que fait-il ?", "Que vas-tu faire de lui ?", "Grille de lecture"], "lire-la-bible", None),
    ("partager-l-evangile", "foi", "Partager l'Évangile en 3 minutes", "Un plan simple en 4 points, les versets à connaître, les objections fréquentes, et le courage de parler avec douceur et respect.", ["L'Évangile en 4 points", "Ton témoignage en 1 minute", "Les objections", "Passer à l'action"], "ecrire-ton-temoignage", None),
    ("trouver-tes-dons", "foi", "Trouver tes dons et ton appel", "Découvrir pour quoi Dieu t'a fait. Un guide, un test des dons, des questions puissantes et un premier pas concret.", ["Le test des dons", "Les questions qui révèlent", "Ta phrase de mission", "Le premier pas"], "batir-pour-l-eternite", None),
    ("se-preparer-a-rencontrer-sa-femme", "amour", "Se préparer à rencontrer sa femme", "Devenir l'homme avant de chercher la femme. Un guide et 7 jours d'action pour les célibataires chrétiens qui ne veulent plus attendre passivement.", ["Les 5 fondations", "Les pièges", "7 jours d'action"], "celibat-salle-d-attente", None),
    ("quatre-accords", "piano", "Accompagner un chant de louange avec 4 accords", "Sans lire la musique, sans conservatoire. Les 4 accords qui reviennent dans la plupart des chants, et comment accompagner dès cette semaine.", ["Le clavier", "Construire un accord", "Les 4 accords", "La main gauche", "Changer de tonalité", "Ton premier cantique", "Plan de 7 jours"], "progressions-accords-louange", None),
    ("bible-en-un-an", "foi", "La Bible en un an", "Un plan jour par jour, à cocher. Trois lectures par jour : l'Ancien Testament, le Nouveau Testament, et les Psaumes ou Proverbes. 15 à 20 minutes.", ["Mode d'emploi", "12 mois à cocher"], "cent-versets", None),
    ("bien-debuter-musculation", "corps", "Bien débuter la musculation", "Les vrais principes pour prendre du muscle et de la force, la technique des 8 mouvements de base, et un programme complet de 8 semaines, en salle ou à la maison.", ["Les 7 principes", "La technique des 8 mouvements", "L'échauffement", "Programme full body 8 semaines", "Carnet de suivi", "Les 10 erreurs"], "guide-complet-musculation", None),
    ("calcule-tes-besoins", "corps", "Calcule tes besoins en 15 minutes", "Tes calories, tes protéines, tes glucides et tes lipides, calculés pas à pas selon ton objectif. Avec des exemples, des tableaux et ton plan de départ.", ["Dépense de base", "Dépense totale", "Objectif", "Macronutriments", "Ajuster", "Exemple concret", "Ta fiche"], "nutrition-du-sportif", None),
]
for i, d, t, pr, co, en, r in FREE:
    add(id=i, dom=d, type="E-book", titre=t, prix="0 €", gratuit=True,
        statut="dispo" if r else "bientot", action=("ressource", r) if r else AB,
        promesse=pr, contenu=co, ensuite=en,
        faq=[("C'est vraiment gratuit ?", "Oui. Je te demande seulement ton e-mail pour te l'envoyer.")])

# ======================= E-BOOKS PAYANTS =======================
PAID = [
    ("plan-anti-rechute", "liberte", "Mon plan anti-rechute", "12 €", "Savoir exactement quoi faire avant, pendant et après une tentation. Un plan écrit, personnel, prêt à l'emploi.", ["Mon combat", "Mes déclencheurs", "Mes 10 premières secondes", "Si je tombe", "Combler le vide", "Suivi 12 semaines"], "partenaire-redevabilite", "Celui qui veut tenir sur la durée.", [("Ça remplace un professionnel ?", "Non. Pour une difficulté lourde de maîtrise de soi, consulte aussi un professionnel de santé.")]),
    ("partenaire-redevabilite", "liberte", "Le guide du partenaire de redevabilité", "12 €", "Être, ou trouver, le frère qui aide vraiment. Le rôle, les bonnes questions, les erreurs à éviter, et un cadre simple pour une redevabilité qui libère au lieu de surveiller.", ["Trouver le bon frère", "Ton rôle", "Les questions de chaque semaine", "Quand il tombe", "Votre accord", "Fiche de rendez-vous"], "ecrans-et-dopamine", "Les binômes, les responsables, les amis.", [("Je ne suis pas pasteur.", "Pas besoin : il faut être fidèle.")]),
    ("ecrans-et-dopamine", "liberte", "Écrans et dopamine", "15 €", "Reprendre le contrôle de ton téléphone. Comprendre ce qui se passe dans ton cerveau, faire une désintox de 14 jours, et construire des habitudes qui te rendent ton temps, ton attention et ta paix.", ["La dopamine en 5 minutes", "Le diagnostic", "La désintox de 14 jours", "Remplacer", "Tes règles pour durer"], "plan-anti-rechute", "Celui qui scrolle des heures et se sent vidé.", [("Je dois supprimer mes réseaux ?", "Pas forcément : tu choisis tes limites.")]),
    ("trente-jours-de-priere", "foi", "30 jours de prière", "12 €", "Apprendre à prier pour de vrai. Chaque jour, un verset, un enseignement court et une prière guidée. 10 minutes pour bâtir une habitude qui change tout.", ["Venir comme un fils", "Le Notre Père", "Prier pour les autres", "Le combat et l'attente", "Ta règle de prière"], "jeune-guide-pratique", "Celui qui ne sait pas quoi dire à Dieu.", [("Et si je rate un jour ?", "Tu reprends le lendemain.")]),
    ("jeune-guide-pratique", "foi", "Le jeûne, guide pratique", "9 €", "Jeûner avec sagesse et pour les bonnes raisons. Ce que dit la Bible, les différents types de jeûne, comment te préparer, et les précautions à prendre.", ["Les raisons de jeûner", "Les types de jeûne", "Avant, pendant, après", "Précautions", "Journal de jeûne"], "trente-jours-de-priere", "Celui qui n'a jamais jeûné, ou qui veut aller plus loin.", [("Et si j'ai un souci de santé ?", "Demande l'avis de ton médecin avant.")]),
    ("lire-la-bible", "foi", "Lire la Bible quand on ne sait pas par où commencer", "12 €", "Ouvrir la Bible sans te perdre. Comment elle est construite, par où commencer, comment lire, comment méditer, et des plans simples pour tenir.", ["La carte de la Bible", "Par où commencer", "La méthode L.O.A.P.", "Méditer", "Les obstacles", "Les plans"], "cent-versets", "Celui qui a déjà abandonné la lecture.", [("Quelle traduction ?", "La Louis Segond 1910 est la référence utilisée ici.")]),
    ("nutrition-simple", "corps", "Le guide de la nutrition simple", "15 €", "Bien manger sans compter chaque calorie. Les bases, l'assiette type, les courses, les erreurs courantes, et un plan pour avoir plus d'énergie et des résultats qui durent.", ["Les 5 bases", "La méthode de la main", "Journées types", "La liste de courses", "Les erreurs", "Plan de 4 semaines"], "cinquante-repas-proteines", "Celui qui mange n'importe comment.", [("C'est un régime ?", "Non, des bases durables.")]),
    ("routine-du-matin", "finances", "La routine du matin", "9 €", "Commencer chaque journée avec Dieu et avec énergie. Une routine pas à pas, en trois versions (15, 30 et 60 minutes), pour arrêter de subir tes matins.", ["La veille", "Version 15 minutes", "Version 30 minutes", "Version 60 minutes", "Les obstacles", "Suivi 30 jours"], "trente-jours-de-priere", "Celui qui subit ses matins.", [("Je ne suis pas du matin.", "Commence par la version de 15 minutes.")]),
    ("cinquante-repas-proteines", "corps", "50 repas protéinés simples", "15 €", "50 idées de repas rapides, riches en protéines et pensées pour un petit budget. Avec les quantités, les étapes, et des listes de courses prêtes à l'emploi.", ["Petits-déjeuners", "Déjeuners", "Dîners", "Collations", "Listes de courses"], "nutrition-du-sportif", "Celui qui ne sait pas cuisiner, ou qui manque de temps.", [("C'est cher ?", "Les recettes sont pensées pour un budget serré.")]),
    ("cinquante-questions-fiancailles", "amour", "50 questions avant les fiançailles", "15 €", "Parler de tout avant de s'engager. 50 questions classées en 8 thèmes, et une méthode pour les vivre à deux en 6 à 8 rendez-vous.", ["Dieu et la foi", "Ton histoire", "Communication et conflits", "Familles", "Argent et travail", "Rôles et maison", "Enfants", "Intimité et vision", "Bilan"], "trente-jours-aimer-ta-femme", "Les couples sérieux.", [("On doit tout faire d'un coup ?", "Non, sur 6 à 8 rendez-vous.")]),
    ("trente-jours-aimer-ta-femme", "amour", "30 jours pour aimer ta femme", "12 €", "Raviver l'amour dans ton couple, en commençant par toi. Chaque jour, un verset, un geste et une question. Elle n'a pas besoin de le savoir.", ["Regarder ta femme comme Dieu la regarde", "Servir", "Parler avec vie", "Bâtir pour durer", "Le bilan des 30 jours"], "restaurer-son-mariage", "L'homme marié.", [("Ma femme doit le faire aussi ?", "Non, tu commences.")]),
    ("celibat-salle-d-attente", "amour", "Le célibat n'est pas une salle d'attente", "12 €", "Vivre pleinement ta saison de célibat. Son sens, ta mission, ta pureté, ta préparation, et comment arrêter de subir le temps qui passe.", ["Ce que dit la Bible", "L'idole du mariage", "La pureté", "La mission de ta saison", "Te préparer", "Contre la solitude", "Plan de 30 jours"], "cinquante-questions-fiancailles", "Le célibataire qui attend et s'impatiente.", [("C'est pour me dire d'attendre ?", "Non, c'est pour vivre maintenant.")]),
    ("ecrire-ton-temoignage", "foi", "Écrire et raconter ton témoignage", "9 €", "Raconter ton histoire avec Dieu en 1, 3 ou 10 minutes. Un guide à remplir, trois versions, des exemples, et les erreurs à éviter.", ["La structure", "Les questions à remplir", "Versions 1, 3 et 10 minutes", "Les erreurs", "Ton défi"], "partager-l-evangile", "Tout chrétien.", [("Mon histoire n'est pas spectaculaire.", "Elle n'a pas besoin de l'être.")]),
    ("donner-generosite", "finances", "Donner, le guide de la générosité", "9 €", "Comprendre et vivre la générosité biblique, sans culpabilité ni pression. Ce que dit la Bible, comment commencer, et les questions qu'on se pose tous.", ["Les fondements", "La dîme", "Les 4 cercles", "Le plan en 4 étapes", "FAQ", "Suivi"], "budget-homme-qui-batit", "Celui qui veut donner sans culpabilité ni pression.", []),
    ("batir-pour-l-eternite", "foi", "Bâtir pour l'éternité", "15 €", "Vivre aujourd'hui pour ce qui demeure. L'éternité, le tribunal de Christ, les récompenses, et les choix qui comptent vraiment.", ["Une vapeur", "Dieu seul est éternel", "Le jugement", "Vraie foi, fausse assurance", "Le tribunal de Christ", "Tenir jusqu'au bout", "Bâtir pour l'éternité"], "vanite-ou-eternite", "Celui qui court sans savoir pourquoi.", [("C'est triste de parler de la mort ?", "C'est surtout libérant.")]),
    ("vanite-ou-eternite", "foi", "Vanité ou éternité", "12 €", "30 méditations dans l'Ecclésiaste pour trouver ce qui compte. Pour celui qui a tout essayé et qui ressent encore le vide.", ["30 méditations en 4 semaines", "La conclusion"], "batir-pour-l-eternite", "Celui qui a tout et ressent le vide.", [("C'est pour les croyants ?", "C'est aussi pour ceux qui cherchent.")]),
    ("cent-versets", "foi", "100 versets à mémoriser", "15 €", "Avoir la Parole dans le cœur, pas seulement dans le téléphone. 100 versets classés en 10 thèmes, une méthode simple et des cartes à découper.", ["La méthode", "10 thèmes × 10 versets", "Grille de 100 cases", "Cartes"], "lire-la-bible", "Tout homme qui veut une arme contre la tentation et le doute.", [("Je n'ai pas de mémoire.", "Un verset par semaine suffit.")]),
    ("progressions-accords-louange", "piano", "Les progressions d'accords de la louange", "19 €", "Comprendre les enchaînements qui reviennent partout. Les chiffres, les tonalités, les renversements et les couleurs, pour jouer plus vite et mieux à l'oreille.", ["Les degrés", "Les tonalités", "Les 8 progressions", "Renversements", "Basses", "Couleurs", "Jouer à l'oreille"], "jouer-a-l-oreille", "Le musicien qui veut progresser.", [("C'est pour quel instrument ?", "Piano surtout, guitare aussi.")]),
    ("grilles-20-cantiques", "piano", "Grilles d'accords de 20 cantiques", "15 €", "Jouer 20 cantiques connus à l'oreille. Des grilles simplifiées en chiffres, dans des tonalités confortables, pour te constituer un répertoire de base et servir.", ["Lire les grilles", "20 cantiques", "Plan de 5 semaines"], "progressions-accords-louange", "Le pianiste débutant ou intermédiaire.", [("Pourquoi pas des chants récents ?", "Pour respecter les droits d'auteur : uniquement des cantiques anciens.")]),
    ("guide-complet-musculation", "corps", "Le guide complet de la musculation", "27 €", "Programmer comme un coach. Volume, intensité, fréquence, progression, périodisation, plateaux, et 12 semaines de programmes en 3, 4 ou 5 séances.", ["Les variables", "Progression et périodisation", "Récupération", "Programmes en 3, 4 et 5 séances", "Bibliothèque d'exercices", "Plateaux", "Tests"], "nutrition-du-sportif", "Celui qui s'entraîne déjà et veut comprendre.", []),
    ("nutrition-du-sportif", "corps", "La nutrition du sportif", "27 €", "Le guide complet pour prendre du muscle ou perdre du gras sans y laisser ta santé. Calories, macros, timing, compléments utiles, plans de repas, plateaux et durabilité.", ["Calories", "Protéines", "Glucides et lipides", "Prise de muscle", "Perte de gras", "Timing", "Compléments", "Plateaux", "Suivi 12 semaines"], "cinquante-repas-proteines", "Le sportif qui veut des résultats durables.", []),
    ("jouer-a-l-oreille", "piano", "Jouer à l'oreille, la méthode complète", "27 €", "12 semaines pour passer de quelques accords à l'accompagnement d'un temps de louange. Intervalles, gammes, accords, renversements, rythmes, main gauche, transposition et jeu en groupe.", ["Gammes et intervalles", "Renversements", "Main gauche et rythmes", "Couleurs", "Jouer à l'oreille", "Jouer en groupe", "Routine de 30 minutes"], "grilles-20-cantiques", "Le musicien qui veut servir à la louange.", []),
]
for i, d, t, pr, desc, co, en, pour, faq in PAID:
    add(id=i, dom=d, type="E-book", titre=t, prix=pr, gratuit=False, statut="bientot", action=AB,
        promesse=desc, contenu=co, ensuite=en, pour=pour, faq=faq)

add(id="bibliotheque-homme-de-dieu", dom="foi", type="Pack", titre="La bibliothèque de l'homme de Dieu", prix="97 €", gratuit=False, statut="bientot", action=AB, vedette=True,
    promesse="Les 22 e-books payants en un seul achat, pour grandir dans ta foi, ta pureté, ton corps, ton couple et ta mission.",
    pour="Celui qui veut tout avoir sous la main.",
    contenu=["Les 22 e-books payants de la boutique", "Valeur séparée : 325 €"],
    resultat="Une bibliothèque complète pour grandir, domaine par domaine.",
    faq=[("Et si je suis dans la formation Ecclesia ?", "Elle est déjà incluse.")], ensuite="formation-ecclesia")


# ======================= BIBLIOTHÈQUE TEMPLE (formation personnalisée) =======================
# Vente : les 2 offres visibles (parcours, bibliothèque) ; les 11 modules à la carte restent accessibles dans la liste complète.
add(id="parcours-temple", dom="corps", type="Formation", titre="Mon parcours TEMPLE", prix="97 €", gratuit=False, statut="bientot",
    action=("page", "../../diagnostic/corps/"), vedette=True,
    promesse="Le bon savoir, au bon niveau, pour ton objectif : ton tronc commun de niveau et le module de ton cap, choisis par ton Bilan.",
    pour="L'homme qui a déjà essayé de se remettre en forme et qui veut savoir exactement quoi faire, à son niveau, pour son objectif.",
    pas_pour="Celui qui veut un suivi personnel chaque semaine : c'est le coaching 12 semaines, qui inclut ce parcours.",
    contenu=["Le tronc commun de ton niveau : 6 leçons, un programme type et le test de sortie", "Le module de ton cap : 5 leçons", "Ta section du cap, écrite pour ton niveau : priorité, entraînement, assiette, repère à 12 semaines, piège à éviter", "Une check-list de fin de module", "Le format de chaque leçon : l'essentiel, comprendre, faire, les erreurs, ta mission, pour l'esprit"],
    resultat="Savoir précisément quoi faire, pourquoi, et comment vérifier que ça marche, sans lire tout le reste.",
    faq=[("Comment je sais quel parcours est pour moi ?", "Le Bilan TEMPLE te donne ton niveau et ton cap. Il te recommande le parcours qui correspond."), ("Et si je change d'objectif ?", "Tu peux acheter un autre module à la carte, à 67 €."), ("C'est dans le coaching ?", "Oui : le parcours est offert dans le coaching 12 semaines.")],
    ensuite="coaching-12-semaines")
add(id="bibliotheque-temple", dom="corps", type="Pack", titre="La bibliothèque TEMPLE complète", prix="247 €", gratuit=False, statut="bientot",
    action=AB, vedette=True,
    promesse="Les 4 troncs communs et les 7 modules de cap : tout le savoir de la méthode TEMPLE, pour toi et pour ceux que tu accompagnes.",
    pour="Celui qui veut tout avoir, à tous les niveaux, et y revenir au fil de sa progression.",
    pas_pour="Celui qui veut seulement un objectif précis : prends le parcours à 97 €.",
    contenu=["Les 4 troncs communs (Reprendre, Fonder, Construire, Forger), 6 leçons chacun", "Les 7 modules de cap (Sécher, Se construire, Devenir fort, Sec et musclé, Retrouver la forme, L'athlète hybride, La maîtrise du poids du corps)", "Chaque module décliné aux 4 niveaux", "Les tests de sortie de chaque niveau"],
    resultat="Une bibliothèque de référence pour progresser toute ta vie, à ton niveau et selon ton objectif.",
    faq=[("Valeur séparée ?", "Les 4 troncs à 47 € et les 7 modules à 67 € : 657 € au total. Tu économises 410 €."), ("Et si j'achète seulement un module ?", "Tu peux : chaque tronc commun et chaque module se vend seul, à 47 € ou 67 €.")],
    ensuite="parcours-temple")
add(id="temple-reprendre", dom="corps", type="Formation", titre="Tronc commun · Niveau 1 · Reprendre", prix="47 €", gratuit=False, statut="bientot",
    action=AB,
    promesse="Les bases que tout homme doit maîtriser avant de se charger : technique, assiette, sommeil et mental.",
    pour="Celui qui reprend après des années d'arrêt, ou qui débute réellement.",
    pas_pour="Celui qui s'entraîne depuis deux ans ou plus : regarde le niveau 2 ou 3.",
    contenu=["6 leçons, de 10 à 15 minutes chacune", "La technique des mouvements de base", "L'assiette simple et la régularité", "Le sommeil et la récupération", "Le mental : tenir sans te juger", "Un programme type pour ton niveau", "Le test de sortie : valider avant le niveau 2"],
    resultat="Une base solide, une routine qui tient, et la preuve que tu peux recommencer.",
    faq=[("Je n'ai jamais fait de musculation.", "C'est le niveau fait pour toi.")], ensuite="parcours-temple")
add(id="temple-fonder", dom="corps", type="Formation", titre="Tronc commun · Niveau 2 · Fonder", prix="47 €", gratuit=False, statut="bientot",
    action=AB,
    promesse="Passer de l'essai à la régularité : progression, force, déficit mesuré et mental.",
    pour="Celui qui s'entraîne depuis quelques mois sans progression claire.",
    pas_pour="Celui qui débute complètement : commence par Reprendre.",
    contenu=["6 leçons, de 10 à 15 minutes chacune", "La progression linéaire sur les mouvements clés", "Le RIR : savoir combien de répétitions il te reste", "Protéines et déficit mesuré", "Le sommeil et la décharge", "Un programme type pour ton niveau", "Le test de sortie : valider avant le niveau 3"],
    resultat="Une progression que tu vois, et des repères qui ne dépendent plus de l'humeur.",
    faq=[("Comment savoir si je suis au niveau 2 ?", "Le Bilan TEMPLE te le dit, avec ton test de niveau.")], ensuite="parcours-temple")
add(id="temple-construire", dom="corps", type="Formation", titre="Tronc commun · Niveau 3 · Construire", prix="47 €", gratuit=False, statut="bientot",
    action=AB,
    promesse="Organiser ton entraînement et ton assiette pour progresser en volume et en force, avec des repères précis.",
    pour="Celui qui a une vraie base et veut progresser de façon mesurée.",
    pas_pour="Celui qui cherche des résultats sans organisation ni suivi.",
    contenu=["6 leçons, de 10 à 15 minutes chacune", "Le volume par muscle et les points faibles", "Les blocs de force et l'échelle d'effort (RPE)", "Une assiette qui suit ton objectif", "La récupération qui sert la progression", "Un programme type pour ton niveau", "Le test de sortie : valider avant le niveau 4"],
    resultat="Un plan d'entraînement que tu comprends, et des progrès qui se planifient.",
    faq=[("Il me faut une salle ?", "Non, mais la salle facilite la progression des charges.")], ensuite="parcours-temple")
add(id="temple-forger", dom="corps", type="Formation", titre="Tronc commun · Niveau 4 · Forger", prix="47 €", gratuit=False, statut="bientot",
    action=AB,
    promesse="Les principes des hommes entraînés : spécialisation, pic de forme et durabilité sur des années.",
    pour="L'homme avancé qui veut passer au niveau supérieur et durer.",
    pas_pour="Le débutant : commence par Reprendre.",
    contenu=["6 leçons, de 10 à 15 minutes chacune", "Le macrocycle annuel", "La spécificité et le transfert", "L'affûtage et le pic de forme", "Durer : blessures et vieillissement de l'athlète", "L'identité de l'athlète, et transmettre", "Un programme type et le test de sortie du niveau Forger"],
    resultat="Une discipline de long terme, et la capacité d'en transmettre les principes.",
    faq=[("Je veux compétir : c'est pour moi ?", "Oui, ce niveau prépare un pic de forme.")], ensuite="parcours-temple")
CAPS_TEMPLE = [
    ("cap-secher", "Sécher", "Perdre du gras en gardant ton muscle, avec un déficit mesuré et sans régime extrême.", "L'homme qui veut une silhouette plus nette, sans perdre sa force.", "Celui qui a un passé de restriction alimentaire ou de crises de compulsion : parle-m'en d'abord, et consulte un professionnel.", ["Comment on perd vraiment du gras", "Mesurer juste : tour de taille, photos, moyenne", "L'assiette de sèche, sans régime", "L'entraînement de sèche : garder la force", "Plateaux, faim et sortie de sèche"]),
    ("cap-se-construire", "Se construire", "Prendre du muscle de façon régulière, avec une assiette et un entraînement qui suivent.", "Le maigre, ou celui qui n'arrive pas à prendre du muscle.", "Celui qui veut prendre vite et sans suivi : la prise lente est la seule qui tient.", ["Pourquoi tu ne prends pas", "Le surplus mesuré", "L'entraînement qui construit", "Les zones qui changent ton allure", "Sommeil, patience et suivi"]),
    ("cap-devenir-fort", "Devenir fort", "Soulever plus lourd sur les mouvements de base, avec une technique propre.", "Celui qui veut des charges qui progressent : squat, développé couché, soulevé de terre.", "Celui qui cherche la force sans technique : on commence par la technique.", ["Ce qu'est vraiment la force", "Pourcentages, RPE et charges de travail", "La technique de force", "Programmer la force", "Tester et battre un record sans se blesser"]),
    ("cap-sec-et-muscle", "Sec et musclé", "Gagner du muscle et perdre du gras en même temps, par phases précises.", "Celui qui veut être sec et musclé, sans choisir entre les deux.", "Celui qui veut une transformation express : la recomposition demande de la patience.", ["La recomposition : pour qui elle marche", "L'assiette de recomposition", "L'entraînement de recomposition", "Lire ses résultats", "Quand passer en phases"]),
    ("cap-retrouver-la-forme", "Retrouver la forme", "Retrouver du souffle, de la mobilité et de la force, de façon durable.", "Celui qui a arrêté depuis longtemps, ou qui reprend après une période difficile.", "Celui qui veut des performances : ce module part de la vie réelle, pas de la compétition.", ["Les 4 piliers de la forme", "Un dos solide", "Le souffle qui donne de l'énergie", "L'énergie de la journée", "Durer : la forme à vie"]),
    ("cap-athlete-hybride", "L'athlète hybride", "Être fort et endurant à la fois, sans qu'une qualité écrase l'autre.", "Celui qui veut courir, soulever et être polyvalent.", "Celui qui veut une seule qualité : prends Devenir fort ou Se construire.", ["Force et endurance : ennemies ou alliées ?", "Les allures de course", "La semaine hybride", "Nourrir un hybride", "Protéger ses jambes et ses tendons"]),
    ("cap-maitrise-poids-du-corps", "La maîtrise du poids du corps", "Progresser sur les figures au poids du corps : tractions, dips, pompes et équilibre.", "Celui qui s'entraîne sans salle ou veut des figures.", "Celui qui veut uniquement des charges lourdes en salle.", ["La logique des progressions", "Les 4 échelles de base", "La traction et le muscle-up", "Les figures statiques", "Le lest, le poids de corps et l'assiette"]),
]
for i, t, pr, po, pas, co in CAPS_TEMPLE:
    add(id=i, dom="corps", type="Formation", titre=f"Module de cap · {t}", prix="67 €", gratuit=False, statut="bientot",
        action=AB, promesse=pr, pour=po, pas_pour=pas, contenu=co + ["Une section par niveau (Reprendre, Fonder, Construire, Forger)", "Une check-list de fin de module"],
        resultat="Savoir exactement quoi faire pour ton objectif, adapté à ton niveau.",
        faq=[("Je suis débutant, et ça me convient ?", "Oui : la section Reprendre est écrite pour toi.")], ensuite="parcours-temple")

# Bascule automatique : un produit avec un lien Stripe ET un fichier prêt passe en « Acheter ».
for _p in P:
    if _p["id"] in STRIPE:
        _p["stripe"] = STRIPE[_p["id"]]
        if FICHIERS.get(_p["id"]) or _p["id"] in PRETS:
            _p["statut"] = "dispo"
            _p["action"] = ("lien", STRIPE[_p["id"]])

for _p in P:
    if _p["id"] in GRATUITS_PDF:
        _p["statut"] = "dispo"
        _p["action"] = ("ressource", _p["id"])

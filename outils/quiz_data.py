# -*- coding: utf-8 -*-
"""Contenu des diagnostics (quiz) du site.

Chaque quiz : questions -> options. Une option donne des points à un ou plusieurs profils.
Le profil qui a le plus de points l'emporte (en cas d'égalité, le premier de la liste).
Recommandations : "r:slug" = ressource gratuite (site_catalogue), "p:id" = produit de la boutique,
"u:chemin|libellé" = page du site.
Le bilan global fonctionne autrement : chaque option vaut 0 à 3 points dans un pilier,
le pilier le plus faible donne le profil.
"""

OFFRE = {  # liste Brevo utilisée pour chaque profil (préfixe « Site · »)
    "corps": "CYCLE", "foi": "ECCLESIA", "liberte": "LIBERTE", "amour": "MARIAGE",
    "finances": "ECCLESIA", "piano": "PIANO",
}

Q = {}

# ------------------------------------------------------------------ BILAN GLOBAL
Q["bilan"] = {
    "titre": "Le bilan de l'homme",
    "court": "Bilan global",
    "accroche": "Corps, foi, liberté, couple, finances, musique : où en es-tu vraiment ?",
    "intro": "12 questions, 2 minutes. Tu obtiens ta note sur 6 domaines de ta vie et ton chantier prioritaire. Réponds honnêtement : personne ne voit tes réponses.",
    "couleur": "#1B1915", "univers": "general", "mode": "bilan",
    "questions": [
        ("corps", "Combien de fois par semaine fais-tu du sport ?", ["Jamais ou presque", "Une fois, quand j'y pense", "2 à 3 fois", "4 fois ou plus"]),
        ("corps", "Comment te sens-tu dans ton corps aujourd'hui ?", ["Mal, je l'évite dans le miroir", "Bof, je sais que je me néglige", "Plutôt bien, avec des choses à améliorer", "Bien, fort et en énergie"]),
        ("foi", "Ta relation avec Dieu, en semaine :", ["Je ne sais pas trop qui il est", "Elle se limite au dimanche", "Je prie et je lis, mais sans régularité", "C'est le centre de mes journées"]),
        ("foi", "La Bible, pour toi, c'est :", ["Un livre que je n'ouvre pas", "Un livre que j'ouvre de temps en temps", "Une lecture régulière", "Ma nourriture quotidienne, je la médite"]),
        ("liberte", "Il y a une habitude que tu n'arrives pas à arrêter (écrans, contenus, jeux…) :", ["Oui, et elle me domine", "Oui, je lutte souvent", "Parfois, mais je la tiens", "Non, je suis libre"]),
        ("liberte", "Ton téléphone, le matin :", ["C'est la première chose que je touche, et je scrolle", "Je le regarde vite fait au réveil", "Je l'attrape après ma routine", "Il ne passe jamais avant Dieu et ma journée"]),
        ("amour", "Ta vie affective ou ton couple te rend :", ["Malheureux ou très inquiet", "Plutôt frustré", "Plutôt serein", "Heureux et en paix"]),
        ("amour", "Si tu es marié, ou le jour où tu le seras, te sens-tu prêt à diriger ton foyer en servant ?", ["Pas du tout", "Pas vraiment", "En bonne partie", "Oui, et je m'y prépare activement"]),
        ("finances", "La fin du mois, c'est :", ["Souvent dans le rouge", "Juste, sans marge", "Ça passe, avec un peu d'épargne", "Serein : budget, épargne et don"]),
        ("finances", "As-tu un budget écrit ?", ["Non, je ne sais pas où part mon argent", "Dans ma tête, à peu près", "Oui, mais je ne le suis pas toujours", "Oui, et je le tiens chaque mois"]),
        ("piano", "La musique et la louange dans ta vie :", ["Je ne joue d'aucun instrument", "J'aimerais apprendre mais je n'ose pas", "Je joue un peu, seul", "Je joue et je sers déjà avec"]),
        ("piano", "Si tu entends un chant, pourrais-tu l'accompagner ?", ["Impossible", "Avec un tuto, et encore", "Avec la grille d'accords", "Oui, souvent à l'oreille"]),
    ],
    "profils": {
        "corps": {"nom": "Ton chantier prioritaire : le corps", "texte": "Ton corps est le pilier le plus fragile aujourd'hui. C'est souvent le premier domino : quand tu reprends ton corps, ton énergie, ta confiance et ta discipline suivent partout ailleurs.",
                  "plan": ["Cette semaine, fais 3 séances de 25 minutes, même imparfaites.", "Marche 20 minutes par jour, sans négocier.", "Fais le diagnostic Corps pour savoir exactement par où commencer."],
                  "reco": ["u:diagnostic/corps/|Faire le diagnostic Corps", "r:7jours", "r:25min", "p:defi-corps", "p:coaching-12-semaines"]},
        "foi": {"nom": "Ton chantier prioritaire : ta relation avec Dieu", "texte": "Tout le reste repose là-dessus. J'ai longtemps été le croyant du dimanche : je savais des choses sur Jésus, sans vraiment le connaître. Ce n'est pas un effort de plus qu'il te faut, c'est une rencontre.",
                "plan": ["Chaque matin, 10 minutes avec Dieu avant ton téléphone.", "Lis un chapitre de l'Évangile de Jean par jour.", "Fais le diagnostic Foi pour savoir où tu en es."],
                "reco": ["u:diagnostic/foi/|Faire le diagnostic Foi", "r:revenir", "r:identite", "p:defi-relation-avec-dieu", "p:formation-ecclesia"]},
        "liberte": {"nom": "Ton chantier prioritaire : ta liberté", "texte": "Une habitude prend plus de place qu'elle ne devrait. Je connais ce combat : j'ai cru longtemps que ma volonté suffirait. La liberté vient d'ailleurs, et elle commence quand on arrête de se cacher.",
                    "plan": ["Repère tes 3 moments à risque de la journée.", "Parle de ton combat à un homme de confiance cette semaine.", "Fais le diagnostic Liberté pour un plan précis."],
                    "reco": ["u:diagnostic/liberte/|Faire le diagnostic Liberté", "r:purete", "r:discipline", "p:plan-anti-rechute", "p:defi-liberte"]},
        "amour": {"nom": "Ton chantier prioritaire : ton couple ou ta préparation au mariage", "texte": "Ta vie affective te pèse. J'ai cru que le mariage remplirait le vide de mon cœur : il ne le remplit pas, il révèle ce qu'il y a dedans. La bonne nouvelle : ça se prépare et ça se restaure.",
                  "plan": ["Écris ce que tu attends vraiment du mariage, et pourquoi.", "Si tu es marié : 15 minutes de vraie conversation chaque soir, sans écran.", "Fais le diagnostic Mariage pour savoir où tu en es."],
                  "reco": ["u:diagnostic/mariage/|Faire le diagnostic Mariage", "r:pret", "r:pere", "p:preparer-son-mariage", "p:restaurer-son-mariage"]},
        "finances": {"nom": "Ton chantier prioritaire : tes finances", "texte": "L'argent te stresse ou t'échappe. En 2025, certains mois, il me restait moins de 300 € net. Un budget tenu au centime a tout changé. Ce n'est pas une question de revenu, c'est une question d'ordre.",
                     "plan": ["Note toutes tes dépenses pendant 30 jours.", "Fixe ce que tu donnes, ce que tu épargnes, puis ce que tu dépenses.", "Fais le diagnostic Finances pour un plan adapté."],
                     "reco": ["u:diagnostic/finances/|Faire le diagnostic Finances", "r:budget", "p:planificateur-budgetaire", "p:mon-budget-selon-la-bible"]},
        "piano": {"nom": "Ton chantier prioritaire : la musique et la louange", "texte": "Tu as peut-être un appel à servir par la musique que tu n'exploites pas. J'ai appris le piano seul, à l'oreille. Avec 4 accords, on accompagne déjà des dizaines de chants.",
                  "plan": ["Apprends les 4 accords de la tonalité de Sol.", "Joue 10 minutes par jour, sur un chant que tu aimes.", "Fais le test de positionnement piano pour savoir par où commencer."],
                  "reco": ["u:piano/test/|Faire le test de positionnement piano", "p:quatre-accords", "p:apprendre-le-piano", "p:progressions-accords-louange"]},
    },
}

# ------------------------------------------------------------------ CORPS
Q["corps"] = {
    "titre": "Quel profil d'entraînement es-tu ?",
    "court": "Corps", "dom": "corps", "univers": "coaching", "couleur": "#E66A28",
    "accroche": "7 questions pour savoir ce qui te bloque vraiment, et quoi faire dès lundi.",
    "intro": "Que tu partes de zéro ou que tu stagnes depuis des mois, ton profil te dit quoi corriger en premier. 2 minutes.",
    "questions": [
        ("Ton objectif principal :", [
            ("Prendre du muscle", {"maigre": 2, "plateau": 1}),
            ("Perdre du ventre", {"ventre": 3}),
            ("Devenir plus fort", {"plateau": 2}),
            ("Retrouver la forme et l'énergie", {"depart": 2, "intermittent": 1})]),
        ("Ton expérience en musculation :", [
            ("Je n'ai jamais vraiment commencé", {"depart": 3}),
            ("J'ai arrêté depuis plus d'un an", {"depart": 2, "intermittent": 1}),
            ("Moins de 2 ans de pratique", {"maigre": 1, "intermittent": 1}),
            ("Plus de 2 ans de pratique", {"plateau": 3})]),
        ("Combien de séances fais-tu en ce moment ?", [
            ("Aucune", {"depart": 2}),
            ("Une, quand j'arrive à caser", {"intermittent": 3}),
            ("2 à 3 par semaine", {"maigre": 1, "ventre": 1}),
            ("4 ou plus", {"plateau": 2})]),
        ("Ton corps aujourd'hui :", [
            ("Mince, j'ai du mal à prendre du poids", {"maigre": 4}),
            ("J'ai du ventre en trop", {"ventre": 4}),
            ("Dans la moyenne", {"intermittent": 1, "depart": 1}),
            ("Déjà musclé", {"plateau": 3})]),
        ("Tes charges ces derniers mois :", [
            ("Je ne m'entraîne pas encore", {"depart": 2}),
            ("Elles montent", {"maigre": 1}),
            ("Les mêmes depuis des mois", {"plateau": 4}),
            ("Je recommence sans cesse à zéro", {"intermittent": 3})]),
        ("Ton plus gros frein :", [
            ("Le temps", {"intermittent": 3}, ["r:25min", "r:secours"]),
            ("La constance et la motivation", {"intermittent": 2, "depart": 1}, ["r:discipline"]),
            ("Je ne sais pas quoi faire", {"depart": 2, "maigre": 1}),
            ("L'alimentation", {"ventre": 2, "maigre": 2}, ["r:resto"]),
            ("Des douleurs (dos, genoux, épaules)", {"depart": 1}, ["r:dos", "r:articulations"])]),
        ("Ton alimentation :", [
            ("Je mange peu, je n'ai pas faim", {"maigre": 3}),
            ("Je grignote, je mange sur le pouce", {"ventre": 3}),
            ("Je mange correctement, sans compter", {"plateau": 1, "maigre": 1}),
            ("Je suis précis, je connais mes besoins", {"plateau": 2})]),
    ],
    "profils": {
        "depart": {"nom": "Le Départ", "texte": "Tu pars de zéro ou tu reprends après une longue pause. C'est le meilleur moment : ton corps va répondre vite. Le piège, c'est de vouloir tout faire d'un coup et d'abandonner au bout de 3 semaines.",
                   "plan": ["3 séances par semaine en full body, 45 minutes, pendant 4 semaines.", "Apprends 5 mouvements de base avant de charger : squat, pompes, rowing, soulevé de terre roumain, gainage.", "Marche 7 000 pas par jour et dors 7 heures : c'est la moitié du résultat."],
                   "reco": ["r:reprise", "r:7jours", "p:se-construire-4-semaines", "p:defi-corps", "p:cycle-base-12-semaines", "p:coaching-12-semaines"]},
        "maigre": {"nom": "Le Maigre qui veut se construire", "texte": "C'était moi : 52 kg à 14 ans, et 40 kg de muscle plus tard, je sais que le problème n'est presque jamais l'entraînement. C'est l'assiette. Tu ne manges pas assez, même si tu as l'impression du contraire.",
                   "plan": ["Pèse ce que tu manges pendant 3 semaines pour connaître tes vraies calories.", "Ajoute 300 kcal par jour et vise 1,6 à 2 g de protéines par kilo.", "Garde les mêmes exercices 8 semaines et note chaque séance pour battre tes chiffres."],
                   "reco": ["r:stagne", "r:effort", "p:calcule-tes-besoins", "p:cinquante-repas-proteines", "p:guide-complet-musculation", "p:coaching-12-semaines"]},
        "plateau": {"nom": "Le Plateau", "texte": "Tu t'entraînes sérieusement, mais tes charges ne bougent plus. Ce n'est pas un manque d'effort : c'est souvent un programme qui ne progresse plus, des séries trop loin de l'échec, ou une récupération sous-estimée.",
                    "plan": ["Note chaque séance et vise une répétition ou 2,5 kg de plus chaque semaine.", "Arrête tes séries à 1 ou 2 répétitions de l'échec, pas à 5.", "Change de bloc toutes les 4 à 6 semaines, avec une semaine plus légère."],
                    "reco": ["r:stagne", "r:effort", "u:calculateur-1rm/|Calculer mon 1RM", "p:sbd-mastery", "p:blocs-4-6-semaines", "p:coaching-12-semaines"]},
        "intermittent": {"nom": "L'Intermittent", "texte": "Tu sais t'entraîner, mais ta semaine décide à ta place. Travail, famille, fatigue : tu repars à zéro tous les mois. Il ne te faut pas plus de motivation, il te faut un minimum non négociable.",
                         "plan": ["Fixe 2 créneaux fixes dans ton agenda, comme des rendez-vous.", "Prévois une séance de 25 minutes pour les semaines chargées.", "Suis tes séances sur un tableau : on protège ce qu'on mesure."],
                         "reco": ["r:25min", "r:secours", "r:discipline", "p:tableau-habitudes-90-jours", "p:app-tb-my-coach", "p:coaching-12-semaines"]},
        "ventre": {"nom": "Le Ventre à perdre", "texte": "Ton objectif, c'est de perdre du gras sans perdre ta vie sociale. Bonne nouvelle : pas besoin de régime. Quelques règles simples, tenues 12 semaines, font plus que n'importe quel régime tenu 12 jours.",
                   "plan": ["Une source de protéines à chaque repas, et des légumes dans la moitié de l'assiette.", "Garde la musculation 3 fois par semaine pour garder ton muscle.", "Marche 8 000 pas par jour et limite les boissons sucrées et l'alcool."],
                   "reco": ["r:ventre", "r:resto", "p:nutrition-simple", "p:calcule-tes-besoins", "p:defi-corps", "p:coaching-12-semaines"]},
    },
}

# ------------------------------------------------------------------ FOI
Q["foi"] = {
    "titre": "Où en es-tu avec Dieu ?",
    "court": "Foi", "dom": "foi", "univers": "ecclesia", "couleur": "#C9962F",
    "accroche": "7 questions pour voir où tu en es vraiment dans ta relation avec Dieu.",
    "intro": "Pas de bonne ou de mauvaise réponse. J'ai été le croyant du dimanche pendant des années : ce test m'aurait aidé. 2 minutes.",
    "questions": [
        ("Jésus, pour toi, c'est :", [
            ("Je ne sais pas vraiment qui il est", {"chercheur": 4}),
            ("Je l'ai connu, mais je me suis éloigné", {"revient": 4}),
            ("Je crois en lui, mais je ne le connais pas vraiment", {"dimanche": 3}),
            ("Mon Seigneur, au centre de ma vie", {"disciple": 2, "batisseur": 2})]),
        ("Tu lis la Bible :", [
            ("Jamais", {"chercheur": 2, "revient": 1}),
            ("Rarement, je ne sais pas par où commencer", {"dimanche": 2, "revient": 1}),
            ("Plusieurs fois par semaine", {"disciple": 2}),
            ("Chaque jour, je médite et je mémorise", {"batisseur": 2, "disciple": 1})]),
        ("Ta prière :", [
            ("Je ne prie pas", {"chercheur": 2}),
            ("Seulement quand ça va mal", {"revient": 2, "dimanche": 1}),
            ("Un peu chaque jour, souvent en vitesse", {"dimanche": 2, "disciple": 1}),
            ("Un vrai temps chaque jour", {"disciple": 1, "batisseur": 2})]),
        ("L'église :", [
            ("Je n'y vais pas", {"chercheur": 2, "revient": 2}),
            ("Le dimanche, et c'est tout", {"dimanche": 3}),
            ("Je suis impliqué dans un groupe", {"disciple": 2}),
            ("Je sers et j'accompagne d'autres personnes", {"batisseur": 3})]),
        ("Parler de ta foi autour de toi :", [
            ("Je n'en ai pas, ou je ne sais pas quoi dire", {"chercheur": 1, "dimanche": 1}),
            ("J'ai honte ou peur du regard des autres", {"dimanche": 2, "revient": 1}),
            ("Ça m'arrive quand l'occasion se présente", {"disciple": 2}),
            ("J'évangélise et je témoigne", {"batisseur": 3})]),
        ("En semaine, ta vie ressemble-t-elle à ta foi ?", [
            ("Je ne me pose pas la question", {"chercheur": 2}),
            ("Pas du tout, j'ai une double vie", {"revient": 2, "dimanche": 2}),
            ("De plus en plus", {"disciple": 2}),
            ("Oui, et je veux aider d'autres hommes à y arriver", {"batisseur": 3})]),
        ("Ce que tu veux maintenant :", [
            ("Comprendre qui est Jésus", {"chercheur": 3}),
            ("Revenir à Dieu", {"revient": 3}),
            ("Une vraie relation avec lui, au quotidien", {"dimanche": 3}),
            ("Grandir et porter du fruit", {"disciple": 3}),
            ("Être formé pour servir et transmettre", {"batisseur": 3})]),
    ],
    "profils": {
        "chercheur": {"nom": "Le Chercheur", "texte": "Tu te poses des questions sur Dieu, et c'est déjà beaucoup. Jésus n'a jamais repoussé ceux qui cherchaient sincèrement. Commence par le rencontrer lui, pas une religion.",
                      "plan": ["Lis un chapitre de l'Évangile de Jean chaque soir pendant 21 jours.", "Note une question par chapitre, et pose-la à Dieu, simplement.", "Trouve un chrétien de confiance pour en parler."],
                      "offre": "JESUS",
                      "reco": ["r:identite", "p:rencontrer-jesus", "p:jean-21-jours", "p:lire-la-bible"]},
        "revient": {"nom": "Le Fils qui revient", "texte": "Tu as connu Dieu, puis tu t'es éloigné. La porte n'est pas fermée : le père de la parabole court vers son fils avant même qu'il finisse sa phrase. Il n'attend pas que tu sois propre pour t'accueillir.",
                    "plan": ["Ce soir, dis à Dieu simplement où tu en es, sans te justifier.", "Suis 7 jours de reprise, un pas par jour.", "Retourne dans une église cette semaine, même au dernier rang."],
                    "reco": ["r:revenir", "r:identite", "p:defi-relation-avec-dieu", "p:trente-jours-de-priere"]},
        "dimanche": {"nom": "Le Croyant du dimanche", "texte": "C'était moi pendant des années : à l'église chaque dimanche, une relation inconstante et pauvre en semaine. Ce n'est pas un effort de plus qui m'a changé, c'est une révélation progressive de la Parole.",
                     "plan": ["10 minutes avec Dieu chaque matin, avant ton téléphone.", "Choisis un plan de lecture simple et tiens-le 30 jours.", "Mémorise un verset par semaine, et prie-le."],
                     "reco": ["r:identite", "p:ma-journee-d-homme-de-dieu", "p:defi-relation-avec-dieu", "p:lire-la-bible", "p:bible-en-un-an"]},
        "disciple": {"nom": "Le Disciple en marche", "texte": "Tu marches avec Dieu et tu grandis. La prochaine étape, c'est de porter du fruit : découvrir tes dons, partager ta foi et t'entourer de frères qui te tirent vers le haut.",
                     "plan": ["Identifie tes dons et un lieu où les servir.", "Prépare ton témoignage en 3 minutes.", "Rejoins ou crée un petit groupe d'hommes."],
                     "reco": ["p:trouver-tes-dons", "p:partager-l-evangile", "p:cent-versets", "p:fraternite-ecclesia"]},
        "batisseur": {"nom": "Le Bâtisseur", "texte": "Tu sers déjà et tu veux transmettre. « Ce que tu as entendu de moi, confie-le à des hommes fidèles » (2 Timothée 2:2). Il te faut maintenant une formation et des frères pour durer.",
                      "plan": ["Choisis un homme à accompagner cette année.", "Structure ton témoignage et ton enseignement.", "Protège ta propre vie avec Dieu : le serviteur s'épuise s'il ne se nourrit plus."],
                      "reco": ["p:formation-ecclesia", "p:fraternite-ecclesia", "p:ecrire-ton-temoignage", "p:batir-pour-l-eternite"]},
    },
}

# ------------------------------------------------------------------ LIBERTÉ
Q["liberte"] = {
    "titre": "Es-tu vraiment libre ?",
    "court": "Liberté", "dom": "liberte", "univers": "ecclesia", "couleur": "#B8642E",
    "accroche": "Écrans, contenus, habitudes : 7 questions pour savoir ce qui te tient.",
    "intro": "Réponds seul, honnêtement. Tes réponses ne sont envoyées à personne. Ce test n'est pas un avis médical : si une dépendance pèse lourd, parles-en à un professionnel ou à ton pasteur.",
    "note": "Ce test n'est pas un diagnostic médical. Si une dépendance pèse lourd sur ta vie, parles-en à un professionnel de santé ou à ton pasteur.",
    "questions": [
        ("Ton temps d'écran par jour, hors travail :", [
            ("Moins d'une heure", {"libre": 3}),
            ("1 à 3 heures", {"distrait": 2}),
            ("3 à 5 heures", {"distrait": 3}),
            ("Plus de 5 heures", {"distrait": 3, "combat": 1})]),
        ("Le matin, ton téléphone :", [
            ("Il attend après mon temps avec Dieu", {"libre": 3}),
            ("Je le regarde vite fait", {"distrait": 1, "libre": 1}),
            ("Je scrolle dès le réveil", {"distrait": 3}),
            ("Je l'ai même la nuit", {"distrait": 2, "combat": 1})]),
        ("Une habitude que tu n'arrives pas à arrêter :", [
            ("Non, rien ne me domine", {"libre": 4}),
            ("Le scroll, les vidéos, les jeux", {"distrait": 4}),
            ("Oui, une habitude cachée qui revient", {"combat": 3, "isole": 1}),
            ("Oui, et elle contrôle une partie de ma vie", {"isole": 3, "combat": 1})]),
        ("Quand tu chutes :", [
            ("Ça n'arrive pas vraiment", {"libre": 2}),
            ("Je perds du temps, sans plus", {"distrait": 2}),
            ("Je me promets que c'est la dernière fois", {"combat": 3}),
            ("J'ai honte et je m'éloigne de Dieu", {"isole": 3})]),
        ("Quelqu'un est-il au courant de ton combat ?", [
            ("Je n'ai pas de vrai combat", {"libre": 2, "distrait": 1}),
            ("Oui, j'en parle régulièrement à un frère", {"combat": 2, "libre": 1}),
            ("Une fois, il y a longtemps", {"combat": 2, "isole": 1}),
            ("Personne, je le cache", {"isole": 4})]),
        ("Ce que tu as déjà essayé :", [
            ("Rien, je n'en ai pas besoin", {"libre": 2}),
            ("Des limites d'écran que je contourne", {"distrait": 3}),
            ("Ma volonté, encore et encore", {"combat": 3}),
            ("J'ai abandonné, je crois que je ne changerai pas", {"isole": 3})]),
        ("Ce que tu veux :", [
            ("Rester vigilant et aider d'autres hommes", {"libre": 3}),
            ("Reprendre le contrôle de mon temps", {"distrait": 3}),
            ("Arrêter pour de bon une habitude", {"combat": 3}),
            ("Sortir de la honte et être enfin libre", {"isole": 3})]),
    ],
    "profils": {
        "libre": {"nom": "L'Homme libre, vigilant", "texte": "Rien ne te domine aujourd'hui. Garde ta liberté comme on garde une ville : avec des murailles et des sentinelles. Et sers-t'en pour aider les frères qui luttent encore.",
                  "plan": ["Garde une routine du matin où Dieu passe avant l'écran.", "Choisis un frère avec qui faire le point chaque mois.", "Propose ton aide à un homme qui lutte : ta liberté peut devenir sa porte de sortie."],
                  "reco": ["r:discipline", "p:routine-du-matin", "p:partenaire-redevabilite", "p:fraternite-ecclesia"]},
        "distrait": {"nom": "Le Distrait", "texte": "Les écrans te volent ton temps, ton attention et souvent ton sommeil. Ce n'est pas un manque de volonté : ces applications sont conçues pour te garder. Il faut changer ton environnement, pas seulement tes résolutions.",
                     "plan": ["Téléphone hors de la chambre, dès ce soir.", "Supprime l'application qui te prend le plus de temps pendant 30 jours.", "Remplace le premier quart d'heure du matin par Dieu et du mouvement."],
                     "reco": ["r:discipline", "p:ecrans-et-dopamine", "p:routine-du-matin", "p:tableau-habitudes-90-jours"]},
        "combat": {"nom": "Le Combattant", "texte": "Tu te bats, et tu tombes. Je connais : j'ai cru longtemps que ma volonté suffirait. « J'ai la volonté, mais non le pouvoir de faire le bien » (Romains 7:18). La liberté ne vient pas d'un effort de plus, mais de la grâce, de la lumière et des frères.",
                   "plan": ["Écris tes déclencheurs : heures, lieux, émotions.", "Prépare un plan pour chaque moment à risque.", "Choisis un partenaire de redevabilité et appelle-le cette semaine."],
                   "reco": ["r:purete", "p:plan-anti-rechute", "p:partenaire-redevabilite", "p:defi-liberte"]},
        "isole": {"nom": "Le Soldat isolé", "texte": "Tu portes ça seul, et la honte te garde dans le noir. C'est exactement ce qui le rend si fort. Le jour où j'ai tout avoué, le péché a perdu sa puissance. Tu n'es pas seul, et tu n'es pas ton combat.",
                  "plan": ["Parle de ton combat à un homme de confiance ou à ton pasteur, cette semaine.", "Lis Romains 8:1 chaque matin : aucune condamnation.", "Si ça touche ta santé, ton couple ou ton travail, fais-toi aussi aider par un professionnel."],
                  "reco": ["r:purete", "r:revenir", "p:plan-anti-rechute", "p:partenaire-redevabilite", "u:mon-histoire/#aveu|Lire comment j'en suis sorti"]},
    },
}

# ------------------------------------------------------------------ MARIAGE
Q["mariage"] = {
    "titre": "Mariage et couple : où en es-tu ?",
    "court": "Mariage", "dom": "amour", "univers": "ecclesia", "couleur": "#A8473A",
    "accroche": "Célibataire, en couple, fiancé ou marié : 7 questions pour savoir quoi construire maintenant.",
    "intro": "Je me suis marié à 22 ans et je suis devenu beau-père le même jour. J'aurais aimé savoir certaines choses avant. 2 minutes.",
    "questions": [
        ("Ta situation :", [
            ("Célibataire", {"attente": 3, "prepare": 3}),
            ("En fréquentation", {"prepare": 5}),
            ("Fiancé", {"fiance": 8}),
            ("Marié", {"construction": 4, "tempete": 4})]),
        ("Ce que tu ressens par rapport à ta situation :", [
            ("De l'impatience ou de la tristesse", {"attente": 3, "tempete": 1}),
            ("De l'espoir, je me prépare", {"prepare": 3, "fiance": 1}),
            ("De la joie et de l'envie de construire", {"fiance": 1, "construction": 2}),
            ("De la fatigue, des tensions", {"tempete": 3})]),
        ("Le mariage, pour toi, c'est surtout :", [
            ("Ce qui remplira enfin le vide", {"attente": 3}),
            ("Une alliance devant Dieu", {"prepare": 2, "construction": 2}),
            ("Un projet à deux à préparer sérieusement", {"fiance": 2, "prepare": 1}),
            ("Plus dur que ce que j'imaginais", {"tempete": 3})]),
        ("Tes finances, ton caractère, ta foi : te sens-tu prêt à porter un foyer ?", [
            ("Pas du tout", {"attente": 2, "tempete": 1}),
            ("En partie", {"prepare": 2, "fiance": 1}),
            ("Oui, j'y travaille chaque jour", {"construction": 2, "prepare": 1}),
            ("Je porte déjà un foyer, mais difficilement", {"tempete": 2})]),
        ("La communication (avec ta future femme, ou ta femme) :", [
            ("Je n'ai personne pour l'instant", {"attente": 2}),
            ("On se parle de tout, même des sujets durs", {"prepare": 1, "fiance": 1, "construction": 2}),
            ("On évite certains sujets", {"fiance": 1, "tempete": 2}),
            ("Les disputes reviennent souvent", {"tempete": 4})]),
        ("Votre vie spirituelle à deux :", [
            ("Pas encore concerné", {"attente": 1, "prepare": 1}),
            ("On prie et on lit ensemble régulièrement", {"construction": 3}),
            ("Rarement", {"fiance": 1, "tempete": 1}),
            ("Jamais", {"tempete": 2})]),
        ("Ton besoin aujourd'hui :", [
            ("Vivre mon célibat avec Dieu, sans attendre passivement", {"attente": 3}),
            ("Savoir si je suis prêt à m'engager", {"prepare": 3}),
            ("Préparer notre mariage à deux", {"fiance": 3}),
            ("Construire un couple solide", {"construction": 3}),
            ("Restaurer notre mariage", {"tempete": 4})]),
    ],
    "profils": {
        "attente": {"nom": "Le Célibataire en attente", "texte": "Tu attends le mariage comme une ligne d'arrivée. J'ai idolâtré le mariage pendant des années, en pensant qu'une femme remplirait le vide de mon cœur. Le célibat n'est pas une salle d'attente : c'est le moment de devenir l'homme que ta future femme pourra suivre.",
                    "plan": ["Écris ce que tu attends du mariage, et demande-toi si Dieu y a la première place.", "Choisis un domaine à construire cette année : foi, finances ou corps.", "Sers dans ton église plutôt que d'attendre."],
                    "reco": ["r:identite", "p:celibat-salle-d-attente", "p:se-preparer-a-rencontrer-sa-femme", "p:preparer-son-mariage"]},
        "prepare": {"nom": "L'Homme qui se prépare", "texte": "Tu te poses les bonnes questions avant de t'engager. C'est rare et précieux. Se préparer, ce n'est pas avoir tout réglé : c'est savoir où tu vas et avec qui.",
                    "plan": ["Passe la check-list avant de demander en mariage.", "Parlez des sujets qui fâchent : argent, enfants, foi, familles.", "Entoure-toi d'un couple plus âgé qui peut vous conseiller."],
                    "reco": ["r:pret", "p:suis-je-pret", "p:cinquante-questions-fiancailles", "p:defi-mariage", "p:preparer-son-mariage"], "offre": "MARIAGE"},
        "fiance": {"nom": "Le Futur marié", "texte": "Le mariage approche. La cérémonie dure une journée, le mariage toute une vie : c'est maintenant qu'on pose les fondations. Diana et moi avions des rendez-vous pour nous poser des questions, et ça nous a beaucoup aidés.",
                   "plan": ["Un rendez-vous par semaine pour vous poser de vraies questions.", "Faites votre premier budget à deux avant le mariage.", "Priez ensemble pour votre futur foyer, même 5 minutes."],
                   "reco": ["r:pret", "p:cinquante-questions-fiancailles", "p:preparer-le-mariage-a-deux", "p:defi-mariage"], "offre": "MARIAGE"},
        "construction": {"nom": "Le Jeune marié qui construit", "texte": "Ton couple tient debout, et tu veux le bâtir solidement. La première année a éprouvé nos caractères : le mariage révèle ce qu'il y a dans le cœur. Continue de poursuivre ta femme comme au premier jour.",
                         "plan": ["15 minutes de vraie conversation chaque soir, sans téléphone.", "Un rendez-vous rien qu'à deux chaque semaine.", "Prends les devants pour prier avec ta femme."],
                         "reco": ["r:pere", "p:trente-jours-aimer-ta-femme", "p:preparer-le-mariage-a-deux", "p:formation-ecclesia"], "offre": "COUPLE"},
        "tempete": {"nom": "Le Couple dans la tempête", "texte": "Les tensions s'accumulent et tu es fatigué. Ce n'est pas la fin : avec Dieu au centre, ce qui est cassé peut être restauré. Le vrai ennemi n'est pas ta femme. Attaquez le problème ensemble, pas l'un l'autre.",
                    "plan": ["Cette semaine, demande pardon pour ta part, sans « mais ».", "Arrête une critique et remplace-la par un encouragement par jour.", "Faites-vous accompagner par un pasteur ou un conseiller conjugal. En cas de violence ou de danger, protège-toi et demande de l'aide tout de suite."],
                    "reco": ["p:restaurer-son-mariage", "p:trente-jours-aimer-ta-femme", "u:#contact|M'écrire"], "offre": "COUPLE"},
    },
}

# ------------------------------------------------------------------ FINANCES
Q["finances"] = {
    "titre": "Quel est ton profil financier ?",
    "court": "Finances", "dom": "finances", "univers": "ecclesia", "couleur": "#3D6B52",
    "accroche": "6 questions pour savoir quoi faire de ton argent, dans le bon ordre.",
    "intro": "En 2025, certains mois, il me restait moins de 300 € net. Un budget tenu au centime a tout changé. Ce test ne remplace pas un conseiller financier. 2 minutes.",
    "note": "Ce test est pédagogique et ne constitue pas un conseil financier personnalisé.",
    "questions": [
        ("La fin du mois :", [
            ("Souvent dans le rouge", {"survie": 4}),
            ("Juste, sans marge", {"survie": 1, "flou": 2}),
            ("Ça passe, j'épargne un peu", {"epargnant": 2}),
            ("Serein, tout est prévu", {"batisseur": 3})]),
        ("Ton budget :", [
            ("Je ne sais pas où part mon argent", {"flou": 4}),
            ("Je l'ai dans la tête", {"flou": 2, "epargnant": 1}),
            ("Il est écrit, mais je ne le suis pas toujours", {"epargnant": 2}),
            ("Je le tiens chaque mois", {"batisseur": 3})]),
        ("Ton épargne de sécurité :", [
            ("Aucune", {"survie": 2, "flou": 2}),
            ("Moins d'un mois de dépenses", {"flou": 2}),
            ("1 à 3 mois", {"epargnant": 2}),
            ("3 à 6 mois ou plus", {"epargnant": 2, "batisseur": 2})]),
        ("Tes crédits à la consommation (auto, achats, découvert) :", [
            ("Plusieurs, et ils me pèsent", {"survie": 4}),
            ("Un, je le gère", {"flou": 2}),
            ("Aucun", {"epargnant": 1, "batisseur": 2}),
            ("Je ne sais pas exactement", {"flou": 3})]),
        ("Donner (église, personnes dans le besoin) :", [
            ("Je n'y arrive pas", {"survie": 2}),
            ("Quand il reste quelque chose", {"flou": 1, "epargnant": 2}),
            ("Régulièrement", {"batisseur": 2}),
            ("En premier, avant tout le reste", {"batisseur": 3})]),
        ("Tes projets (maison, enfants, investissement) :", [
            ("Je survis, je n'y pense pas", {"survie": 3}),
            ("J'y pense, sans plan", {"flou": 3}),
            ("J'épargne, mais je ne sais pas comment investir", {"epargnant": 4}),
            ("J'ai un plan et j'investis déjà", {"batisseur": 3})]),
    ],
    "profils": {
        "survie": {"nom": "Le Survivant", "texte": "L'argent te stresse chaque mois. Je connais ce sentiment. La sortie ne commence pas par gagner plus, mais par voir clair : chaque euro doit avoir une mission avant que le mois commence.",
                   "plan": ["Note toutes tes dépenses pendant 30 jours, au centime.", "Coupe 3 dépenses non essentielles dès ce mois-ci.", "Rembourse d'abord le crédit le plus cher, sans en ouvrir de nouveau."],
                   "reco": ["r:budget", "p:planificateur-budgetaire", "p:mon-budget-selon-la-bible"]},
        "flou": {"nom": "Le Navigateur à vue", "texte": "Ça passe, mais tu ne sais pas vraiment comment. Sans budget écrit, ton argent part sans que tu décides. Un budget n'est pas une prison : c'est te donner la permission de dépenser en paix.",
                 "plan": ["Écris ton premier budget : revenus, charges fixes, don, épargne, reste à vivre.", "Constitue un mois de dépenses de côté.", "Fais le point 15 minutes chaque dimanche soir."],
                 "reco": ["r:budget", "p:planificateur-budgetaire", "p:tableau-habitudes-90-jours"]},
        "epargnant": {"nom": "L'Épargnant prudent", "texte": "Tu as posé les bases : budget, épargne. La prochaine étape, c'est de faire travailler ton argent sur le long terme, et de donner sans attendre qu'il reste quelque chose.",
                      "plan": ["Complète ton épargne de sécurité à 3 à 6 mois de dépenses.", "Renseigne-toi sur l'investissement long terme simple et diversifié (par exemple des fonds indiciels) et ses risques.", "Fixe un pourcentage de don, versé en premier."],
                      "reco": ["r:budget", "p:donner-generosite", "p:mon-budget-selon-la-bible", "p:batir-pour-l-eternite"]},
        "batisseur": {"nom": "Le Bâtisseur", "texte": "Tu gères bien : tu donnes, tu épargnes, tu investis. Garde ton cœur au bon endroit : l'argent est un bon serviteur et un mauvais maître. Bâtis pour ta famille, et pour l'éternité.",
                      "plan": ["Écris ta vision financière à 10 ans avec ta femme.", "Prévois la transmission et la protection de ta famille.", "Aide un frère à faire son premier budget."],
                      "reco": ["p:batir-pour-l-eternite", "p:vanite-ou-eternite", "p:donner-generosite"]},
    },
}

# ------------------------------------------------------------------ PIANO
Q["piano"] = {
    "titre": "Quel pianiste de louange es-tu ?",
    "court": "Piano", "dom": "piano", "univers": "piano", "couleur": "#7B5BA6",
    "accroche": "6 questions pour savoir par où commencer pour accompagner la louange.",
    "intro": "J'ai appris le piano seul, à l'oreille, pour la louange. Ton profil te dit quelle étape travailler maintenant. 2 minutes.",
    "questions": [
        ("Ton niveau au piano :", [
            ("Je n'ai jamais joué", {"zero": 4}),
            ("Je connais quelques morceaux avec des tutos", {"autodidacte": 4}),
            ("J'ai appris avec des partitions", {"lecteur": 4}),
            ("Je joue déjà à l'église ou en groupe", {"louange": 4})]),
        ("Les accords :", [
            ("Je ne sais pas ce que c'est", {"zero": 3}),
            ("Je connais quelques accords majeurs", {"autodidacte": 2, "zero": 1}),
            ("Je sais les lire, pas les improviser", {"lecteur": 3}),
            ("Je sais les enchaîner et les renverser", {"louange": 3})]),
        ("Jouer à l'oreille :", [
            ("Impossible pour l'instant", {"zero": 2, "lecteur": 2}),
            ("Je trouve parfois la mélodie", {"autodidacte": 3}),
            ("Je sais lire, mais sans partition je bloque", {"lecteur": 3}),
            ("Je trouve souvent les accords d'un chant", {"louange": 3})]),
        ("Ce qui te bloque le plus :", [
            ("Je ne sais pas par où commencer", {"zero": 3}),
            ("Je stagne, je joue toujours la même chose", {"autodidacte": 3}),
            ("Je suis dépendant de la partition", {"lecteur": 3}),
            ("Je veux un jeu plus riche et plus fluide", {"louange": 3})]),
        ("Ton temps de pratique :", [
            ("Je n'ai pas encore d'instrument", {"zero": 2}),
            ("Quelques minutes de temps en temps", {"autodidacte": 2, "zero": 1}),
            ("Plusieurs fois par semaine", {"lecteur": 1, "louange": 1}),
            ("Presque chaque jour", {"louange": 2})]),
        ("Ton objectif :", [
            ("Jouer mes premiers chants", {"zero": 3}),
            ("Accompagner un chant sans tuto", {"autodidacte": 3}),
            ("Me libérer de la partition", {"lecteur": 3}),
            ("Servir dans l'équipe de louange avec assurance", {"louange": 3})]),
    ],
    "profils": {
        "zero": {"nom": "Le Débutant complet", "texte": "Tu pars de zéro, et c'est parfait : tu n'as pas de mauvaises habitudes. Avec 4 accords, tu peux déjà accompagner des dizaines de chants de louange. J'ai commencé comme ça, seul, en 2019.",
                 "plan": ["Apprends la gamme de Do et les 4 accords de Sol : G, D, Em, C.", "Joue 10 minutes par jour, main gauche la basse, main droite l'accord.", "Choisis un chant simple et accompagne-le cette semaine."],
                 "reco": ["p:quatre-accords", "p:apprendre-le-piano", "p:progressions-accords-louange"]},
        "autodidacte": {"nom": "L'Autodidacte bloqué", "texte": "Tu as appris des morceaux par cœur, mais sans comprendre ce que tu joues. Il te manque la logique : les accords d'une tonalité et les progressions qui reviennent dans presque tous les chants.",
                        "plan": ["Apprends les 6 accords de la tonalité de Sol et leurs degrés.", "Travaille la progression 1-5-6-4 dans 3 tonalités.", "Relève les accords d'un chant à l'oreille, une phrase à la fois."],
                        "reco": ["p:progressions-accords-louange", "p:jouer-a-l-oreille", "p:apprendre-le-piano"]},
        "lecteur": {"nom": "Le Lecteur de partitions", "texte": "Tu as une vraie base technique, mais la partition est devenue une béquille. Bonne nouvelle : ta technique va t'aider à aller très vite. Il te faut apprendre à penser en accords, plus en notes.",
                    "plan": ["Joue un chant connu uniquement à partir de sa grille d'accords.", "Apprends les renversements pour bouger le moins possible.", "Chaque jour, cherche à l'oreille la basse d'un chant."],
                    "reco": ["p:jouer-a-l-oreille", "p:grilles-20-cantiques", "p:progressions-accords-louange"]},
        "louange": {"nom": "Le Musicien de louange", "texte": "Tu sers déjà. La prochaine étape : un jeu plus riche (sus2, add9, 7e), des transitions fluides et la capacité de suivre le chef de louange et le Saint-Esprit sans paniquer.",
                    "plan": ["Ajoute une couleur par semaine : sus2, add9, maj7.", "Travaille les accords avec basse (G/B) pour des basses qui descendent.", "Apprends à transposer un chant dans 3 tonalités."],
                    "reco": ["p:progressions-accords-louange", "p:grilles-20-cantiques", "p:apprendre-le-piano"]},
    },
}

ORDRE = ["bilan", "corps", "foi", "liberte", "mariage", "finances"]  # le piano a son test de positionnement : /piano/test/

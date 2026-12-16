/* Bilan TEMPLE : questions, profils et blocs d'assemblage.
   Source : Notion « Le Bilan TEMPLE : test de positionnement et diagnostic ultime ».
   Chaque option porte « v » (note de 0 à 4) et/ou « f » (drapeau utilisé par le calcul). */
window.TEMPLE = {
  parties: {
    "0": "Sécurité", A: "Toi", B: "Ton cap", C: "Ton histoire", D: "Ton corps", E: "Ton âme", F: "Ton esprit", N: "Ton niveau", G: "Tes mots"
  },

  questions: [
    { id: "S", p: "0", type: "secu", q: "Avant de commencer : ta sécurité.", aide: "Réponds honnêtement. Un « oui » ne t'empêche pas de faire le Bilan : il change seulement le point de départ.",
      items: [
        "Un médecin t'a-t-il déjà dit que tu avais un problème cardiaque ou une tension trop élevée ?",
        "Ressens-tu une douleur dans la poitrine au repos ou à l'effort ?",
        "As-tu déjà perdu connaissance ou eu des vertiges importants pendant un effort ?",
        "As-tu une douleur ou une blessure (os, articulation, dos) qui s'aggrave avec l'effort ?",
        "Prends-tu un traitement pour le cœur, la tension ou le diabète ?",
        "Y a-t-il une autre raison médicale pour laquelle tu ne devrais pas reprendre une activité physique ?"
      ] },

    { id: "A1", p: "A", q: "Ton âge ?", o: [{ t: "18 à 24 ans" }, { t: "25 à 34 ans" }, { t: "35 à 44 ans", f: "35" }, { t: "45 ans et plus", f: "35" }] },
    { id: "A2", p: "A", type: "mesures", q: "Tes mesures (facultatif)", aide: "Le tour de taille se mesure au nombril, ventre relâché, avec un mètre ruban. Il dit souvent plus que la balance." },
    { id: "A3", p: "A", q: "Ta saison de vie ?", o: [
      { t: "Étudiant", f: "etudiant" }, { t: "Jeune actif, je vis seul", f: "actif" }, { t: "En couple ou fiancé, sans enfant", f: "couple" },
      { t: "Papa d'un enfant de moins de 3 ans", f: "papa" }, { t: "Père de famille (enfants plus grands)", f: "pere" },
      { t: "Horaires décalés ou métier physique", f: "decale" }, { t: "Je voyage beaucoup pour le travail", f: "voyage" }] },
    { id: "A4", p: "A", q: "Ta journée type ?", o: [{ t: "Assis plus de 7 heures (bureau, études, conduite)", f: "assis" }, { t: "Entre assis et debout" }, { t: "Debout et physique toute la journée" }] },
    { id: "A5", p: "A", q: "Combien de créneaux réalistes par semaine pour t'entraîner ?", o: [{ t: "1" }, { t: "2" }, { t: "3" }, { t: "4 et plus" }] },
    { id: "A6", p: "A", q: "Combien de temps par créneau ?", o: [{ t: "30 minutes" }, { t: "45 minutes" }, { t: "1 heure" }, { t: "Plus d'une heure" }] },
    { id: "A7", p: "A", q: "Où t'entraînes-tu (ou t'entraînerais-tu) ?", o: [
      { t: "Je suis abonné à une salle et j'y vais régulièrement" }, { t: "Je suis abonné, mais j'y vais moins d'une fois par semaine", f: "fantome" },
      { t: "À la maison, avec un peu de matériel" }, { t: "À la maison, sans matériel" }, { t: "Dehors (parc, barres)" }] },

    { id: "B1", p: "B", q: "Ce que tu veux le plus dans 12 semaines ?", o: [
      { t: "Perdre mon ventre et voir enfin mon corps", f: "secher" }, { t: "Prendre du muscle, ne plus avoir l'air frêle", f: "construire" },
      { t: "Devenir vraiment fort, faire monter mes charges", f: "fort" }, { t: "Être sec et musclé en même temps", f: "secmuscle" },
      { t: "Retrouver de l'énergie, un dos qui tient, la santé", f: "forme" }, { t: "Être fort et endurant (course, sports)", f: "hybride" },
      { t: "Maîtriser mon poids de corps (tractions, muscle-up, figures)", f: "pdc" }] },
    { id: "B2", p: "B", q: "Et en deuxième ?", o: [
      { t: "Perdre mon ventre", f: "secher" }, { t: "Prendre du muscle", f: "construire" }, { t: "Devenir fort", f: "fort" },
      { t: "Être sec et musclé", f: "secmuscle" }, { t: "Retrouver la forme et la santé", f: "forme" }, { t: "Être fort et endurant", f: "hybride" },
      { t: "Maîtriser mon poids de corps", f: "pdc" }, { t: "Rien d'autre", f: "" }] },

    { id: "C1", p: "C", q: "Depuis combien de temps t'entraînes-tu de façon régulière ?", aide: "Au moins 2 fois par semaine, sans pause de plus d'un mois.", o: [
      { t: "Jamais, ou plus depuis longtemps", f: "jamais" }, { t: "Moins de 6 mois", f: "m6" }, { t: "6 mois à 1 an", f: "a1" }, { t: "1 à 3 ans", f: "a3" }, { t: "Plus de 3 ans", f: "a3p" }] },
    { id: "C2", p: "C", q: "Combien de fois as-tu (re)commencé le sport ces 3 dernières années ?", o: [
      { t: "Je n'ai jamais arrêté", v: 4 }, { t: "Une fois", v: 3 }, { t: "2 ou 3 fois", v: 1, f: "c23" }, { t: "4 fois ou plus", v: 0, f: "c4" }] },
    { id: "C3", p: "C", q: "La dernière fois que tu as arrêté (ou que tu as stagné), qu'est-ce qui s'est passé ?", o: [
      { t: "Une semaine ratée, puis deux, et j'ai tout lâché", f: "rate" }, { t: "La motivation est retombée", f: "motiv" },
      { t: "Les études, le travail ou un déménagement ont pris la place", f: "vie" }, { t: "Un enfant est arrivé, ou la famille m'a pris tout mon temps", f: "famille" },
      { t: "Je ne savais pas quoi faire à la salle, ou je me sentais regardé", f: "salle" }, { t: "J'ai changé de programme, puis encore, et je me suis perdu", f: "programmes" },
      { t: "Je n'ai jamais arrêté, mais je ne progresse plus", f: "plafond" }, { t: "Une douleur ou une blessure", f: "douleur" },
      { t: "J'étais épuisé et stressé, j'ai craqué (nourriture, écrans, alcool)", f: "craque" }, { t: "Je me suis mis trop de pression, et j'ai fini par saturer", f: "pression" }] },
    { id: "C4", p: "C", type: "phrases", q: "Laquelle de ces phrases te ressemble le plus ?", aide: "Prends la première qui te parle. C'est la question la plus importante du Bilan." },
    { id: "C5", p: "C", type: "phrases", second: true, q: "Et la deuxième qui te ressemble ?" },
    { id: "C6", p: "C", q: "Avant, tu faisais du sport ?", o: [
      { t: "Jamais vraiment" }, { t: "Un peu, pour le plaisir" }, { t: "En club ou en compétition, et j'ai arrêté il y a plus de 2 ans", f: "ancien" }, { t: "En club ou en compétition, et j'en fais encore" }] },

    { id: "D1", p: "D", q: "Quand tu te regardes torse nu, tu vois plutôt :", o: [
      { t: "Un ventre qui déborde", v: 0, f: "ventre" }, { t: "Un peu de ventre, pas de muscle visible", v: 1, f: "ventre" },
      { t: "Un corps mou, ni gros ni musclé", v: 1, f: "mou" }, { t: "Un corps trop mince, frêle", v: 1, f: "frele" },
      { t: "Un corps correct, que je veux affiner", v: 3 }, { t: "Un corps sec et musclé", v: 4 }] },
    { id: "D2", p: "D", q: "Combien de pompes propres d'affilée ?", aide: "Corps gainé, poitrine jusqu'au sol.", o: [
      { t: "0 à 4", v: 0 }, { t: "5 à 14", v: 1 }, { t: "15 à 29", v: 2 }, { t: "30 à 44", v: 3 }, { t: "45 et plus", v: 4 }] },
    { id: "D3", p: "D", q: "Combien de tractions strictes ?", o: [
      { t: "Aucune", v: 0 }, { t: "1 à 4", v: 1 }, { t: "5 à 9", v: 2 }, { t: "10 à 14", v: 3 }, { t: "15 et plus, ou lestées", v: 4 }] },
    { id: "D4", p: "D", q: "Tes charges, ces 3 derniers mois ?", o: [
      { t: "Je ne m'entraîne pas avec des charges", v: 0 }, { t: "Je ne les note pas, je ne sais pas", v: 1 },
      { t: "Elles ne bougent plus depuis 3 mois ou plus", v: 1, f: "bloque" }, { t: "Elles montent un peu", v: 3 }, { t: "Elles montent régulièrement, je les note", v: 4 }] },
    { id: "D5", p: "D", q: "Ton souffle ?", o: [
      { t: "Essoufflé après 2 ou 3 étages", v: 0 }, { t: "Je ne peux pas courir 10 minutes sans m'arrêter", v: 1 }, { t: "Je cours 10 à 20 minutes", v: 2 },
      { t: "Je tiens 30 minutes d'effort continu", v: 3 }, { t: "Je cours 5 km ou plus sans problème", v: 4 }] },
    { id: "D6", p: "D", q: "As-tu des douleurs (dos, épaule, genou, autre) ?", o: [
      { t: "Aucune", v: 4 }, { t: "Parfois, après une longue journée", v: 3 },
      { t: "Régulières, elles me gênent à l'entraînement", v: 1 }, { t: "Elles m'empêchent de m'entraîner, ou je n'ose plus", v: 0 }] },
    { id: "D6b", p: "D", type: "check", si: (a) => a.D6 >= 2, q: "Où, et comment ?", aide: "Coche tout ce qui est vrai.", o: [
      { t: "Dos" }, { t: "Épaule" }, { t: "Genou" }, { t: "Hanche" }, { t: "Ailleurs" },
      { t: "La douleur descend dans la jambe, ou me réveille la nuit", f: "alerteDouleur" }] },
    { id: "D7", p: "D", q: "Peux-tu t'accroupir à fond, talons au sol, et toucher tes orteils jambes tendues ?", o: [
      { t: "Ni l'un ni l'autre", v: 0 }, { t: "L'un des deux, avec difficulté", v: 1 }, { t: "L'un des deux", v: 2 }, { t: "Les deux, un peu raide", v: 3 }, { t: "Les deux, facilement", v: 4 }] },
    { id: "D8", p: "D", q: "Tu dors combien, la plupart des nuits ?", o: [
      { t: "Moins de 5 h, ou des nuits très coupées", v: 0 }, { t: "5 à 6 h", v: 1 }, { t: "6 à 7 h", v: 2 },
      { t: "7 à 8 h, mais je me réveille fatigué", v: 3 }, { t: "7 à 8 h, et je me réveille en forme", v: 4 }] },
    { id: "D9", p: "D", type: "check", q: "Ton assiette, une semaine normale ?", aide: "Coche tout ce qui est vrai. Rien de coché : parfait.", o: [
      { t: "Je commande ou je mange dehors 3 fois ou plus par semaine" }, { t: "Je grignote le soir" },
      { t: "Je saute souvent le petit déjeuner, puis j'ai très faim" }, { t: "J'ai rarement des protéines (viande, poisson, œufs, laitages, légumineuses) à chaque repas" },
      { t: "Je mange peu de légumes" }, { t: "Je bois des sodas ou des jus tous les jours" }] },
    { id: "D10", p: "D", q: "L'alcool, une semaine normale ?", o: [
      { t: "Jamais ou presque", v: 4 }, { t: "1 à 4 verres", v: 3 }, { t: "5 à 9 verres", v: 2 }, { t: "10 verres ou plus", v: 0 }, { t: "Surtout le week-end, et je ne compte pas", v: 1 }] },

    { id: "E1", p: "E", q: "Quand tu décides de t'y mettre, tu tiens combien de temps ?", o: [
      { t: "Quelques jours", v: 0 }, { t: "2 à 3 semaines", v: 1 }, { t: "1 à 2 mois", v: 2 }, { t: "3 à 6 mois", v: 3 }, { t: "Je ne m'arrête pas", v: 4 }] },
    { id: "E2", p: "E", q: "Ton regard sur toi-même ?", o: [
      { t: "J'évite les miroirs et les photos", v: 0 }, { t: "Je me compare tout le temps aux autres", v: 1 }, { t: "Il y a des jours avec et des jours sans", v: 2 },
      { t: "Je me trouve correct, je veux progresser", v: 3 }, { t: "Je suis en paix avec mon corps, je le fais progresser", v: 4 }] },
    { id: "E3", p: "E", q: "Ton rapport à la nourriture ?", o: [
      { t: "Je mange quand je suis stressé, fatigué ou que je m'ennuie", v: 1, f: "emotion" }, { t: "Je mange sans y penser, vite, devant un écran", v: 2 },
      { t: "Je mange normalement, sans obsession", v: 4 }, { t: "Je contrôle tout, et un écart me fait culpabiliser", v: 1, f: "controle" },
      { t: "Je mange beaucoup certains jours et très peu d'autres", v: 2, f: "irregulier" }] },
    { id: "E3b", p: "E", type: "check", q: "Une dernière chose sur la nourriture (facultatif)", aide: "Cette réponse n'est jamais enregistrée. Elle sert seulement à t'orienter si besoin.", o: [
      { t: "Il m'arrive de me faire vomir, de ne plus manger pendant un jour entier, ou de m'entraîner pour compenser chaque repas", f: "alerteTCA" }] },
    { id: "E4", p: "E", q: "Ton niveau de stress ces dernières semaines ?", o: [
      { t: "Je suis sous l'eau en permanence", v: 0 }, { t: "Souvent trop", v: 1 }, { t: "Gérable", v: 3 }, { t: "Calme", v: 4 }] },
    { id: "E5", p: "E", q: "Ton moral ces deux dernières semaines ?", aide: "Cette réponse n'est jamais enregistrée.", o: [
      { t: "Bon", v: 4 }, { t: "Variable", v: 3 }, { t: "Souvent bas, j'ai perdu goût à beaucoup de choses", v: 1 },
      { t: "Très bas, je me dis parfois que ça ne vaut pas le coup", v: 0, f: "alerteMoral" }] },
    { id: "E6", p: "E", q: "Tes soirées ?", o: [
      { t: "Je scrolle ou je joue jusqu'à tard, sans m'en rendre compte", v: 0 }, { t: "Souvent trop d'écran, couché après minuit", v: 1 },
      { t: "Ça dépend des soirs", v: 2 }, { t: "Je coupe à une heure raisonnable", v: 3 }, { t: "J'ai une routine du soir que je tiens", v: 4 }] },
    { id: "E7", p: "E", q: "Si tu rates une séance ou fais un gros écart, tu fais quoi ?", o: [
      { t: "Je laisse tomber la semaine, voire tout", v: 0 }, { t: "Je culpabilise et je me rattrape en faisant double", v: 1, f: "double" },
      { t: "Je mets plusieurs jours à repartir", v: 2 }, { t: "Je reprends le lendemain", v: 4 }] },

    { id: "F1", p: "F", q: "Pourquoi veux-tu changer, au fond ?", o: [
      { t: "Je ne sais pas trop", v: 0 }, { t: "Pour plaire, pour l'image", v: 1 }, { t: "Pour me sentir mieux dans mon corps", v: 2 },
      { t: "Pour ma santé et mon énergie", v: 3 }, { t: "Pour ma famille, et pour l'homme que je veux devenir", v: 4 }] },
    { id: "F2", p: "F", q: "Si demain tu perdais ton physique ou ta force, tu te sentirais :", o: [
      { t: "Plus rien", v: 0 }, { t: "Beaucoup moins", v: 1 }, { t: "Un peu moins", v: 2 }, { t: "Le même homme, déçu", v: 3 }, { t: "Le même homme", v: 4 }] },
    { id: "F3", p: "F", q: "Ton corps, pour toi, c'est :", o: [
      { t: "Une source de honte", v: 0 }, { t: "Quelque chose que j'ai laissé tomber", v: 1 }, { t: "Un projet à perfectionner sans fin", v: 1, f: "projet" },
      { t: "Un outil", v: 3 }, { t: "Un bien qu'on m'a confié, et dont je prends soin", v: 4 }] },
    { id: "F4", p: "F", q: "Qui sait que tu veux changer ?", o: [
      { t: "Personne", v: 0 }, { t: "Une personne, mais elle ne me suit pas", v: 1 }, { t: "Ma femme ou un proche m'encourage", v: 3 },
      { t: "J'ai quelqu'un à qui je rends des comptes, ou je m'entraîne avec quelqu'un", v: 4 }] },
    { id: "F5", p: "F", q: "Un jour de repos complet, tu le vis comment ?", o: [
      { t: "Je ne m'arrête jamais", v: 1 }, { t: "Je culpabilise", v: 1 }, { t: "Mes jours de repos, c'est surtout quand je lâche tout", v: 1 },
      { t: "Ça me va", v: 3 }, { t: "Je le protège, il fait partie du plan", v: 4 }] },
    { id: "F6", p: "F", q: "Ceux qui vivent avec toi (ou tes proches) te voient plutôt :", o: [
      { t: "Fatigué et irritable", v: 0 }, { t: "Souvent assis ou sur un écran", v: 1 }, { t: "Ni l'un ni l'autre", v: 2 }, { t: "Actif", v: 3 },
      { t: "En forme, et ils s'y mettent avec moi", v: 4 }] },
    { id: "F7", p: "F", q: "La foi, pour toi ?", aide: "Cette question ne compte dans aucun score. Elle choisit seulement les mots de ton résultat.", o: [
      { t: "Ce n'est pas pour moi", f: "ouvert" }, { t: "Je me pose des questions", f: "curieux" }, { t: "Je suis croyant", f: "croyant" },
      { t: "La foi est au centre de ma vie", f: "croyant" }, { t: "Je préfère ne pas répondre", f: "ouvert" }] },

    { id: "N1", p: "N", q: "Tes séances sont-elles écrites à l'avance, avec les charges notées ?", o: [
      { t: "Je ne m'entraîne pas", f: "rien" }, { t: "Non, au feeling", f: "feeling" }, { t: "Parfois", f: "parfois" },
      { t: "Oui, un programme que je suis", f: "programme" }, { t: "Oui, et je planifie mes cycles", f: "cycles" }] },
    { id: "N2", p: "N", type: "check", q: "Quels mots connais-tu vraiment (assez pour les expliquer) ?", aide: "Rien de coché : aucun, et c'est très bien de le dire.", o: [
      { t: "Surcharge progressive" }, { t: "RIR ou RPE" }, { t: "Semaine de décharge" }, { t: "Périodisation (blocs, cycles)" }] },
    { id: "N3", p: "N", q: "Ta meilleure performance récente (la plus proche) ?", o: [
      { t: "Je ne soulève pas de charges", f: "n0" }, { t: "Squat ou soulevé de terre en dessous de mon poids de corps", f: "n1" },
      { t: "Squat autour de mon poids de corps, soulevé de terre autour de 1,25 fois", f: "n2" },
      { t: "Squat autour de 1,5 fois mon poids, soulevé de terre autour de 2 fois", f: "n3" }, { t: "Au-delà, ou je fais de la compétition", f: "n4" }] },

    { id: "G1", p: "G", type: "texte", q: "En une phrase : qu'est-ce qui t'énerve le plus quand tu te regardes, ou quand tu t'entraînes ?", ph: "Écris-le avec tes mots. Je le lirai tel quel." },
    { id: "G2", p: "G", type: "texte", q: "Dans 12 semaines, qu'est-ce que tu veux pouvoir dire ?", ph: "Par exemple : « J'ai tenu, et je me reconnais dans le miroir. »" }
  ],

  /* Les 12 phrases de C4 et C5, une par profil */
  phrases: {
    rec: "Je commence toujours très fort, et je finis toujours par lâcher.",
    anc: "J'étais sportif. Aujourd'hui, je ne reconnais plus mon corps.",
    fan: "Je paie une salle où je ne vais presque jamais.",
    col: "Je connais plein de programmes, mais je n'en termine aucun.",
    sta: "Je m'entraîne sérieusement, mais je ne progresse plus.",
    cos: "Je suis fort, mais mon ventre cache tout.",
    mai: "Je mange beaucoup, et je ne prends rien.",
    ass: "Je ne suis ni gros ni musclé : je suis juste mou et fatigué.",
    per: "Je donne tout à ma famille et à mon travail. Il ne reste rien pour moi.",
    dos: "J'ai mal quelque part, et j'ai peur de me faire mal en m'entraînant.",
    ctr: "Je contrôle tout ce que je mange, et je culpabilise au moindre écart.",
    cmp: "Quand ça va mal, je mange, je bois ou je scrolle."
  },

  /* Ordre de protection, pour départager les égalités en dernier recours */
  protection: ["dos", "ctr", "cmp", "per", "rec", "fan", "ass", "cos", "mai", "anc", "sta", "col"],

  profils: {
    rec: {
      nom: "Le Recommenceur", devient: "L'Homme qui tient", trait: "en dents de scie",
      traitPhrase: "Et comme beaucoup, tu as déjà recommencé plusieurs fois : ton histoire avec le sport ressemble à des montagnes russes.",
      toi: "Tu connais le scénario par cœur. Un lundi, tu décides que cette fois, c'est la bonne. Tu achètes un programme, tu fais tout bien, tu te sens invincible deux semaines. Puis un soir de fatigue, un week-end chargé, une séance sautée. Puis deux. Et un matin, tu te rends compte que ça fait un mois. Tu n'as pas perdu ta motivation une fois : tu l'as perdue dix fois. Et chaque fois, tu t'en veux un peu plus.",
      vraiment: "Tu ne manques pas de volonté. Tu démarres chaque fois avec un plan fait pour une vie parfaite : 5 séances, zéro écart, zéro imprévu. La vie arrive, le plan casse, et comme il n'y avait pas de plan B, tu arrêtes tout. Le problème n'est pas toi : c'est le tout ou rien.",
      mensonge: "Je manque de volonté, je suis comme ça.",
      verite: "Un homme qui recommence dix fois n'est pas un homme sans volonté. C'est un homme qui n'a jamais eu de plan capable de survivre à sa vie.",
      verset: "« Car sept fois le juste tombe, et il se relève » (Proverbes 24:16). Ce qui compte, ce n'est pas de ne jamais tomber : c'est de se relever vite.",
      cout: "Dans un an, deux ou trois départs de plus, et un peu plus de doute sur toi. Dans cinq ans, une conviction installée : « je ne suis pas fait pour ça ». Et c'est faux.",
      deviens: "Un homme qui tient. Qui fait ses 3 séances même les semaines difficiles, en version courte s'il le faut. Qui rate une séance sans paniquer. Dont la parole envers lui-même redevient fiable. Après 12 semaines, il ne se demande plus s'il va tenir : il tient.",
      pas: ["Choisis 3 créneaux fixes cette semaine et écris-les dans ton agenda, comme des rendez-vous.", "Prépare ta séance de secours de 25 minutes (3 exercices, 3 séries) pour les jours sans.", "Dis à une personne que tu commences, et envoie-lui un message après chaque séance."],
      temple: "Le Minimum utile et le plan de secours (Entraînement), et un bilan chaque semaine avec moi (Lien).",
      offre: "coaching"
    },
    anc: {
      nom: "L'Ancien sportif", devient: "L'Athlète revenu", trait: "ancien athlète",
      traitPhrase: "Et ce qui rend ça plus dur, c'est que tu as été sportif : tu sais ce que ça fait d'être en forme.",
      toi: "Tu étais sportif. Foot, hand, basket, boxe, peu importe : tu courais, tu sautais, tu ne te posais pas de questions. Puis les études, le travail, un déménagement, la vie. Tu as arrêté « pour un temps ». Le temps a duré. Aujourd'hui, tu montes un escalier et tu sens que ce corps n'est plus celui que tu connaissais. Le pire, c'est que dans ta tête, tu es toujours l'athlète. Et quand tu reprends, tu reprends comme lui : trop fort, trop vite.",
      vraiment: "Ton corps a gardé la mémoire du geste, pas la condition. Tu reprends au niveau de tes souvenirs, pas au niveau de ton corps actuel : courbatures, blessure, découragement. Et sans club, sans coach, sans match le samedi, il n'y a plus de cadre qui t'oblige à venir.",
      mensonge: "Je sais faire, je n'ai besoin de personne.",
      verite: "Tu as un avantage énorme : ton corps a déjà été fort, il sait le redevenir. Il lui faut une reprise intelligente et un cadre, comme au club.",
      verset: "« Mais ceux qui se confient en l'Éternel renouvellent leur force » (Ésaïe 40:31).",
      cout: "Chaque année sans entraînement, tu perds un peu de muscle et beaucoup de confiance. Dans cinq ans, « l'ancien sportif » devient une histoire qu'on raconte, plus une réalité.",
      deviens: "Un athlète revenu. Pas celui de tes 17 ans : un homme plus fort que lui, plus intelligent dans sa préparation, qui a retrouvé le plaisir de se dépasser et une vraie condition, avec un cadre comme au club.",
      pas: ["Reprends à 60 % de ce que tu crois pouvoir faire, pendant 2 semaines.", "Fais un test de départ (pompes, squats, 2 km) et note-le.", "Choisis un objectif « de compétition » à 12 semaines : un 5 km, un nombre de tractions, une charge."],
      temple: "La progression graduée (Entraînement), un objectif chiffré et un cadre (Tête et Lien).",
      offre: "coaching"
    },
    fan: {
      nom: "Le Fantôme de la salle", devient: "L'Habitué", trait: "intimidé",
      traitPhrase: "Et la salle ne t'aide pas : tu ne t'y sens pas encore à ta place.",
      toi: "Tu as pris un abonnement. Tu y es allé, au début. Mais à la salle, tu ne savais pas vraiment quoi faire. Tu tournais entre les machines, tu regardais ce que faisaient les autres, tu avais l'impression que tout le monde voyait que tu n'étais pas à ta place. Petit à petit, tu y es allé moins. Aujourd'hui, le prélèvement passe chaque mois, et il te rappelle ce que tu ne fais pas.",
      vraiment: "Personne ne t'a appris les bases. Sans plan écrit, chaque séance demande de réfléchir, d'improviser, de t'exposer. C'est épuisant, et le cerveau évite ce qui est épuisant. Ce n'est pas de la paresse : c'est de l'incertitude.",
      mensonge: "Les autres me regardent et me jugent.",
      verite: "À la salle, presque tout le monde est occupé par lui-même. Ceux qui sont là depuis des années ont tous commencé à ta place. Avec un plan écrit, tu arrives, tu sais quoi faire, tu repars : tu n'es plus un visiteur, tu es un habitué.",
      verset: "« Fortifie-toi et prends courage » (Josué 1:9).",
      cout: "Un abonnement payé pour une culpabilité, et un corps qui ne change pas. Dans un an, plusieurs centaines d'euros, et la même gêne.",
      deviens: "Un habitué. Il arrive avec sa séance dans le téléphone, il connaît ses charges et les 6 mouvements de base. La salle devient son terrain, pas un lieu où il se sent jugé.",
      pas: ["Vas-y aux heures creuses cette semaine (en début d'après-midi ou tard le soir).", "Fais une seule séance écrite de 40 minutes avec 4 exercices simples, toujours les mêmes pendant 3 semaines.", "Filme une série d'un exercice pour vérifier ta technique."],
      temple: "Un plan écrit dans l'app et des vidéos techniques (Entraînement), la correction de ta technique (Lien).",
      offre: "coaching"
    },
    col: {
      nom: "Le Collectionneur de programmes", devient: "L'Homme d'un seul plan", trait: "dispersé",
      traitPhrase: "Et tu as tendance à changer de programme avant qu'il ait eu le temps de marcher.",
      toi: "Tu as tout vu. Les programmes push-pull-legs, full body, les méthodes de tel influenceur, les vidéos sur l'hypertrophie. Tu sais expliquer la surcharge progressive mieux que certains coachs. Mais toutes les 3 ou 4 semaines, tu tombes sur une nouvelle méthode qui a l'air meilleure, et tu changes. Résultat : beaucoup de connaissances, peu de résultats. Tu sais, mais tu ne construis pas.",
      vraiment: "Un programme met 8 à 12 semaines à porter du fruit. En changeant toutes les 3 semaines, tu restes toujours dans la phase où l'on apprend les mouvements, jamais dans celle où l'on progresse. L'information est devenue une distraction.",
      mensonge: "Il me manque encore le bon programme.",
      verite: "Le meilleur programme, c'est celui que tu suis 12 semaines. Un plan moyen suivi jusqu'au bout bat un plan parfait abandonné.",
      verset: "« Les projets de l'homme diligent ne mènent qu'à l'abondance, Mais celui qui agit avec précipitation n'arrive qu'à la disette » (Proverbes 21:5).",
      cout: "Dans un an, encore un an de « débutant avancé ». Ton savoir grandit, ton corps non.",
      deviens: "L'homme d'un seul plan. Il choisit, il s'engage 12 semaines, il note, il compare. Son savoir sert enfin son corps, et il pourra un jour l'enseigner aux autres.",
      pas: ["Désabonne-toi de 3 comptes fitness cette semaine.", "Choisis un seul programme et engage-toi par écrit à le suivre 12 semaines.", "Ouvre un carnet de charges et note chaque série."],
      temple: "Un plan unique de 12 semaines (Tête), le carnet de charges (Entraînement), et quelqu'un qui te dit « non, on ne change pas » (Lien).",
      offre: "autonomie"
    },
    sta: {
      nom: "Le Stagnant", devient: "Le Bâtisseur méthodique", trait: "au plafond",
      traitPhrase: "Et même quand tu t'entraînes, tes charges ont fini par plafonner.",
      toi: "Tu n'as rien à prouver sur ta régularité. Tu vas à la salle depuis longtemps, plusieurs fois par semaine. Mais tes charges ne bougent plus. Le développé couché est bloqué au même chiffre depuis des mois. Ton physique ne change plus vraiment. Tu en fais plus, tu ajoutes des séries, tu changes d'exercices. Rien. Tu commences à te demander si tu as atteint ton maximum.",
      vraiment: "Ce qui marchait la première année (ajouter de la charge à chaque séance) ne marche plus. Il faut maintenant un plan sur plusieurs semaines, une gestion de la fatigue, des points faibles travaillés et des semaines de décharge. Souvent aussi : pas de carnet, des séances au feeling, le max testé trop souvent, et un sommeil qui ne suit pas.",
      mensonge: "J'ai atteint mon potentiel.",
      verite: "Tu n'as pas atteint ton potentiel. Tu as atteint le potentiel de ta méthode. J'étais exactement là de 2022 à 2025. Le jour où j'ai écrit mes séances et planifié mes cycles, tout a bougé.",
      verset: "« Celui qui est fidèle dans les moindres choses l'est aussi dans les grandes » (Luc 16:10). La progression se cache dans les détails qu'on note.",
      cout: "Dans un an, la même charge, la même frustration, et peut-être une blessure de surutilisation.",
      deviens: "Un bâtisseur méthodique. Il sait où il en est, il sait où il va, il progresse par blocs, il protège sa récupération. Ses charges remontent, et il comprend pourquoi.",
      pas: ["Note tes charges et tes répétitions à toutes tes séances cette semaine.", "Arrête de tester ton max : garde 2 répétitions en réserve sur chaque série.", "Passe par le calculateur de 1RM et note tes 3 chiffres clés."],
      temple: "La planification en blocs et les semaines de décharge (Entraînement), le sommeil (Pause).",
      offre: "coaching"
    },
    cos: {
      nom: "Le Costaud enrobé", devient: "Le Costaud sec", trait: "enrobé",
      traitPhrase: "Et ton ventre cache une bonne partie du travail que tu fais déjà.",
      toi: "Tu es solide. Tu portes lourd, on t'appelle pour les déménagements, tu as de la force. Mais ton ventre cache tout. Habillé, tu as l'air costaud ; torse nu, tu as l'air gros. Tu aimes les repas en famille, le barbecue, les verres entre amis. Tu as déjà essayé de sécher, mais tu avais l'impression de perdre ta force et de vivre comme un moine.",
      vraiment: "Le muscle est là, sous une couche de gras que tes repas et tes verres entretiennent. Le problème n'est pas l'entraînement : c'est l'assiette et le verre. Et tu as peur de sécher parce que tu l'as toujours fait trop fort.",
      mensonge: "Sécher, c'est perdre sa force et sa vie sociale.",
      verite: "En gardant ta force comme priorité et en séchant doucement, tu peux perdre du ventre sans perdre tes charges. Tu n'as pas besoin de manger de la salade : tu as besoin d'ajuster les portions et les verres.",
      verset: "« Tout m'est permis, mais je ne me laisserai asservir par quoi que ce soit » (1 Corinthiens 6:12).",
      cout: "Chaque année, un peu plus de tour de taille, de souffle court et de genoux qui protestent. Ta force ne te protège pas de ça.",
      deviens: "Le costaud sec. Aussi fort, voire plus, avec un ventre qui a fondu. Il mange avec sa famille, il garde ses repas, il sait dire non au troisième verre. On voit enfin le travail.",
      pas: ["Mesure ton tour de taille ce matin et note-le.", "Compte tes verres et tes boissons sucrées pendant 7 jours, sans rien changer.", "Ajoute une paume de protéines à chaque repas et retire une demi-portion de féculents le soir."],
      temple: "La règle de l'assiette, avec les plats de ta famille (Manger), et ta force maintenue (Entraînement).",
      offre: "coaching"
    },
    mai: {
      nom: "Le Maigre qui ne prend pas", devient: "L'Homme bâti", trait: "sec de nature",
      traitPhrase: "Et ton corps a du mal à prendre, même quand tu as l'impression de bien manger.",
      toi: "On te dit que tu as de la chance de ne pas grossir. Toi, tu ne te trouves pas chanceux : tu te trouves frêle. Les t-shirts flottent, les bras sont fins, et même en t'entraînant, habillé, on ne voit rien. Tu as l'impression de manger beaucoup, de tout faire, et de ne rien prendre. Tu commences à croire que c'est ta génétique.",
      vraiment: "Le plus souvent, tu manges beaucoup certains jours et peu les autres, et la moyenne ne fait pas de surplus. Ajoute un programme qui ne progresse pas et un sommeil court, et ton corps n'a aucune raison de construire.",
      mensonge: "Ma génétique m'empêche de prendre.",
      verite: "À 14 ans, je pesais 52 kg et je me trouvais trop maigre. Aujourd'hui, j'en pèse 92. Ce n'était pas ma génétique : c'était le manque de régularité, dans l'assiette et dans la progression.",
      verset: "« Je te loue de ce que je suis une créature si merveilleuse » (Psaume 139:14). Ton corps n'est pas une erreur : c'est un chantier.",
      cout: "Dans un an, le même corps et un complexe qui grandit. Et la tentation de chercher des raccourcis dangereux.",
      deviens: "Un homme bâti. Il a pris du muscle propre, ses épaules remplissent ses t-shirts, ses charges ont grimpé. Il ne se cache plus.",
      pas: ["Pèse-toi 3 matins cette semaine et fais la moyenne.", "Mange 4 repas par jour, avec une paume de protéines et deux poignées de féculents à chacun.", "Choisis 5 exercices de base et ajoute un peu de charge ou une répétition à chaque séance."],
      temple: "Un surplus mesuré et régulier (Manger), la progression de charge (Entraînement), le sommeil (Pause).",
      offre: "coaching"
    },
    ass: {
      nom: "L'Homme assis", devient: "L'Homme debout", trait: "sédentaire",
      traitPhrase: "Et tes journées assises te volent une bonne partie de ton énergie.",
      toi: "Tu n'es pas gros, tu n'es pas musclé. Tu es entre les deux, un peu mou, un peu raide. Tu passes tes journées assis : bureau, voiture, canapé. Le soir, tu es fatigué alors que tu n'as pas bougé. Le dos tire, les épaules s'enroulent, tu t'essouffles vite. Tu n'as pas de grosse raison de t'y mettre, et c'est justement le problème : rien ne presse, alors rien ne change.",
      vraiment: "Ton corps s'adapte à ce que tu lui demandes. Tu lui demandes d'être assis : il devient très bon pour être assis. La fatigue que tu ressens n'est pas un manque de repos : c'est un manque de mouvement et de sommeil de qualité.",
      mensonge: "Je ne suis pas sportif, ce n'est pas pour moi.",
      verite: "95 % des adultes ne bougent pas assez. Tu n'es pas une exception, et tu n'es pas condamné. 3 séances et quelques milliers de pas de plus par jour suffisent à te redonner de l'énergie en quelques semaines.",
      verset: "« Glorifiez donc Dieu dans votre corps » (1 Corinthiens 6:20).",
      cout: "À partir de 30 ans, on perd du muscle chaque décennie, plus vite si on reste assis. Dans cinq ans, ton dos, ton souffle et ton énergie paieront.",
      deviens: "Un homme debout. Il marche, il porte, il monte les escaliers sans y penser. Son dos se tient, son énergie est stable, son corps commence à se dessiner.",
      pas: ["Lève-toi 5 minutes toutes les heures (une alarme suffit).", "Marche 20 minutes par jour cette semaine.", "Fais 2 séances de 30 minutes au poids du corps : squats, pompes inclinées, rowing avec une serviette, gainage."],
      temple: "Le niveau Reprendre (Entraînement), les pas de chaque jour et le sommeil (Pause).",
      offre: "coaching"
    },
    per: {
      nom: "Le Père qui passe en dernier", devient: "Le Père fort", trait: "épuisé",
      traitPhrase: "Et ta fatigue pèse lourd : tes nuits et tes journées ne te laissent pas beaucoup de marge.",
      toi: "Tu donnes tout. À ton travail, à ta femme, à tes enfants. Les nuits sont coupées, les journées pleines, et le soir, quand les enfants dorment enfin, il ne reste rien. Tu t'entraînais avant. Tu te dis que tu reprendras « quand ça ira mieux ». Mais tu sens que tu t'abîmes : le dos, le ventre, l'énergie, la patience. Et au fond, prendre une heure pour toi te semble égoïste.",
      vraiment: "Tu attends que la saison change pour prendre soin de toi. Mais ta famille a besoin d'un père en forme maintenant. Le problème n'est pas le temps, c'est le format : tu cherches les séances d'avant, alors que ta saison demande des séances courtes et un plan qui accepte les nuits blanches.",
      mensonge: "Prendre du temps pour moi, c'est en voler à ma famille.",
      verite: "Tu ne peux pas donner à ta famille ce que tu n'as plus. Trois séances de 40 minutes par semaine te rendent plus patient, plus présent, plus solide. Ta famille ne perd pas ton temps : elle gagne un père en forme.",
      verset: "« jamais personne n'a haï sa propre chair ; mais il la nourrit et en prend soin, comme Christ le fait pour l'Église » (Éphésiens 5:29).",
      cout: "Dans un an, quelques kilos et beaucoup de fatigue. Dans cinq ans, des enfants qui ont grandi avec un père épuisé, et un exemple qu'ils risquent de reproduire.",
      deviens: "Un père fort. Il joue au sol avec ses enfants sans avoir mal au dos, il porte, il court, il a de la patience. Ses enfants le voient s'entraîner et s'y mettent avec lui. Il ne vole rien à sa famille : il lui donne le meilleur de lui.",
      pas: ["Cale 3 créneaux de 40 minutes avec ta femme cette semaine, dans le planning familial.", "Prépare une séance de 20 minutes à la maison pour les nuits difficiles.", "Fais une activité physique avec tes enfants (marche, parc, jeu) et compte-la."],
      temple: "Des séances courtes et le Minimum utile (Entraînement), un sommeil protégé (Pause), ta famille embarquée (Esprit).",
      offre: "coaching"
    },
    dos: {
      nom: "L'Homme au dos", devient: "L'Homme solide", trait: "freiné par la douleur",
      traitPhrase: "Et une douleur te freine, ou te fait peur, dès que tu veux pousser.",
      toi: "Tu as mal. Le dos qui tire le matin, l'épaule qui craque au développé, le genou qui proteste dans les escaliers. Peut-être que tu t'es blessé un jour en soulevant quelque chose, et depuis, tu fais attention. Trop attention. Tu évites les mouvements qui te font peur, tu bouges moins, et paradoxalement, ça ne va pas mieux. Tu voudrais t'entraîner, mais tu as peur de te refaire mal.",
      vraiment: "Très souvent, la douleur commune vient d'un corps faible et raide, pas d'un corps abîmé. Le repos total entretient la faiblesse et la peur. Pour la majorité des maux de dos, le bon traitement, c'est le mouvement, progressif et bien choisi. Mais une douleur qui dure, qui descend dans la jambe ou qui réveille la nuit doit d'abord être vue par un médecin.",
      mensonge: "Mon corps est cassé, je dois le protéger en bougeant le moins possible.",
      verite: "4 Français sur 5 auront mal au dos un jour, et l'Assurance Maladie le dit : le bon traitement, c'est le mouvement. Un dos renforcé avec patience devient un dos qui protège.",
      verset: "« ma puissance s'accomplit dans la faiblesse » (2 Corinthiens 12:9).",
      cout: "La peur du mouvement réduit le mouvement, qui affaiblit le corps, qui augmente la douleur. Dans cinq ans, un homme qui se protège de tout et ne porte plus rien.",
      deviens: "Un homme solide. Son dos est blindé, ses articulations bougent dans toute leur amplitude, il sait réagir à une alerte sans paniquer. Il porte ses enfants, ses courses et ses barres sans peur.",
      pas: ["Si ta douleur dure depuis plus de 4 semaines, descend dans la jambe ou te réveille la nuit, prends rendez-vous avec ton médecin cette semaine.", "Sinon, marche 20 à 30 minutes par jour.", "Fais 10 minutes de mobilité douce chaque jour : dos rond et dos creux à quatre pattes, ponts fessiers, rotations."],
      temple: "Une reprise graduée et la charnière de hanche apprise léger (Entraînement), la mobilité dans chaque échauffement.",
      offre: "coaching"
    },
    ctr: {
      nom: "Le Contrôleur", devient: "L'Homme libre", trait: "sous pression",
      traitPhrase: "Et tu te mets beaucoup de pression : chaque écart te coûte plus qu'il ne devrait.",
      toi: "De l'extérieur, tu es l'exemple. Tu t'entraînes beaucoup, tu connais tes macros, tu pèses tes aliments, tu ne rates jamais. Mais à l'intérieur, c'est autre chose. Un repas au restaurant te stresse. Un jour sans séance te culpabilise. Tu te regardes dans le miroir plusieurs fois par jour et tu trouves toujours un défaut. Ton corps progresse, mais tu n'es jamais satisfait. Il est devenu ta valeur.",
      vraiment: "Ta discipline n'est plus nourrie par l'envie de construire, mais par la peur de perdre. Le contrôle te rassure, mais il t'isole et il t'épuise. Ton corps est devenu le seul endroit où tu te sens maître, et donc le seul endroit où tu te sens valoir quelque chose.",
      mensonge: "Si je lâche le contrôle, je perds tout.",
      verite: "La vraie force, c'est aussi savoir s'arrêter, manger avec ses amis et rester le même homme. Ton corps est un outil puissant. Ce n'est pas ta valeur.",
      verset: "« Ne savez-vous pas que votre corps est le temple du Saint-Esprit ? » (1 Corinthiens 6:19). Un temple s'entretient. On n'y adore pas les murs.",
      cout: "L'isolement, la fatigue, et parfois une relation abîmée avec la nourriture. Dans cinq ans, un corps impressionnant et une vie rétrécie.",
      deviens: "Un homme libre. Il s'entraîne fort, il mange bien, et il peut aussi manger une pizza avec ses amis sans y penser le lendemain. Il prend des jours de repos. Il est le même homme avec ou sans abdos.",
      pas: ["Cette semaine, accepte un repas avec des proches sans compenser le lendemain.", "Prends un vrai jour de repos et note ce que tu ressens.", "Écris 3 choses qui font ta valeur et qui n'ont rien à voir avec ton corps."],
      temple: "Le repos (Pause) et le sens (Esprit) passent avant le volume.",
      offre: "appel"
    },
    cmp: {
      nom: "Le Compensateur", devient: "L'Homme en paix", trait: "stressé",
      traitPhrase: "Et le stress joue un grand rôle : quand ta journée est lourde, ton corps en paie le prix.",
      toi: "Les journées sont lourdes. Le travail, les responsabilités, les soucis. Le soir, tu as besoin de souffler. Alors tu manges quelque chose de sucré, de gras, de réconfortant. Ou tu bois un verre, puis deux. Ou tu scrolles jusqu'à minuit. Sur le moment, ça fait du bien. Le lendemain, tu t'en veux. Et ton corps garde la trace de tout ce que ton âme encaisse.",
      vraiment: "La nourriture, l'alcool ou l'écran te servent de soupape. Tant que ton stress n'a pas d'autre sortie, la volonté ne suffira pas. Il faut d'abord une autre soupape (l'entraînement en est une excellente), du sommeil, et des soirées qui reposent vraiment.",
      mensonge: "J'ai bien mérité ça.",
      verite: "Tu mérites mieux que ce qui te soulage une heure et t'abîme une semaine. L'entraînement est une soupape qui ne laisse pas de regret, et la musculation fait partie des activités qui font le plus de bien au moral.",
      verset: "« Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos » (Matthieu 11:28).",
      cout: "Le ventre, le sommeil abîmé, la fatigue qui nourrit le stress, qui nourrit la compensation. La boucle se resserre.",
      deviens: "Un homme en paix. Il évacue sa journée à l'entraînement, il a une routine du soir, il dort. Il mange encore ce qu'il aime, mais il ne mange plus pour se consoler.",
      pas: ["Place une de tes séances en fin de journée, aux heures où tu compenses d'habitude.", "Ne garde plus ta « compensation » préférée à la maison cette semaine.", "Crée une routine du soir de 15 minutes : douche, lecture ou prière, téléphone hors de la chambre."],
      temple: "L'entraînement comme soupape (Entraînement), la routine du soir (Pause), ton pourquoi (Esprit).",
      offre: "coaching"
    }
  },

  saisons: {
    etudiant: { nom: "Étudiant", phrase: "Tu as un atout que les autres n'ont plus : du temps et de la récupération. Ce qui te manque, c'est un rythme." },
    actif: { nom: "Jeune actif", phrase: "Tes soirées et tes week-ends décident de ton corps plus que tes séances." },
    couple: { nom: "En couple", phrase: "Tu n'as pas à le faire seul : embarque celle qui partage ta vie." },
    papa: { nom: "Jeune papa", phrase: "Ta saison est exigeante. Ton plan ne va pas l'ignorer : il va s'y adapter." },
    pere: { nom: "Père de famille", phrase: "Tes enfants te regardent. Ils apprennent de ce que tu fais, pas de ce que tu dis." },
    decale: { nom: "Horaires décalés", phrase: "Ton travail use déjà ton corps. On ne va pas l'user plus : on va le renforcer." },
    voyage: { nom: "Grand voyageur", phrase: "Tes déplacements ne sont plus une excuse : ton plan voyage avec toi." },
    plus35: "Après 35 ans, ce n'est pas plus dur. C'est plus lent. Et la force devient ta meilleure assurance."
  },

  caps: {
    secher: { nom: "sec", phrase: "ton ventre fond, ta force reste", repere: "−4 à −8 cm de tour de taille, avec des charges maintenues ou en hausse." },
    construire: { nom: "bâti", phrase: "tes épaules remplissent tes t-shirts", repere: "+2 à +4 kg avec un tour de taille presque stable, et +20 % sur tes charges clés." },
    fort: { nom: "fort", phrase: "tes charges montent chaque mois", repere: "+10 à +15 % sur le total de tes 3 mouvements clés." },
    secmuscle: { nom: "sec et musclé", phrase: "moins de gras, plus de muscle", repere: "−3 à −5 cm de tour de taille, et des charges en hausse de 10 % ou plus." },
    forme: { nom: "en forme et sans douleur", phrase: "de l'énergie du matin au soir", repere: "36 séances tenues, 30 minutes d'effort continu, des douleurs en baisse." },
    hybride: { nom: "fort et endurant", phrase: "tu soulèves lourd et tu cours loin", repere: "Des charges en hausse et un 5 km plus rapide, sans blessure." },
    pdc: { nom: "maître de ton poids de corps", phrase: "tractions, dips et figures", repere: "+5 tractions strictes, ou une nouvelle figure." }
  },

  niveaux: {
    reprendre: { nom: "Reprendre", phrase: "On commence par remettre ton corps en mouvement, sans te blesser et sans te dégoûter. Les 6 premières semaines construisent l'habitude, la suite construit le corps." },
    fonder: { nom: "Fonder", phrase: "Fonder ne veut pas dire débutant. Ça veut dire que tes fondations ne sont pas encore à la hauteur de tes ambitions. On apprend les 6 mouvements de base, et tu progresses à presque chaque séance." },
    construire: { nom: "Construire", phrase: "Tu as passé l'étape où l'on progresse à chaque séance. Maintenant, il te faut un vrai plan : des blocs, des décharges, tes points faibles." },
    forger: { nom: "Forger", phrase: "Tu es dans la zone où chaque pourcentage se gagne. On travaille en cycles longs, avec un objectif de performance précis." }
  },

  /* 18 facettes : [dimension, nom, phrase si force, phrase si chantier, petit pas si c'est le plus gros chantier] */
  facettes: [
    ["corps", "Composition", "Ta base est bonne : on peut viser le détail.", "Ton corps cache encore ce que tu vaux : c'est le premier changement que tu verras.", "Mesure ton tour de taille ce matin : ce sera ton point de départ."],
    ["corps", "Force", "Tu as déjà de la force : on va la faire grandir avec méthode.", "Ta force est ta plus grande marge de progrès : elle monte vite au début.", "Fais 3 séries de pompes (inclinées si besoin) un jour sur deux, et note ton total."],
    ["corps", "Souffle", "Ton cœur suit : tu récupères vite entre les séries.", "Ton souffle te limite : 10 minutes par séance vont tout changer.", "Ajoute 10 minutes de marche rapide ou de vélo à la fin de chaque séance."],
    ["corps", "Mobilité et douleurs", "Ton corps bouge bien : on le garde comme ça.", "Ton corps est raide ou douloureux : on bâtit d'abord la base qui te protège.", "Fais 8 minutes de mobilité chaque matin : accroupi tenu, ponts fessiers, rotations d'épaules."],
    ["corps", "Récupération", "Tu dors bien : c'est un avantage énorme.", "Ton sommeil est ton premier frein : aucun programme ne compense des nuits trop courtes.", "Fixe une heure de coucher pour la semaine et pose ton téléphone hors de la chambre."],
    ["corps", "Carburant", "Ton assiette te soutient.", "Ton assiette te freine : on garde tes plats, on change les quantités et le rythme.", "Mets une paume de protéines dans chacun de tes repas cette semaine."],
    ["ame", "Constance", "Tu sais tenir : c'est la qualité la plus rare.", "Tu as du mal à tenir : on va construire un plan qui survit à ta vie.", "Choisis une séance de 25 minutes que tu feras même les jours sans."],
    ["ame", "Regard sur soi", "Tu te regardes avec justesse.", "Ton regard sur toi est dur : on va mesurer tes progrès pour te montrer la vérité.", "Prends une photo de départ, et ne la regarde plus avant 4 semaines."],
    ["ame", "Rapport à la nourriture", "Tu manges sans obsession.", "La nourriture te sert parfois à autre chose qu'à te nourrir : on s'en occupe en douceur.", "Mange assis, sans écran, au moins un repas par jour."],
    ["ame", "Stress et charge mentale", "Tu gardes la tête froide.", "Ton stress est haut : l'entraînement va devenir ta soupape.", "Marche 10 minutes sans téléphone après ta journée de travail."],
    ["ame", "Maîtrise des écrans et des plaisirs", "Tes soirées t'appartiennent.", "Tes soirées te volent ton sommeil : on reprend une heure par soir.", "Coupe les écrans 30 minutes avant de dormir, 5 soirs cette semaine."],
    ["ame", "Mental face à l'échec", "Tu rebondis vite.", "Un écart te fait tout lâcher : on va apprendre à repartir dès le lendemain.", "Écris ta règle : « Si je rate, je fais la séance de 25 minutes le lendemain. »"],
    ["esprit", "Le pourquoi", "Tu sais pourquoi tu le fais.", "Ta raison est fragile : on va trouver celle qui tient les jours sans envie.", "Écris tes 3 vraies raisons de changer, et garde-les dans ton téléphone."],
    ["esprit", "L'identité", "Ta valeur ne dépend pas de ton reflet.", "Ton physique pèse trop lourd sur ta valeur : on va remettre le corps à sa place.", "Écris 3 choses qui font ta valeur et qui n'ont rien à voir avec ton corps."],
    ["esprit", "Le corps confié", "Tu prends soin de ton corps avec respect.", "Ton corps est négligé ou trop surveillé : on va apprendre à en prendre soin.", "Choisis un geste de soin simple pour ton corps chaque jour : marcher, dormir, boire de l'eau."],
    ["esprit", "Les liens", "Tu es entouré.", "Tu avances seul : à partir d'aujourd'hui, quelqu'un te suit.", "Dis à une personne de confiance ce que tu commences, et ce qu'elle peut te demander chaque dimanche."],
    ["esprit", "Le repos", "Tu sais t'arrêter.", "Tu ne sais pas t'arrêter, ou tu t'arrêtes en lâchant tout : on va planifier le repos.", "Choisis ton jour de repos complet et écris-le dans ton agenda."],
    ["esprit", "L'exemple", "Tes proches voient un homme actif.", "Tes proches te voient fatigué : ils seront les premiers à voir le changement.", "Propose une marche ou un jeu actif à quelqu'un qui vit avec toi."]
  ],

  fin: {
    ouvert: "Pourquoi ma méthode s'appelle TEMPLE ? Parce que je crois que ton corps t'a été confié, et qu'il mérite qu'on en prenne soin, sans l'adorer. C'est tout. Le reste, c'est du travail, et je peux le faire avec toi.",
    curieux: "Un vieux texte dit : « l'exercice corporel est utile à peu de chose, tandis que la piété est utile à tout » (1 Timothée 4:8). Si un jour tu veux parler de ce qui compte plus que le corps, Ecclesia est là.",
    croyant: "Ton corps est le temple du Saint-Esprit (1 Corinthiens 6:19). Dans le coaching, si tu le souhaites, tu reçois chaque semaine une courte méditation, et on met ta foi dans tes objectifs."
  }
};

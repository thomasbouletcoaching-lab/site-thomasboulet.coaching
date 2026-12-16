/* ============================================================
   RÉGLAGES DU SITE : c'est le seul fichier à modifier
   pour changer un prix, un lien de paiement ou ouvrir une offre.
   statut : "ouvert" (achat possible) ou "bientot" (liste d'attente)
   ============================================================ */
window.TB = {
  supabaseUrl: "https://xtapitojdvicgcaygeqj.supabase.co",
  supabaseKey: "sb_publishable_c1EzH7XuWPwsCizxuFCUTg_G3Z82B_M", // clé publique, faite pour le navigateur
  calendly: "https://calendly.com/thomboulet/appel-decouverte-15-min",
  app: "https://thomasbouletcoaching-lab.github.io/tb-coaching-app/",
  instagram: {
    principal: "https://www.instagram.com/thomas_b.lt/",       // compte principal : tout (foi, Ecclesia, coaching, piano)
    muscu: "https://www.instagram.com/thomasboulet.coach/",  // compte coaching sportif
    piano: "https://www.instagram.com/thomaspianoaloreille/"   // compte piano
  },
  email: "thomasboulet.coaching@gmail.com",

  offres: {
    coaching: {
      nom: "Coaching 12 semaines · Méthode TEMPLE",
      statut: "ouvert",
      prix: 597,                        // 3 mois, soit 3 × 199 €
      prixFondateur: null,
      finFondateur: "",                 // pas de tarif fondateur
      versements: 3,
      // Liens de paiement Stripe (compte « Thomas Boulet Transformation », mode réel), envoyés après l'appel
      stripe1x: "https://buy.stripe.com/fZudR87jK4p016u81yeUU0E",       // 547 € en une fois
      stripe2x: "https://buy.stripe.com/6oU00idI87Bc3eC4PmeUU0F",       // 2 × 299 €
      stripe3x: "https://buy.stripe.com/3cI14m0Vm9Jk02qa9GeUU0G",       // 3 × 199 €
      stripe4x: "https://buy.stripe.com/14A4gyavW1cObL8dlSeUU0H",       // 150 € d'acompte puis 3 × 149 €
      stripe1xNormal: "https://buy.stripe.com/fZudR87jK4p016u81yeUU0E",
      stripe4xNormal: "https://buy.stripe.com/14A4gyavW1cObL8dlSeUU0H"
    },
    app: {
      nom: "App TB my Coach Premium",
      statut: "ouvert",
      prixMois: 19.99,
      essaiJours: 14
    },
    ecclesia: {
      nom: "Formation Ecclesia",
      statut: "bientot",
      prix: 790,
      prixLabel: "tarif fondateur",
      stripe: ""
    },
    defis: { nom: "Défis de 40 jours", statut: "bientot", prix: null, stripe: "" },
    jesus: { nom: "Rencontrer Jésus", statut: "bientot", prix: 0, lien: "" },
    mariage: { nom: "Préparer son mariage", statut: "bientot", prix: null, stripe: "" },
    couple: { nom: "Restaurer son mariage", statut: "bientot", prix: null, stripe: "" },
    piano: { nom: "Formation piano à l'oreille", statut: "bientot", prix: null, stripe: "" }
  },

  /* Boutique : ajoute un produit en copiant une ligne.
     statut "ouvert" + stripe = bouton « Acheter » ; statut "bientot" = liste d'attente.
     fichier = lien de téléchargement affiché sur la page de remerciement (/merci/?produit=id). */
  boutique: [
    { id: "coaching", univers: "coaching", type: "Accompagnement", titre: "Coaching 12 semaines", texte: "Le cycle complet avec moi : bilan, feuille de route, ajustement chaque semaine.", prix: "voir la page", page: "coaching/", statut: "ouvert" },
    { id: "app", univers: "coaching", type: "Application", titre: "App TB my Coach Premium", texte: "Ton programme, ton carnet et ton suivi. 14 jours offerts, puis 19,99 € par mois.", prix: "19,99 € / mois", lienExterne: "app", statut: "ouvert" },
    { id: "ecclesia", univers: "ecclesia", type: "Formation", titre: "Formation Ecclesia", texte: "Le parcours complet de l'homme de Dieu, en 77 leçons.", prix: "790 € (fondateur)", stripe: "", statut: "bientot", attente: "attente-ecclesia" },
    { id: "defis", univers: "ecclesia", type: "Défi", titre: "Défis de 40 jours", texte: "Un thème, 40 jours, une étape par jour.", prix: "", stripe: "", statut: "bientot", attente: "attente-defi" },
    { id: "mariage", univers: "ecclesia", type: "Formation", titre: "Préparer son mariage", texte: "Pour l'homme qui veut demander, ou qui est fiancé.", prix: "", stripe: "", statut: "bientot", attente: "attente-mariage" },
    { id: "couple", univers: "ecclesia", type: "Formation", titre: "Restaurer son mariage", texte: "À vivre à deux, pour les couples qui s'usent.", prix: "", stripe: "", statut: "bientot", attente: "attente-couple" },
    { id: "piano", univers: "piano", type: "Formation", titre: "Piano à l'oreille pour la louange", texte: "Du premier accord à l'accompagnement d'un chant en groupe.", prix: "", stripe: "", statut: "bientot", attente: "attente-piano" },
    { id: "ebooks", univers: "ecclesia", type: "E-books", titre: "E-books et guides à petit prix", texte: "Discipline, pureté, mariage, finances, entraînement : des guides courts et concrets.", prix: "dès quelques euros", stripe: "", statut: "bientot", attente: "attente-boutique" }
  ]
};

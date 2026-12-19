/* ============================================================
   RÉGLAGES DU SITE : c'est le seul fichier à modifier
   pour changer un prix, un identifiant produit ou un statut.

   statut d'un produit :
     "preparation" : en préparation, aucun paiement possible (CTA d'intérêt ou liste d'attente)
     "test"        : disponible en test, accès réservé, aucun paiement réel
     "vente"       : disponible à la vente (liens de paiement à ajouter ici, seulement quand
                     le produit est complet et les conditions de vente validées)

   prix : prix total en euros, null = « Tarif à confirmer », 0 = gratuit.
   Les anciens liens de paiement ne sont plus dans ce fichier (ils restent dans l'historique git).
   ============================================================ */
window.TB = {
  supabaseUrl: "https://xtapitojdvicgcaygeqj.supabase.co",
  supabaseKey: "sb_publishable_c1EzH7XuWPwsCizxuFCUTg_G3Z82B_M", // clé publique, faite pour le navigateur
  calendly: "https://calendly.com/thomboulet/appel-decouverte-15-min",
  app: "https://thomasbouletcoaching-lab.github.io/tb-coaching-app/",
  instagram: {
    principal: "https://www.instagram.com/thomas_b.lt/",
    muscu: "https://www.instagram.com/thomasboulet.coach/",
    piano: "https://www.instagram.com/thomaspianoaloreille/"
  },
  email: "thomasboulet.coaching@gmail.com",

  statuts: {
    preparation: "En préparation",
    test: "Disponible en test",
    vente: "Disponible à la vente"
  },

  /* Produits : un identifiant par formation indépendante.
     Les prix sont des tarifs de référence pour la préparation (à valider avant vente). */
  produits: {
    /* CORPS SOLIDE · coaching et musculation (formations indépendantes) */
    reprendre:  { nom: "Reprendre", univers: "coaching", prix: 79,   statut: "preparation", stripe: "" },
    fonder:     { nom: "Fonder · TEMPLE Autonomie", univers: "coaching", prix: 297, statut: "preparation", stripe: "" },
    construire: { nom: "Construire", univers: "coaching", prix: null, statut: "preparation", stripe: "" },
    forger:     { nom: "Forger", univers: "coaching", prix: null, statut: "preparation", stripe: "" },
    coaching:   { nom: "Coaching TEMPLE personnalisé · 12 semaines", univers: "coaching", prix: 1200, statut: "preparation", stripe: "", note: "accompagnement humain premium, sur candidature · tarif futur de 1 600 € non affiché" },

    /* JOUER LIBREMENT · piano et louange */
    piano1:     { nom: "Fondations", univers: "piano", prix: 79,   statut: "preparation", stripe: "" },
    piano2:     { nom: "Accompagnement", univers: "piano", prix: 297, statut: "preparation", stripe: "" },
    piano3:     { nom: "Oreille", univers: "piano", prix: null, statut: "preparation", stripe: "" },
    piano4:     { nom: "Enrichissement", univers: "piano", prix: null, statut: "preparation", stripe: "" },

    /* UNE FOI QUI SE VIT · formation chrétienne */
    jesus:      { nom: "Rencontrer Jésus", univers: "ecclesia", prix: 0, statut: "preparation", stripe: "", note: "gratuit, sans inscription commerciale obligatoire" },
    fondements: { nom: "Fondements", univers: "ecclesia", prix: 79,   statut: "preparation", stripe: "" },
    incarner:   { nom: "Incarner", univers: "ecclesia", prix: 297, statut: "preparation", stripe: "" },
    servir:     { nom: "Servir et transmettre", univers: "ecclesia", prix: null, statut: "preparation", stripe: "" },

    /* Hors parcours commercial principal (conservés dans le dépôt) */
    app:        { nom: "App TB my Coach Premium", univers: "coaching", prixMois: 19.99, essaiJours: 14, statut: "vente", stripe: "", note: "outil existant, hors parcours principal" }
  },

  /* Preuves clients (témoignages, photos, vidéos de clients) : masquées tant que l'autorisation écrite n'est pas confirmée. */
  preuves: { clients: false },

  /* Vidéos de présentation (VSL) : laisser vide tant que la vidéo n'existe pas. Un emplacement reste masqué sans lecteur vide. */
  vsl: { coaching: "", piano: "", ecclesia: "" },

  /* Boutique : ajoute un produit en copiant une ligne.
     statut "vente" + stripe = bouton « Acheter » ; autre statut = liste d'attente.
     fichier = lien de téléchargement affiché sur la page de remerciement (/merci/?produit=id). */
  boutique: [
    { id: "coaching", univers: "coaching", type: "Accompagnement", titre: "Coaching 12 semaines", texte: "Le cycle complet avec moi : bilan, feuille de route, ajustement chaque semaine.", page: "coaching/", produit: "coaching" },
    { id: "app", univers: "coaching", type: "Application", titre: "App TB my Coach Premium", texte: "Ton programme, ton carnet et ton suivi. 14 jours offerts, puis abonnement.", lienExterne: "app", produit: "app" },
    { id: "ecclesia", univers: "ecclesia", type: "Formation", titre: "Formation Ecclesia", texte: "Le parcours de l'homme de Dieu, en trois niveaux.", attente: "attente-ecclesia", produit: "ecclesia" },
    { id: "piano", univers: "piano", type: "Formation", titre: "Piano à l'oreille pour la louange", texte: "Du premier accord à l'accompagnement d'un chant en groupe.", attente: "attente-piano", produit: "piano" }
  ]
};

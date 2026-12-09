# Site central · Thomas Boulet

Site statique (HTML, CSS, JS) hébergé sur GitHub Pages.

## Modifier un prix, un lien, ouvrir une offre
Tout est dans **`assets/js/config.js`** : prix du coaching, date de fin du tarif fondateur,
liens de paiement Stripe, statut des offres (`"ouvert"` ou `"bientot"`), produits de la boutique.
Modifie ce fichier directement sur GitHub : le site se met à jour en une minute.

## Ajouter ou changer une ressource gratuite
1. `assets/data/ressources.json` (affichage sur le site)
2. table `site_catalogue` dans Supabase (ce que l'Edge Function envoie)
Le mot-clé (`slug`) doit être identique aux deux endroits.

## Ce qui tourne côté serveur (Supabase, projet « tb-coaching app »)
- table `site_leads` : les contacts (lecture réservée au compte coach)
- table `site_catalogue` : les ressources et listes d'attente
- Edge Function `site-lead` : enregistre le contact, l'ajoute dans Brevo, envoie l'e-mail
- Edge Function `stripe-echeances` : arrête automatiquement les paiements en 4 fois après la 4e mensualité

## Reconstruire les pages (facultatif)
Les pages sont générées par `build/*.py` (Python 3 + Pillow) :
`cd build && python3 pages.py && python3 prive.py && python3 autres.py`

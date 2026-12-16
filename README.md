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

## Modifier les textes et les photos (éditeur visuel)

Ouvre `/editeur/` sur le site, sur ordinateur. Choisis la page, clique sur un texte pour l'écrire, sur une photo pour la remplacer ou la recadrer, sur un lien pour changer son adresse, puis « Enregistrer ». Le site est à jour environ 1 minute après. Chaque enregistrement crée une version dans l'historique GitHub : on peut toujours revenir en arrière.

La première fois, l'éditeur demande une clé GitHub limitée à ce dépôt (Contents : Read and write). Elle reste dans le navigateur de l'ordinateur.

## Modifier le site à la main (depuis GitHub, même sur téléphone)
Les fichiers HTML sont maintenant la version de référence : tu peux les modifier directement.

- **Changer un mot** : ouvre la page (`index.html` pour l'accueil, `coaching/index.html`, `ecclesia/index.html`…),
  clique sur le crayon, cherche le texte, remplace-le, puis « Commit changes ».
- **Changer une photo** : dépose ta photo dans `assets/img` (Add file, Upload files), puis dans la page,
  remplace le nom de l'ancienne photo par le nouveau (les deux mentions, `-640` et `-1100`, ou une seule si tu n'en as qu'une taille).
- **Recadrer une photo** : dans la balise de l'image, ajoute ou modifie `style="object-position:50% 30%"`
  (premier chiffre : gauche-droite, second : haut-bas).
- **Prix, liens, offres ouvertes ou « Bientôt »** : `assets/js/config.js`.

## Boutique

Le catalogue est dans `outils/boutique_produits.py` (un bloc par produit : titre, prix, contenu, FAQ, action).
Pour mettre un produit en vente : remplace son `action` par `("lien", "https://buy.stripe.com/...")` et son `statut` par `"dispo"`.
Puis lance `python3 outils/boutique_build.py` : la boutique, les pages de vente et le plan du site sont régénérés.

### Stripe

Les liens de paiement (34 produits) sont dans `STRIPE`, dans `outils/boutique_produits.py`.
Pour ouvrir la vente d'un produit : ajoute son lien de téléchargement dans `FICHIERS` (`"plan-anti-rechute": "https://..."`), puis relance `python3 outils/boutique_build.py`.
Le bouton devient « Acheter maintenant », et la page /merci/ donne le fichier après le paiement.

## Diagnostics (quiz) et calculateur de 1RM

- Contenu des quiz : `outils/quiz_data.py` (questions, points par profil, plans d'action, recommandations `r:` ressource, `p:` produit, `u:` page).
- Générer les pages : `python3 outils/quiz_build.py` (crée `diagnostic/`, `calculateur-1rm/`, met à jour le sitemap et écrit `outils/quiz_catalogue.sql`).
- Capture des contacts : le formulaire du résultat envoie à la fonction `site-lead` avec la ressource `diag-<quiz>-<profil>` (lignes dans `site_catalogue`, à rejouer avec `quiz_catalogue.sql` si on ajoute un profil). Les réponses arrivent dans la colonne `notes` de `site_leads`, et le contact rejoint la liste Brevo de l'offre.
- Le lien reçu par e-mail ouvre le résultat débloqué : `diagnostic/<quiz>/?p=<profil>`.

## Histoire : pages Physique et Musique
`python3 outils/histoire_pages.py` régénère /mon-histoire/physique/ et /mon-histoire/musique/ à partir de l’histoire complète, et met à jour le défilement d’évolution et les onglets. À relancer après chaque modification de mon-histoire/index.html.

## Piano : test de positionnement
Page `/piano/test/`, moteur et questions dans `assets/js/test-piano.js` (parties A à D, calcul du niveau, priorités, exercices, offre conseillée).
Dans les connaissances (B), la bonne réponse est toujours écrite en premier : l'ordre est mélangé à l'affichage.
La partie oreille est jouée par le navigateur (piano synthétisé), sans fichier audio.
Le formulaire du résultat inscrit sur la liste d'attente `attente-piano` (source `test-piano`) ; le résultat arrive dans la colonne `notes` de `site_leads`.
L'ancien diagnostic `/diagnostic/piano/` redirige vers le test.

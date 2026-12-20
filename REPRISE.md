# Registre de reprise

Dernière mise à jour : 20 décembre 2026. Les lots 1 à 5 (refonte/lot1 à lot4-5) sont fusionnés dans main.
Le détail des gates de lancement (G01–G08) est dans Notion : « CORPS SOLIDE — Audit final et conditions de lancement BOUSSOLE ».

## État vérifié

| Élément | État | Preuve |
| --- | --- | --- |
| main | ca26196 (Studio, lien e-mail) | git |
| Coaching, bilan BOUSSOLE, appel | Publiés sans paiement | PR11 fusionnée (91ee345) |
| Accueil racine | Redirigeait vers /coaching/ → **remplacé par l’accueil trois portes** (branche claude/awesome-clarke-scltfc, non fusionné) | Chromium 375/390/430/768/1440 |
| PR9 Studio + paiement sandbox | Ouverte, 19 commits d’avance, 6 de retard | Ne pas fusionner en bloc |
| PR10 visuels et coût | Ouverte, touche coaching/index en commun avec main | Intégration sélective seulement |
| PR1, PR2 | Ouvertes, anciennes (offre fondateur, TEMPLE) | Obsolètes au regard du prix 1 200 € |
| Supabase « tb-coaching app » | site_leads, site_catalogue, site_brevo_lists | Connecteur |
| Supabase Academy | **Non accessible par le connecteur** | À vérifier depuis le Studio ou le tableau de bord |
| Paiement réel | Aucun | NO GO encaissement |

## Session du 20 décembre 2026 (branche claude/awesome-clarke-scltfc)

- Accueil : les sept affirmations à cocher avec orientation locale vers la bonne porte, calcul transparent du temps (années × 52), « Moi aussi, j’y étais », rôles d’aujourd’hui, preuves déclarées (dips +100 kg, tractions +60 kg, STAPS), trois portes avec premier pas gratuit, méthode en quatre étapes. Aucun envoi ni stockage. Fichiers : index.html, assets/css/accueil.css, assets/js/orientation.js.
- Ecclésia : photos de l’histoire qui débordaient à 390 px (largeur 660 px) contraintes.
- Boutique : erreur JavaScript (compteur absent) corrigée.
- Tests : aucun débordement à 375, 390, 430, 768, 1440 ; 15 liens internes de l’accueil en 200 ; ancres valides ; case cochable au clavier ; orientation et calcul testés. Pas de test sur iPhone physique.

## À valider par Thomas avant fusion

- Textes de l’accueil (premier jet dans sa voix) : formulation de l’histoire, notamment « Je mets ce combat en lumière devant un frère » et « Depuis, je marche libre ».
- Usage de la photo adolescent et des photos de performance sur l’accueil.

## Blocages connus (inchangés)

Adresse de domiciliation, médiateur, extension RC pro, éligibilité TVA, CGV et fractionnement, autorisation d’encaissement réel. Connexion administrateur Studio non vérifiée de bout en bout.

## Prochaine action exacte

1. Relecture de l’accueil par Thomas, puis PR vers main.
2. Recette visuelle du bilan BOUSSOLE et de son rapport final à 390 px.
3. Intégration sélective de PR9 (fonctions sandbox) après recette authentifiée.

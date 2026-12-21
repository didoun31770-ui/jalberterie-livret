# REGISTRE — FEUILLE DE ROUTE DU LIVRET DE LA JALBERTERIE

Dernière mise à jour : 21 décembre 2026.

## Objectif
Faire de la version V35.5 issue de l'archive de publication OVH le socle de référence, en séparant les ressources graphiques du code, puis déployer sur GitHub et Cloudflare Pages après vérifications, sans interrompre le site actuel.

| ID | Étape | Priorité | État | Condition de validation |
|---|---|---|---|---|
| LIV-R01 | Conserver l'archive OVH V35.5 d'origine | Haute | Réalisé | Archive source non modifiée |
| LIV-R02 | Externaliser les images de l'index | Haute | Réalisé, contrôle statique | Aucun `data:image/`, fichiers présents |
| LIV-R03 | Réintégrer manifest, icônes et adapter le service worker | Haute | Préparé, tests HTTPS à faire | PWA et mode hors connexion testés |
| LIV-R04 | Tester rendu, liens, navigation, installation et non-régression | Haute | À faire | Tests réussis et validation utilisateur |
| LIV-R05 | Créer le dépôt `didoun31770-ui/jalberterie-livret` | Haute | À faire | Dépôt accessible, registres et fichiers versionnés |
| LIV-R06 | Connecter Cloudflare Pages au dépôt GitHub | Haute | À faire | URL de préproduction opérationnelle |
| LIV-R07 | Valider le site publié sur ordinateur et téléphone | Haute | À faire | Validation utilisateur explicite |
| LIV-R08 | Préparer basculement du domaine depuis OVH, avec retour arrière | Haute | À décider après validation | Domaine et DNS confirmés avant changement |
| LIV-R09 | Étudier les idées d'amélioration | Basse | En attente | Sélection des idées par l'utilisateur |

## Règles de livraison
Ne pas confondre développement réalisé, test réussi et validation utilisateur. Ne pas modifier le DNS ni supprimer l'hébergement historique avant validation. Maintenir les ressources graphiques hors du HTML, référencées par chemins relatifs.

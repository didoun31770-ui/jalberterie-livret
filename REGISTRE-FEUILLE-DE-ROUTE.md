# REGISTRE — FEUILLE DE ROUTE DU LIVRET DE LA JALBERTERIE

Dernière mise à jour : 21 décembre 2026.

## Objectif
Faire de la version V35.5 issue de l'archive de publication OVH le socle de référence, en séparant les ressources graphiques du code, puis déployer sur GitHub et Cloudflare Pages après vérifications, sans interrompre le site actuel.

| ID | Étape | Priorité | État | Condition de validation |
|---|---|---|---|---|
| LIV-R01 | Conserver l'archive OVH V35.5 d'origine | Haute | Réalisé | Archive source non modifiée |
| LIV-R02 | Externaliser les images de l'index | Haute | Réalisé, contrôle statique | Aucun `data:image/`, fichiers présents |
| LIV-R03 | Réintégrer manifest, icônes et adapter le service worker | Haute | Validé utilisateur | PWA et mode hors connexion testés |
| LIV-R04 | Tester rendu, liens, navigation, installation et non-régression | Haute | Partiel : rendu, navigation, PWA validés ; liens externes à vérifier | Tests réussis et validation utilisateur |
| LIV-R05 | Créer le dépôt `didoun31770-ui/jalberterie-livret` | Haute | Réalisé | Dépôt accessible, registres et fichiers versionnés |
| LIV-R06 | Connecter Cloudflare Pages au dépôt GitHub | Haute | Réalisé | URL de préproduction opérationnelle |
| LIV-R07 | Valider le site publié sur ordinateur et téléphone | Haute | Validé utilisateur | Validation utilisateur explicite |
| LIV-R08 | Préparer basculement du domaine depuis OVH, avec retour arrière | Haute | Redirection 302 validée utilisateur ; nettoyage et décision 301 en attente | Domaine et DNS confirmés avant changement |
| LIV-R09 | Étudier les idées d'amélioration | Basse | En attente | Sélection des idées par l'utilisateur |

## Règles de livraison
Ne pas confondre développement réalisé, test réussi et validation utilisateur. Ne pas modifier le DNS ni supprimer l'hébergement historique avant validation. Maintenir les ressources graphiques hors du HTML, référencées par chemins relatifs.

## Jalon du 21 décembre 2026 — redirection
Adresse historique https://domainedelajalberterie.fr/livret/ redirigée vers https://jalberterie-livret.pages.dev/ par ajout ciblé d'un `.htaccess` HTTP 302. Test confirmé par Sylvain. Répertoire OVH `/home/domaifw/www.racine./livret` ; six fichiers historiques datés du 4 décembre, total 4 949 887 octets, index 4 852 635 octets ; version exacte inconnue. Aucun fichier historique supprimé selon la procédure suivie. DNS inchangés. Anciennes PWA et nettoyage à vérifier ; sauvegarde préalable obligatoire.


### 21 décembre 2026 — anciennes PWA
Sylvain confirme être le seul testeur des anciennes PWA OVH et les avoir désinstallées. Point anciennes PWA clôturé par suppression des installations, sans test de migration en place. Nettoyage OVH autorisé après sauvegarde locale des six fichiers historiques ; conserver impérativement le répertoire livret et son `.htaccess` 302. Suppression serveur et test après nettoyage non encore confirmés.


### Nettoyage OVH — 21 décembre 2026
Sylvain confirme la suppression des six fichiers historiques (4 949 887 octets). Conservation du répertoire et du .htaccess prescrite ; sauvegarde locale et test de redirection après suppression non explicitement confirmés. Maintien HTTP 302 recommandé. Ne pas modifier le DNS.

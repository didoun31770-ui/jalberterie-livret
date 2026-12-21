# REGISTRE — IDÉES POUR LE LIVRET DE LA JALBERTERIE

Dernière mise à jour : 21 décembre 2026.

## Fonctionnement
Chaque idée reçoit un identifiant, une date, une priorité indicative et un statut. Une idée n'est ni une décision ni une tâche engagée. Les idées retenues seront transférées dans la feuille de route et, si nécessaire, dans le registre des tâches.

| ID | Date | Idée | Intérêt | Priorité | Statut |
|---|---|---|---|---|---|
| LIV-I001 | 2026-12-21 | Prévoir une procédure de contrôle systématique des images, liens et fonctionnalités à chaque nouvelle version | Fiabilité des publications | Moyenne | À évaluer |

## À enrichir
Ajouter ici les idées émises dans les prochains fils, sans engager leur développement avant décision.

## Point du 21 décembre 2026
Publication et tests PWA validés par l'utilisateur. Aucune nouvelle idée arbitrée ; LIV-I001 reste à évaluer.

## Jalon du 21 décembre 2026 — redirection
Adresse historique https://domainedelajalberterie.fr/livret/ redirigée vers https://jalberterie-livret.pages.dev/ par ajout ciblé d'un `.htaccess` HTTP 302. Test confirmé par Sylvain. Répertoire OVH `/home/domaifw/www.racine./livret` ; six fichiers historiques datés du 4 décembre, total 4 949 887 octets, index 4 852 635 octets ; version exacte inconnue. Aucun fichier historique supprimé selon la procédure suivie. DNS inchangés. Anciennes PWA et nettoyage à vérifier ; sauvegarde préalable obligatoire.

Idée retenue LIV-I002 : Explorer les alentours (DATAtourisme), transférée vers JAL-LIV-013. Idée complémentaire LIV-I003 : harmoniser ultérieurement les favoris et le planning de séjour avec les découvertes touristiques, à arbitrer.


## 21 décembre 2026 — JAL-LIV-013 — Explorer les alentours (DATAtourisme)
Sylvain confirme le 21/12/2026 que la redirection fonctionne encore en navigation privée après suppression des six fichiers historiques OVH. Anciennes PWA désinstallées, navigation privée validée utilisateur, sauvegarde locale non explicitement confirmée. Maintien du 302 et DNS inchangés.
Décision utilisateur : conserver intégralement les recommandations éditoriales et ajouter une page d'exploration distincte inspirée de Papa/Ispagnac. Source mutualisée en lecture seule : https://didoun31770-ui.github.io/tourisme-mutualise/data/tourisme-index-60/jalberterie/manifest.json ; repli Ispagnac `data/tourisme-index-60/jalberterie/`. Test navigateur du manifeste : export du 21/12, 12 entrées à 5 km, 1 800 à 30 km avant filtres, 9 112 entrées jusqu'à 60 km (somme des bandes). Bande 5 km et fiche Les Jardins de Quercy contrôlées ; Papa en ligne sur territoire Jalberterie affiche 1 198 résultats à 30 km, carte/mosaïque et fiche avec galerie et crédit observées. Aucune clé API côté client, aucun changement de base.
Prototype indépendant, branche `test-datatourisme`, code a2489e0c41f5310dc6879c472a03949777715c8c, base stable 929fc1a1921b7dddeb1e0b989c26449f707db25c. Fichiers `livret/explorer/index.html`, `explorer.css`, `explorer.js`, `gallery.js` réutilisant la galerie Papa ; source, filtres, rayon de 5 à 60 km, carte Leaflet, liste/mosaïque, tri, favoris locaux isolés et fiches. Aucun code Firebase, aucune donnée familiale. Hébergements, services, autres décochés par défaut ; agenda filtre dates expirées. Français uniquement à ce stade. SW de la branche exclut explorer du cache de navigation pour ne pas écraser le livret hors connexion. Aucun changement de code sur main. Contrôles de syntaxe, manifeste, filtres, chemins de détail et absence Data URI graphiques réussis sur les quatre nouveaux fichiers. Test de prévisualisation Cloudflare à https://test-datatourisme.jalberterie-livret.pages.dev/explorer/ : sert encore l'ancien livret, déploiement de la branche non confirmé ; aucun résultat de recette du nouveau module en ligne (CORS, carte, photos, mobile, liens, PWA non vérifiés). Vérifier que les droits médias permettent la diffusion commerciale des photos, conserver crédits, ne pas republier les images sans validation ; prévoir langues, raccordement au menu et articulation avec les favoris existants après recette. Ne pas fusionner main avant validation utilisateur.


### 21 décembre 2026 — adaptation ergonomique Papa (JAL-LIV-015)
Sylvain confirme que la prévisualisation DATAtourisme fonctionne, mais juge son ergonomie insuffisante. Première adaptation CSS issue des règles mobile.css et v99.css de Papa, commit 8da38135ec59c8caa7b6d5f1048b343f04e9c767 sur test-datatourisme : écran utile maximal, commandes compactes, mosaïque 4:3, favoris superposés, fiche plein écran. Contrôle absence Data URI dans CSS réussi. Déploiement Cloudflare et tests visuels/fonctionnels non confirmés. Transplantation complète des pictogrammes, fenêtres et actions Papa encore à faire ; JAL-LIV-014 reste réservé aux droits médias, langues et non-régression. Main applicatif inchangé. Reprendre sur la branche de test, consulter les sources Papa version-b/explorer et les quatre registres avant modification.

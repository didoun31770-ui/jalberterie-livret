# REGISTRE DE REPRISE — Livret Jalberterie

## Référence vérifiée
Source de publication OVH : `Livret-Jalberterie-V35.5-Publication-OVH(3).zip`.
Contient `livret/index.html`, 3 icônes, `manifest.webmanifest`, `sw.js`.
**Attention :** l'index OVH pèse 9829342 octets, tandis que le fichier HTML V35.5 retrouvé
précédemment en bibliothèque pesait 23 628 118 octets. Ces deux sources ne sont pas identiques.
Pour cette livraison, seule l'archive de publication OVH a été utilisée.

## Modifications
Extraction de 67 références d'images, 61 fichiers distincts.
Chemins relatifs `images/`. Fichiers PWA originaux conservés, `sw.js` adapté pour
précharger les images lors de l'installation et préserver l'usage hors connexion.
Ancien index : 9829342 octets ; nouvel index : 1348124 octets.
Archive OVH initiale conservée intacte.

## Tests
Réussis : intégrité des images, absence de Data URI images, présence du manifest,
des icônes et du service worker, contrôle des références des images dans le cache.
Validation utilisateur du 21 décembre 2026 : affichage, photographies, menus, installation PWA et consultation en mode avion réussis. Vérification exhaustive des liens externes et tests indépendants restant à faire.

## Prochaine étape
Identifier l'adresse historique OVH et préparer une redirection réversible vers Cloudflare. Ne pas supprimer l'ancien hébergement avant vérification.

## Prompt de reprise
« Reprendre le livret Jalberterie V35.5 optimisé, publié sur https://jalberterie-livret.pages.dev/. Lire les quatre registres du dépôt didoun31770-ui/jalberterie-livret et vérifier son état. Tests PWA validés par l'utilisateur. Identifier l'URL historique OVH, préparer la redirection et le retour arrière, vérifier les liens externes et actualiser le second cerveau. »

## Organisation documentaire — décision du 21 décembre 2026
Quatre registres à maintenir à chaque étape : `REGISTRE-FEUILLE-DE-ROUTE.md` (jalons), `REGISTRE-REPRISE.md` (continuité et prompt), `REGISTRE-IDEES.md` (suggestions non validées), `REGISTRE-A-FAIRE.md` (tâches et anomalies). Les idées ne deviennent des tâches qu'après arbitrage. Projet de déploiement confirmé : GitHub puis Cloudflare Pages, **pas** de publication directe sur OVH. Cloudflare Pages déployé et validé par l'utilisateur le 21 décembre 2026. Branche main, répertoire de sortie livret, aucune commande de compilation. URL : https://jalberterie-livret.pages.dev/. Aucun changement DNS ou OVH effectué dans ce fil. Le Worker créé initialement a été supprimé avant création de Pages.

## Jalon du 21 décembre 2026 — redirection
Adresse historique https://domainedelajalberterie.fr/livret/ redirigée vers https://jalberterie-livret.pages.dev/ par ajout ciblé d'un `.htaccess` HTTP 302. Test confirmé par Sylvain. Répertoire OVH `/home/domaifw/www.racine./livret` ; six fichiers historiques datés du 4 décembre, total 4 949 887 octets, index 4 852 635 octets ; version exacte inconnue. Aucun fichier historique supprimé selon la procédure suivie. DNS inchangés. Anciennes PWA et nettoyage à vérifier ; sauvegarde préalable obligatoire.

### Reprise actualisée
Lire les quatre registres, vérifier le dépôt et la redirection 302 validée. Tester une ancienne PWA OVH, sauvegarder les fichiers historiques avant tout nettoyage, vérifier les liens externes et décider avec Sylvain du passage éventuel en 301. Ne pas toucher à la vitrine ni au DNS.


### 21 décembre 2026 — anciennes PWA
Sylvain confirme être le seul testeur des anciennes PWA OVH et les avoir désinstallées. Point anciennes PWA clôturé par suppression des installations, sans test de migration en place. Nettoyage OVH autorisé après sauvegarde locale des six fichiers historiques ; conserver impérativement le répertoire livret et son `.htaccess` 302. Suppression serveur et test après nettoyage non encore confirmés.


### Nettoyage OVH — 21 décembre 2026
Sylvain confirme la suppression des six fichiers historiques (4 949 887 octets). Conservation du répertoire et du .htaccess prescrite ; sauvegarde locale et test de redirection après suppression non explicitement confirmés. Maintien HTTP 302 recommandé. Ne pas modifier le DNS.

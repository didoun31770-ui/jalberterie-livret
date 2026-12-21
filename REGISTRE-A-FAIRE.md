# REGISTRE À FAIRE — Livret Jalberterie

| ID | Priorité | Statut | Tâche |
|---|---|---|---|
| JAL-LIV-001 | Haute | Réalisé, test statique réussi | Extraire les images de l'index OVH V35.5. |
| JAL-LIV-002 | Haute | Réalisé | Réintégrer manifest, icônes et service worker du ZIP OVH original. |
| JAL-LIV-003 | Haute | Validé utilisateur sur HTTPS | Mettre à jour le service worker pour mettre les images en cache hors connexion. |
| JAL-LIV-004 | Haute | Validé utilisateur | Tester visuellement sur navigateur, téléphone et mode hors connexion. |
| JAL-LIV-005 | Haute | À faire | Vérifier les liens externes et la non-régression interactive. |
| JAL-LIV-006 | Moyenne | À faire après validation | Préparer dépôt GitHub dédié et stratégie OVH. |
| JAL-LIV-007 | Haute | Réalisé et synchronisé GitHub | Créer les registres de feuille de route et d'idées et actualiser la reprise. |
| JAL-LIV-008 | Haute | Réalisé | Publier et maintenir les quatre registres dans le dépôt GitHub une fois créé. |
| JAL-LIV-009 | Haute | Réalisé, validé utilisateur | Déployer Cloudflare Pages depuis main, sortie livret. |
| JAL-LIV-010 | Haute | Réalisé, validé utilisateur | Identifier et vérifier URL historique OVH, préparer redirection et retour arrière. |
| JAL-LIV-011 | Haute | Partiel : wiki actualisé, commit stable à identifier | Actualiser le second cerveau et identifier le commit de référence stable. |
| JAL-LIV-012 | Haute | À faire | Anciennes PWA : clôturé par désinstallation confirmée. Sauvegarder les six fichiers OVH avant nettoyage, conserver .htaccess et tester la redirection après suppression ; maintien 302 recommandé. |

## Jalon du 21 décembre 2026 — redirection
Adresse historique https://domainedelajalberterie.fr/livret/ redirigée vers https://jalberterie-livret.pages.dev/ par ajout ciblé d'un `.htaccess` HTTP 302. Test confirmé par Sylvain. Répertoire OVH `/home/domaifw/www.racine./livret` ; six fichiers historiques datés du 4 décembre, total 4 949 887 octets, index 4 852 635 octets ; version exacte inconnue. Aucun fichier historique supprimé selon la procédure suivie. DNS inchangés. Anciennes PWA et nettoyage à vérifier ; sauvegarde préalable obligatoire.


### 21 décembre 2026 — anciennes PWA
Sylvain confirme être le seul testeur des anciennes PWA OVH et les avoir désinstallées. Point anciennes PWA clôturé par suppression des installations, sans test de migration en place. Nettoyage OVH autorisé après sauvegarde locale des six fichiers historiques ; conserver impérativement le répertoire livret et son `.htaccess` 302. Suppression serveur et test après nettoyage non encore confirmés.


### Nettoyage OVH — 21 décembre 2026
Sylvain confirme la suppression des six fichiers historiques (4 949 887 octets). Conservation du répertoire et du .htaccess prescrite ; sauvegarde locale et test de redirection après suppression non explicitement confirmés. Maintien HTTP 302 recommandé. Ne pas modifier le DNS.

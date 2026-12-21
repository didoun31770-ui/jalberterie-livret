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
Non réalisés : tests sur navigateur HTTPS, installation PWA, navigation, mode hors connexion,
validation utilisateur. Ne pas publier sans ces vérifications.

## Prochaine étape
Tester sur serveur HTTPS de préproduction, comparer avec OVH, vérifier les liens et
les interactions. Préserver la version actuelle et éviter toute modification DNS avant validation.

## Prompt de reprise
« Reprendre le livret d'accueil Jalberterie depuis le ZIP OVH V35.5 optimisé.
Lire REGISTRE-A-FAIRE.md et REGISTRE-REPRISE.md. Les images ont été externalisées
et le service worker adapté. Tester visuellement la PWA sur HTTPS, vérifier le mode
hors connexion et les fonctions existantes, puis préparer la migration GitHub/OVH
après validation. Ne pas utiliser le HTML distinct de 23,6 Mo comme source sans comparaison. »

## Organisation documentaire — décision du 21 décembre 2026
Quatre registres à maintenir à chaque étape : `REGISTRE-FEUILLE-DE-ROUTE.md` (jalons), `REGISTRE-REPRISE.md` (continuité et prompt), `REGISTRE-IDEES.md` (suggestions non validées), `REGISTRE-A-FAIRE.md` (tâches et anomalies). Les idées ne deviennent des tâches qu'après arbitrage. Projet de déploiement confirmé : GitHub puis Cloudflare Pages, **pas** de publication directe sur OVH. Aucun déploiement ni modification DNS effectué à ce stade.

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

### Prompt de reprise actualisé
« Reprendre le livret Jalberterie V35.5 stable, GitHub didoun31770-ui/jalberterie-livret, production https://jalberterie-livret.pages.dev/. Lire les quatre registres, vérifier main et branche test-datatourisme. Migration OVH et navigation privée validées, conserver 302. JAL-LIV-013 : source mutualisée et Papa vérifiés, prototype sur branche a2489e0c41f5310dc6879c472a03949777715c8c, vérifier déploiement Cloudflare et tester /explorer/ (CORS, carte, mosaïque, liste, photos et droits, filtres, favoris, retour, PWA). Maintenir recommandations, langues, données et code séparés, vérifier anti-Base64 et non-régression ; intégrer au menu seulement après accord Sylvain. »


## 21 décembre 2026 — JAL-LIV-013 — Explorer les alentours (DATAtourisme)
Sylvain confirme le 21/12/2026 que la redirection fonctionne encore en navigation privée après suppression des six fichiers historiques OVH. Anciennes PWA désinstallées, navigation privée validée utilisateur, sauvegarde locale non explicitement confirmée. Maintien du 302 et DNS inchangés.
Décision utilisateur : conserver intégralement les recommandations éditoriales et ajouter une page d'exploration distincte inspirée de Papa/Ispagnac. Source mutualisée en lecture seule : https://didoun31770-ui.github.io/tourisme-mutualise/data/tourisme-index-60/jalberterie/manifest.json ; repli Ispagnac `data/tourisme-index-60/jalberterie/`. Test navigateur du manifeste : export du 21/12, 12 entrées à 5 km, 1 800 à 30 km avant filtres, 9 112 entrées jusqu'à 60 km (somme des bandes). Bande 5 km et fiche Les Jardins de Quercy contrôlées ; Papa en ligne sur territoire Jalberterie affiche 1 198 résultats à 30 km, carte/mosaïque et fiche avec galerie et crédit observées. Aucune clé API côté client, aucun changement de base.
Prototype indépendant, branche `test-datatourisme`, code a2489e0c41f5310dc6879c472a03949777715c8c, base stable 929fc1a1921b7dddeb1e0b989c26449f707db25c. Fichiers `livret/explorer/index.html`, `explorer.css`, `explorer.js`, `gallery.js` réutilisant la galerie Papa ; source, filtres, rayon de 5 à 60 km, carte Leaflet, liste/mosaïque, tri, favoris locaux isolés et fiches. Aucun code Firebase, aucune donnée familiale. Hébergements, services, autres décochés par défaut ; agenda filtre dates expirées. Français uniquement à ce stade. SW de la branche exclut explorer du cache de navigation pour ne pas écraser le livret hors connexion. Aucun changement de code sur main. Contrôles de syntaxe, manifeste, filtres, chemins de détail et absence Data URI graphiques réussis sur les quatre nouveaux fichiers. Test de prévisualisation Cloudflare à https://test-datatourisme.jalberterie-livret.pages.dev/explorer/ : sert encore l'ancien livret, déploiement de la branche non confirmé ; aucun résultat de recette du nouveau module en ligne (CORS, carte, photos, mobile, liens, PWA non vérifiés). Vérifier que les droits médias permettent la diffusion commerciale des photos, conserver crédits, ne pas republier les images sans validation ; prévoir langues, raccordement au menu et articulation avec les favoris existants après recette. Ne pas fusionner main avant validation utilisateur.


### 21 décembre 2026 — adaptation ergonomique Papa (JAL-LIV-015)
Sylvain confirme que la prévisualisation DATAtourisme fonctionne, mais juge son ergonomie insuffisante. Première adaptation CSS issue des règles mobile.css et v99.css de Papa, commit 8da38135ec59c8caa7b6d5f1048b343f04e9c767 sur test-datatourisme : écran utile maximal, commandes compactes, mosaïque 4:3, favoris superposés, fiche plein écran. Contrôle absence Data URI dans CSS réussi. Déploiement Cloudflare et tests visuels/fonctionnels non confirmés. Transplantation complète des pictogrammes, fenêtres et actions Papa encore à faire ; JAL-LIV-014 reste réservé aux droits médias, langues et non-régression. Main applicatif inchangé. Reprendre sur la branche de test, consulter les sources Papa version-b/explorer et les quatre registres avant modification.


### JAL-LIV-016 — 21 décembre 2026
Capture Android utilisateur : mosaïque écrasée verticalement après JAL-LIV-015. Correctif CSS sur test-datatourisme, commit d289a7cbd5f6a4b87dbb1f3910eac263aea65ce9 : pistes de grille max-content, cartes non compressées, défilement interne. Contrôle anti-Data URI CSS réussi ; recette visuelle mosaïque et liste à refaire. Main applicatif inchangé.


### JAL-LIV-017 — 21 décembre 2026
Capture utilisateur : compteurs cartographiques superposés et points sans pictogrammes. Adaptation de drawMap Papa : projection en pixels, cellules 64 px, centre moyen, marqueurs ronds et pictogrammes Unicode provisoires. Commits 01abe0c755bb1a6316e131bfabeb9d42844cebe7 et 76349d709852d550a21a5edc5959c24069baa5c6 sur test-datatourisme. Anti-Data URI JS/CSS réussi ; recette navigateur et remplacement par SVG Papa à faire. Main applicatif inchangé.


### JAL-LIV-018 — 21 décembre 2026
Capture Android : regroupements rectangulaires sans compteurs après JAL-LIV-017. Hypothèse CSS ancien avec JS nouveau. Versionnement synchronisé explorer.css?v=18 et explorer.js?v=18 dans index.html, commit a6e2a069d9f1c79868241a65c6c30315f608f4af sur test-datatourisme. Recette en attente ; cause non confirmée. Main applicatif inchangé.


### JAL-LIV-019 — 21 décembre 2026
Bouton recentrage demandé par Sylvain. SVG Papa réutilisé dans assets/icons/recenter.svg, contrôle Leaflet en bas à droite, zoom 14 sur coordonnées de référence Papa [44.16,1.89] (précision exacte à confirmer). CSS et JS versionnés v19, commit final a2065d9977e908650af71469103611ac926561ef sur test-datatourisme. Anti-Data URI des fichiers modifiés réussi. Test navigateur et validation utilisateur à faire. Main applicatif inchangé.


### JAL-LIV-020 — 21 décembre 2026
Recentrage sur position actuelle demandé par Sylvain. Bouton GPS distinct, SVG externe, getCurrentPosition uniquement au clic, point bleu, zoom 14, erreurs permission/timeout traitées, aucun stockage des coordonnées par le module. Rayon du catalogue reste centré sur domaine. Version ressources v20, commit 338f4a19c9fb45f25ed6a94a4c8f7c0858073c6c sur test-datatourisme. Contrôle anti-Data URI JS/HTML réussi ; tests GPS autorisé/refusé et navigateur à faire. Main applicatif inchangé.


### JAL-LIV-021 — 21 décembre 2026
Décision Sylvain : exclure systématiquement les hébergements concurrents du livret. Catégorie supprimée du sélecteur, enregistrements portant le groupe hebergements exclus à l'ingestion et au filtrage, y compris multi-catégories, favoris et liens directs. Source mutualisée inchangée. Version v21, commit final edaf95089ec6a56bf5ab3d2e3d3fce56eb98cb9f sur test-datatourisme. Contrôles statiques anti-Data URI et présence filtre réussis ; recette navigateur et couverture taxonomique à vérifier. Main applicatif inchangé.


### JAL-LIV-022 — 21 décembre 2026
Prototype routier propre à Jalberterie, sans mutualisation (décision Sylvain). OSRM FOSSGIS routing.openstreetmap.de, calcul asynchrone à ouverture fiche, cache local 30 jours, timeout 8 s, distance et durée hors trafic, erreur non bloquante. Origine provisoire [44.16,1.89] explicitement signalée. Commit 3fced71b3645f78b9e2f79ed9b4512bab06f8ab8 branche test-datatourisme. Contrôle statique anti-Data URI JS réussi ; vérifier coordonnées exactes, conditions d'utilisation du service public, CORS, réponse réelle, cache, non-régression avant production. Aucun changement applicatif main ni autres portails.


### JAL-LIV-023 — 21 décembre 2026
Coordonnées publiques du Domaine de la Jalberterie confirmées par Sylvain depuis Google Maps : latitude 44.137673, longitude 1.897659. Source https://maps.app.goo.gl/ENpcTXMn9P2gnnkf8?g_st=ac. Remplacement de l'origine approximative dans explorer.js pour carte, recentrage et routage ; clé de cache inclut origine. Commit 02dc43a888a7d755e5653825b156261529bf6aee branche test-datatourisme, v23. Anti-Data URI réussi. Distances à vol d'oiseau du catalogue mutualisé non recalculées : origine source à vérifier. Recette navigateur et routage réel à faire. Main applicatif inchangé.


### JAL-LIV-024 — 21 décembre 2026
Recalcul local Haversine depuis GPS confirmé, distances directes arrondies à 0,01 km, filtrage/tri sur nouvelle distance. Chargement d'une marge de bandes jusqu'à rayon+10 km plafonné à 60 km ; couverture limite 60 km non garantie si origine source différente. Source mutualisée inchangée. Commit 1b47601e9036bd7f8931a12c8fac0806aecf8633 branche test-datatourisme v24. Contrôle statique anti-Data URI réussi ; accès HTTP direct indisponible dans environnement, origine manifeste et service routier non vérifiés. Recette réelle et impact chargement à vérifier. Main applicatif inchangé.


### Stabilisation V24 — 21 décembre 2026
Sylvain confirme rayon maximal 60 km, défaut 30 km, aucun export 80/100 km. Contrôles statiques du code branche test-datatourisme : origine GPS, plafond, exclusion hébergements, deux recentrages, appel routier, version JS et absence Data URI graphique JS/HTML conformes. Recette réelle navigateur, GPS, routage, cache, PWA et conditions fournisseur encore à valider. Pas de fusion main.


### JAL-LIV-025 — 21 décembre 2026
Cadrage automatique Leaflet fitBounds à l'ouverture et après changement de rayon, enveloppe du cercle autour du domaine et des résultats filtrés, marge 24 px, zoom max 15. Si vue liste/mosaïque, cadrage différé au retour carte. GPS personnel reste recentrage indépendant, ne change pas origine catalogue. Zoom manuel conservé. Commit 5b8db5b13c91cc5e8f48c051ea4836fb5ade178c branche test-datatourisme. Contrôle statique anti-Data URI effectué ; recette navigateur et déploiement effectif à vérifier. Main applicatif inchangé.


### JAL-LIV-026 — Correctif V25
Retour utilisateur : carte réactive mais repères absents. Cause probable identifiée : L.circle non monté, getBounds dépend de la projection carte ; exception capturée comme erreur catalogue et effacement résultats. Remplacement par L.latLng(origin).toBounds(diamètre), isolation exception cadrage dans load. Syntaxe JS et anti-Data URI vérifiés. Commit 328017fe56c7a4dd415ff358e34e97e4bd2a46c2 sur test-datatourisme. Validation utilisateur et navigateur en attente, main inchangé.


### JAL-LIV-027 — Animation du cadrage
Remplacement fitBounds instantané par flyToBounds durée 0,85 s, respect prefers-reduced-motion, arrêt animation précédente. Origine et rayon inchangés. Syntaxe JS et anti-Data URI vérifiés. Commit f9de496be03b0c2bd373aee1c97cf6045f88d167 branche test-datatourisme. Fluidité et repères à valider sur téléphone, déploiement effectif non vérifié. Main inchangé.


### JAL-LIV-028 — Fiches Portail Papa
Reprise des SVG navigation/location/phone/globe/share depuis version-b/explorer du portail Papa, barre compacte, cœur rouge, typographie et encadré routier adaptés palette Jalberterie. Capture utilisateur confirme affichage estimation routière 13,5 km / 24 min. Syntaxe JS et absence Data URI dans JS/SVG contrôlées. Commit c295c49edbaa1e4760333785032df05bd18e265f branche test-datatourisme. Rendu mobile, actions et galerie à valider ; pas de fusion main. Les périodes et tarifs du modèle Papa ne sont pas encore transposés.


### JAL-LIV-029 — Correctif affichage fiches
Capture V28 : pictogrammes surdimensionnés, anciennes règles CSS apparentes. Cause cache/désynchronisation suspectée non confirmée. Dimensions de secours 36 px et disposition compacte appliquées aux éléments JS ; versions CSS/JS 29. Syntaxe JS et anti-Data URI contrôlées. Commit 72cf47e4d13f53b7d1ab35b78509bd968e5cd6a1 branche test-datatourisme. Recette mobile en attente, main inchangé.


### JAL-LIV-030 — Audit exhaustivité DATAtourisme (priorité haute, à faire)
Utilisateur signale restaurants proches et images manquants. Vérification des scripts ispagnac-demo/tools/datatourisme_collect_radius.py et datatourisme_index_extended.py : origine Jalberterie encore 44.16,1.89, différente du GPS confirmé 44.137673,1.897659 (~2,6 km). Audit Savignac DT-PHOTO-001 réutilisable. Comparer export actif, collecte API candidate 60 km centre exact, UUID, catégories, filtres livret, médias bruts/normalisés et disponibilité échantillon. Ne pas modifier autres territoires, ne pas promouvoir ni télécharger massivement avant bilan. Aucune nouvelle collecte exécutée à ce stade.


### 21/12/2026 — Réorientation audit qualité DATAtourisme
Sylvain privilégie un audit transversal de la source mutualisée plutôt qu'une campagne isolée Jalberterie. Priorité haute : auditer collecte API/pagination, centres GPS, classification restaurants, médias bruts et normalisés, intégrité SQLite/exports, actualisation et pertes. Réutiliser audits existants. JAL-LIV-030 devient dépendance de cet audit central ; vérifier ensuite filtres locaux. Lecture seule initiale, préserver générations actives et autres applications, aucune promotion avant validation et non-régression. Aucun audit exhaustif exécuté ni collecte lancée à ce jalon.


### 21/12/2026 — Validation utilisateur des trois centres et audit central
Sylvain confirme après comparaison cartographique avec les adresses physiques : Jalberterie 44.137673,1.897659 ; Savignac 43.488830,1.008750 ; Ispagnac 44.371538,3.534206. Rayon 60 km inchangé. Ancien centre Jalberterie 44.16,1.89 rejeté. Décision : corriger collecte et indexation centrales, y compris workflow quotidien épinglé ; auditer exhaustivité API/exports des trois territoires, puis campagne de recherche des références photos et contrôle de disponibilité/crédits. Préserver actif, staging et comparaison avant promotion. Validation géographique utilisateur acquise ; audit, correction technique et campagne non encore exécutés.


### JAL-LIV-030 — correction centrale publiée le 21/12/2026
Source mutualisée corrigée pour les trois territoires et active (40a590fba2c8fa33664aff7705529f54b85686fe9ba8474716b35eb1d00d757e). Jalberterie 8816 fiches, 69 ajouts, 365 retraits tous hors rayon ; 6334 avec références médias, 2482 sans. Contrôle public 50840696705 réussi, backup snapshot précédent maintenu. V29 test-datatourisme utilise déjà le centre exact et l'URL mutualisée ; fallback historique non corrigé. Main applicatif inchangé. [Bilan complet](https://github.com/didoun31770-ui/tourisme-mutualise/blob/main/audits/2026-12-21-bilan.md) ; photo DT-PHOTO-002 en cours, archive centrale durable, 14 liens candidats (8 fiches), non publiés. Reprise : vérifier les deux registres et tests navigateur V29 avec données corrigées, filtrage, fallback local, cache et affichage, poursuivre campagne photo centrale sans répéter la collecte ni publier sans recette.

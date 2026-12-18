# GFKnow

Site web d'un univers fictif : une encyclopédie en ligne (entreprises, personnalités, actualités) et un forum, RubyChop, avec un jeu d'enquête. Certains articles du forum sont cachés et ne s'affichent que si on tape le bon mot-clé dans la recherche.

> Projet personnel en cours, commencé en 2025. Tous les personnages, entreprises et événements sont inventés.

## Ce que fait le site

- **Encyclopédie** : plus de 30 pages reliées entre elles (entreprises, personnalités, publicités fictives), avec une chronologie qui court jusqu'en 2045.
- **Forum RubyChop** : articles publics, et articles cachés qui se débloquent avec des mots-clés (accents et majuscules ignorés).
- **Jeu d'enquête** : le visiteur reconstitue l'histoire en suivant les liens et les indices.
- **Recherche dans l'encyclopédie** : `recherche.html` cherche dans toutes les pages GFKnow (hors forum) et liste toutes les pages de A à Z. Son index, `js/index_recherche.js`, est généré par un outil à relancer après chaque modification de page.
- **Thème sombre** et polices intégrées.

## Technos

- HTML, CSS, JavaScript (sans framework)
- Articles publics du forum : `articles.js`.
- Articles cachés et page NorWédi : chiffrés (AES-GCM, clé dérivée du mot-clé par PBKDF2) dans `articles_caches.js` et `norwedi.html`, déchiffrés dans le navigateur par `js/coffre.js` seulement quand on tape le bon mot-clé. Leurs sources en clair ne sont pas dans ce dépôt : elles sont chiffrées avec un petit outil (page HTML ou script Node.js).

## Voir le site

Ouvrir `index.html` dans un navigateur, ou la version en ligne : *lien GitHub Pages à ajouter*.

## Comment je l'ai construit

J'ai imaginé l'univers, les personnages, l'intrigue et le système d'indices. Le code a été écrit avec l'aide d'outils d'IA générative, que j'ai pilotés : structure du site, rédaction des demandes, vérification et corrections.

## Prochaines étapes

- [ ] Ajouter des captures d'écran
- [ ] Nouvelles pages et nouveaux indices

---
Gabriel Frouard – étudiant en BUT Informatique, IUT de La Rochelle

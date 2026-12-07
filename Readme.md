# Projet Solo : frontend + backend

Initialisation d'un projet avec un frontend et un backend

# Initialisation du projet:

1. Création du dossier avec les dossiers "frontend" et "backend".
2. Frontend : projet Vite initialisé dans "frontend/"
3. Backend : template de repo cloné dans "backend/"
4. Installation des modules nécessaires avec npm install et vérification de si tout se lance bien dans les 2 fichiers

# Technologies utilisées :

- Vite, React, TypeScript, Github

# Problèmes :

J'ai eu des soucis avec l'installation (je veux dire les npm i sur les différents fichiers) sur le terminal mais j'ai pu régler ça en me remettant dans le bon fichier.

# Inititulé de mon projet :

Je pense faire un projet d'affichage de cartes de personnages de Fire Emblem avec leurs statistiques appelées grâce à une API, en cliquant sur un bouton, on peut classer
les personnages selon leur arme (épée, lance, magie, arc, etc) puis ensuite cliquer sur la carte du personnage qui nous intéresse pour qu'il s'affiche, et on peut observer ses
différentes statistiques (Force, Vitesse, Défense, Résistance, Charme, également leur classe, etc)

(J'aimerais aussi, si j'ai le temps mettre en place un système pour classer les personnages du meilleur au pire selon leurs statistiques totales)

Auteur : Théo Sabban

/////////////////////////////////////////////////////////////////////

# Après les 2 semaines :

# Le projet terminé :

Site de cartes de personnages de Fire Emblem: Three Houses, avec leurs statistiques appelées grâce à une API (frontend + backend + base de données).

# Les pages du site :

1. "HomePage.tsx" : la page d'accueil, avec la liste des personnages sous forme de cartes cliquables, une barre de recherche par nom, des checkbox pour filtrer par arme (Hache, Magie, Lance, Arc, Épée) et pour classer par statistiques (avec une flèche pour inverser l'ordre), et un lien "Créer un personnage".
2. "CharacterPage.tsx" : la page d'un personnage, avec son image, son arme et ses statistiques (Force, Magie, Vitesse, Défense, Résistance, Charme), un bouton "X" pour le supprimer (avec confirmation) et un lien "Modifier".
3. "CreateCharacterPage.tsx" : un formulaire pour ajouter un personnage dans la base de données.
4. "EditCharacterPage.tsx" : le même formulaire, déjà rempli avec les informations du personnage, pour le modifier.

# Les composants :

1. "Header.tsx" : Header classique avec le titre cliquable (retour à l'accueil)
2. "Footer.tsx" : Le footer, présent sur toutes les pages.
3. "CharacterThumb.tsx" : la carte d'un personnage (image + nom) utilisée sur la homepage.

# Le backend :

Routes de l'API sur "/characters" : GET (liste), GET "/:id" (un personnage), POST (création), PUT "/:id" (modification), DELETE "/:id" (suppression).
Les requêtes SQL sont faites de sorte à éviter les injections SQL.

# Le CSS :

1. Un fichier CSS par page et par composant ("HomePage.css", "CharacterPage.css", "CreateCharacterPage.css", "EditCharacterPage.css", "Header.css", "Footer.css", "CharacterThumb.css"), et "index.css" pour le style commun (comme les couleurs de la charte graphique).
2. Charte graphique avec des variables CSS : rouge (#ff0000), bleu (#0000ff), gris (#b0b0c0), blanc (#f5f5f7) et noir (#121212).
3. Police Montserrat (Google Fonts) pour le texte, et Georgia pour le titre du header et du footer.
4. Mises en page avec flexbox (même si display block est aussi pas mal utilisé en vérité pour certaines petites choses), et toutes les unités en rem.
5. Responsive : un media query pour la version mobile

# Technologies utilisées (version finale) :

- Vite, React, TypeScript
- react-router, react-toastify
- CSS
- Express, PostgreSQL
- Github

# Difficultés rencontrées :

-Le début, je n'arrivais pas à avancer sur le projet avec les lives qui nous donnaient de plus en plus de choses à réaliser que je n'avais pas prévu, mais au final j'ai réussi à avoir
un résultat assez satisfaisant malgré tout sur ce que j'ai fait.

-J'ai eu pas mal de bugs avec les npm run dev en local (notamment du CSS qui ne se mettait pas à jour à moins que je le relance, ça m'a fait perdre pas mal de temps vu
que je ne m'en suis rendu compte qu'après avoir essayé plein de choses pour le corriger.).

-Refaire des choses seuls qu'on avait fait à plusieurs pendant le projet (notamment le filtre, j'ai un peu galéré pour le refaire et l'adapter pour le solorush).

-La barre de recherche (Mais au final ce n'était pas si compliqué).

-L'utilisation de SQLElectron et de Bruno, plutôt compliqué à comprendre au début mais ça s'est amélioré avec de la pratique.

-Devoir adapter le contenu des lives à mon propre projet (vu que je fais plein de statistiques, j'ai plus de contenu à adapter)

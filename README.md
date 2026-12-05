# FloraDesk – Gestion d'inventaire d'une pépinière

## Présentation du projet

**FloraDesk** est une application web développée en Vanilla JavaScript permettant de digitaliser la gestion de l'inventaire d'une pépinière spécialisée dans les plantes ornementales, aromatiques et fruitières.

L'application permet de gérer les stocks, suivre les indicateurs clés, consulter les conditions météorologiques et retrouver facilement les plantes grâce à un système de recherche, de filtrage et de tri.

## Objectifs

- Digitaliser la gestion quotidienne de l'inventaire.
- Faciliter le suivi des quantités et des prix.
- Détecter rapidement les stocks critiques.
- Consulter la météo selon la ville sélectionnée.
- Améliorer la recherche et l'organisation des plantes.

## Fonctionnalités principales

### Tableau de bord
- Nombre total de références.
- Quantité globale des plantes en stock.
- Valeur financière totale de l'inventaire.
- Calcul dynamique des indicateurs avec `reduce()` et `filter()`.

### Widget météo
- Recherche ou sélection d'une ville.
- Récupération des données météorologiques via l'API Open-Meteo.
- Affichage de la température, de la vitesse du vent et des précipitations.
- Conseils d'entretien selon les conditions climatiques.
- Gestion des états de chargement et des erreurs.

### Gestion de l'inventaire (CRUD)
- Chargement initial des plantes depuis un fichier JSON.
- Ajout de nouvelles plantes.
- Modification des informations d'une plante.
- Suppression avec confirmation.
- Validation des formulaires avec Regex.
- Badge **Stock critique** lorsque la quantité est inférieure ou égale à 5.

### Recherche, filtrage et tri
- Recherche par nom commun ou scientifique.
- Filtrage par catégorie.
- Tri par nom (A-Z / Z-A).
- Tri par prix (croissant / décroissant).
- Tri par quantité en stock.
- Gestion des états vides (Empty States).

### Persistance des données
- Sauvegarde de l'inventaire avec LocalStorage.
- Conservation des modifications après rechargement.
- Sauvegarde de la dernière ville météo sélectionnée.

## Technologies utilisées

- **HTML5** : structure sémantique.
- **Tailwind CSS** : mise en forme et responsive design.
- **JavaScript (ES6+)** : logique et manipulation du DOM.
- **Fetch API** : récupération des données.
- **Open-Meteo API** : données météorologiques.
- **JSON** : stockage initial des plantes.
- **LocalStorage** : persistance des données.
- **Git & GitHub** : versionnement et collaboration.

## Structure du projet

```text
FloraDesk/
│
├── index.html
├── plants.json
│
├── css/
│   └── input.css
│
├── js/
│   ├── main.js
│   ├── store.js
│   ├── render.js
│   ├── validation.js
│   ├── weather.js
│   └── kpi.js
│
├── images/
│
└── README.md
```

## Scaptures d'écran

### Desctop
![Desctop](./images/eranDesktop.png)

### Mobile
![Mobile](./images/eranmobile.png)

### Tablette
![Tablette](./images/ecrantablette.png)

## Installation et lancement

1. Cloner le dépôt :

```bash
git clone URL_DU_REPOSITORY
```

2. Accéder au dossier :

```bash
cd FloraDesk
```

3. Ouvrir le projet avec Visual Studio Code.

4. Lancer `index.html` avec l'extension **Live Server** pour permettre le chargement du fichier JSON local.

## API utilisée

**Open-Meteo**

API publique et gratuite permettant de récupérer les informations météorologiques sans clé API.

- Géolocalisation des villes : https://geocoding-api.open-meteo.com/
- Prévisions météorologiques : https://api.open-meteo.com/

## Responsive Design

L'interface est conçue pour s'adapter à différents formats d'écran :

- Desktop
- Tablette
- Mobile
---

*FloraDesk – Simplifier la gestion de votre pépinière *

# 🌱 FloraDesk

Une petite application web pour gérer une pépinière : stock, catégories, et météo locale avec un conseil d'entretien.

Projet réalisé dans le cadre de mon projet de fin de formation.

## Captures d'écran

### Desktop
<img src="./screenshots/desktop.png" alt="Vue Desktop">

### Mobile (375px)
<img src="./screenshots/mobile.png" alt="Vue mobile" width="300">

## Fonctionnalités

**Inventaire**
- Ajouter, modifier et supprimer des plantes (CRUD)
- Données sauvegardées dans le LocalStorage, rien n'est perdu au rechargement
- Pagination, 6 plantes par page
- Recherche dynamique par nom
- Filtre par catégorie
- Tri selon plusieurs critères
- Mini tableau de bord avec les chiffres du stock et un badge « Stock critique »
- Validation du formulaire avec un message d'erreur sous chaque champ
- Fenêtre de confirmation avant la suppression

**Météo**
- Saisie d'une ville marocaine (des suggestions apparaissent pendant la frappe)
- Affichage de la température, du vent et de la pluie
- Conseil agricole selon la météo (pluie, chaleur, froid ou conditions idéales)
- Loader pendant le chargement et message clair en cas d'erreur

## Technologies utilisées

- HTML5 (sémantique)
- Tailwind CSS + DaisyUI
- JavaScript (Vanilla, modules ES)
- Axios (CDN) pour l'API météo
- SweetAlert2 (CDN) pour les popups et les notifications
- [API Open-Meteo](https://open-meteo.com/) pour la météo (gratuite, sans clé API)

## Lancer le projet

Les modules ES ne fonctionnent pas en double-cliquant sur `index.html`, il faut donc un serveur local.

1. Cloner le projet
   ```bash
   git clone [lien-de-depot]
   cd [dossier-du-projet]
   ```
2. Ouvrir le dossier dans VS Code et lancer **Live Server** sur `index.html`

## Structure du projet

```
data/
├── plants.json              plantes de départ
└── moroccan_cities.js       villes avec latitude/longitude

js/
├── app.js                   point d'entrée : événements et démarrage
├── core/
│   ├── api.js               chargement des plantes (fetch) et de la météo (Axios)
│   └── state.js             données partagées et chiffres du tableau de bord
├── shared/
│   └── alerts.js            notifications et confirmation de suppression
├── inventory/
│   ├── logic/               crud.js, filters.js, sort.js
│   ├── form/                modal.js, validators.js
│   └── list/                ui.js, dashboard.js, pageState.js
└── weather/
    ├── weather.js           trouver la ville, appeler l'API, afficher le résultat
    ├── weatherUI.js         affichage chargement / erreur / succès
    └── weatherTips.js       règles des conseils agricoles
```

## Comment fonctionne la météo

1. L'utilisateur saisit une ville et valide.
2. `load_weather` cherche la ville dans `moroccan_cities.js` pour obtenir ses coordonnées.
3. `api.js` demande à Open-Meteo la météo actuelle et la probabilité de pluie du jour.
4. `display_weather` écrit le résultat dans la page.
5. `get_farming_tip` choisit un seul conseil. L'ordre compte : pluie, puis chaleur (>30°C), puis froid (<10°C), sinon conditions idéales.

Les seuils sont de simples repères pratiques, pas de la science agronomique.

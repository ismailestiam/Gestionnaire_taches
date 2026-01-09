# Gestionnaire de tâches - Vue.js 3

Application de gestion de tâches développée avec Vue.js 3 selon les spécifications du TP.

## Installation

```bash
npm install
```

## Développement

```bash
npm run serve
```

L'application sera accessible sur `http://localhost:8080`

## Build pour production

```bash
npm run build
```

## Linting

```bash
npm run lint
```

## Structure du projet

```
gestionnaire-taches/
├── public/                 # Fichiers statiques
│   ├── index.html
│   └── manifest.json      # Manifest PWA
├── src/
│   ├── components/        # Composants Vue
│   │   └── TaskForm.vue  # Formulaire de création de tâches
│   ├── services/          # Services
│   │   └── taskService.js # Service de gestion des tâches avec localStorage
│   ├── views/             # Vues (pages)
│   │   ├── Accueil.vue   # Page d'accueil
│   │   ├── Tasks.vue     # Page de liste des tâches
│   │   └── About.vue     # Page À propos
│   ├── router/            # Configuration du routeur
│   │   └── index.js
│   ├── App.vue           # Composant racine
│   └── main.js           # Point d'entrée de l'application
└── package.json
```

## Fonctionnalités

- ✅ Création de tâches avec titre, description et type (court/moyen/long terme)
- ✅ Affichage de toutes les tâches
- ✅ Filtrage par type (boutons radio)
- ✅ Recherche par texte (filtre par mot-clé)
- ✅ Suppression de tâches
- ✅ Persistance dans localStorage
- ✅ Validation du formulaire (computed property)
- ✅ Utilisation du lifecycle hook onMounted
- ✅ Utilisation de watchers
- ✅ Conversion des temporalités de Kebab Case vers texte lisible

## Technologies utilisées

- Vue.js 3
- Vue Router 4
- Babel
- ESLint / Prettier
- PWA (Progressive Web App)

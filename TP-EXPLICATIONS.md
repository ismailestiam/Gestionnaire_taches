# TP Vue.js 3 - Gestionnaire de tâches - Explications détaillées

Ce document contient toutes les explications concernant l'implémentation du TP Vue.js 3.

## Étape 1 : Création de l'application Vue CLI

**Commande exécutée :**
```bash
npx -p @vue/cli vue create gestionnaire-taches
```

**Réponses aux questions :**
- Vue 3.x sélectionné
- Babel installé
- ESLint / Prettier sélectionné
- Lint on save activé
- Configuration dans des fichiers dédiés

**Plugins installés :**
- @vue/cli-plugin-babel
- @vue/cli-plugin-eslint
- @vue/cli-plugin-router (ajouté manuellement)
- @vue/cli-plugin-pwa (ajouté manuellement)

## Étape 2 : Nettoyage des fichiers générés

**Fichiers supprimés :**
- `src/components/HelloWorld.vue` (composant par défaut non utilisé)

**Fichiers modifiés :**
- `src/App.vue` : Nettoyé et configuré avec la navigation
- `src/main.js` : Configuré avec Vue Router

## Étape 3 : Affichage du titre "Gestionnaire de tâches"

**Fichier modifié : `src/App.vue`**

```vue
<h1 class="app-title">Gestionnaire de tâches</h1>
```

Le titre est affiché juste sous la barre de navigation.

## Étape 4 : Création du composant Form

**Fichier créé : `src/components/TaskForm.vue`**

Le composant permet de saisir :
- Titre de la tâche (input)
- Description (textarea)
- Type de tâche (select avec options : court terme, moyen terme, long terme)

## Étape 5 : Binder des refs à des tags HTML

**Fichier : `src/components/TaskForm.vue`**

```javascript
const inputRef = ref(null)
const descriptionRef = ref(null)
const temporalityRef = ref(null)
```

Et dans le template :
```vue
<input ref="inputRef" ... />
<textarea ref="descriptionRef" ... />
<select ref="temporalityRef" ... />
```

Les refs permettent d'accéder directement aux éléments DOM.

## Étape 6 : Gestion de la soumission du formulaire

**Fichier : `src/components/TaskForm.vue`**

```javascript
const handleSubmit = () => {
  if (isFormValid.value) {
    const newTask = addTask({...})
    emit('task-created', newTask)
    // Réinitialisation du formulaire
  }
}
```

Le formulaire utilise `@submit.prevent` pour éviter le rechargement de page.

## Étape 7 : Créer un custom event et l'émettre

**Fichier : `src/components/TaskForm.vue`**

```javascript
emits: ['task-created'],
// ...
emit('task-created', newTask)
```

L'événement `task-created` est émis avec la nouvelle tâche en paramètre.

**Fichier : `src/views/Accueil.vue`**

```vue
<TaskForm @task-created="onTaskCreated" />
```

L'événement est capturé dans la vue parente.

## Étape 8 : Créer le service "Task Service"

**Fichier créé : `src/services/taskService.js`**

Le service fournit les méthodes :
- `getTasks()` : Récupère toutes les tâches depuis localStorage
- `saveTasks(tasks)` : Sauvegarde toutes les tâches dans localStorage
- `addTask(task)` : Ajoute une nouvelle tâche
- `deleteTask(id)` : Supprime une tâche par son ID

## Étape 9 : Créer la view Tasks et router

**Fichier créé : `src/router/index.js`**

Configuration des routes :
- `/` → Accueil
- `/tasks` → Tasks
- `/about` → About

**Fichier créé : `src/views/Tasks.vue`**

Vue permettant d'afficher toutes les tâches.

## Étape 10 : Afficher toutes les tâches existantes

**Fichier : `src/views/Tasks.vue`**

```javascript
const tasks = ref([])
const loadTasks = () => {
  tasks.value = getTasks()
}
```

Les tâches sont chargées depuis localStorage et affichées dans le template avec `v-for`.

## Étape 11 : Convertir les temporalités de Kebab Case en valeurs lisibles

**Fichier : `src/views/Tasks.vue`**

```javascript
const formatTemporality = (temp) => {
  const mapping = {
    'court-terme': 'Court terme',
    'moyen-terme': 'Moyen terme',
    'long-terme': 'Long terme'
  }
  return mapping[temp] || temp
}
```

Les valeurs `court-terme`, `moyen-terme`, `long-terme` sont converties en "Court terme", "Moyen terme", "Long terme".

## Étape 12 : Utiliser le lifecycle hook onMounted

**Fichier : `src/views/Tasks.vue`**

```javascript
onMounted(() => {
  loadTasks()
})
```

**Explication du lifecycle hook onMounted :**

`onMounted` est un hook du cycle de vie de Vue.js 3 qui s'exécute **après** que le composant a été monté dans le DOM. C'est le moment idéal pour :
- Charger des données depuis une API
- Charger des données depuis localStorage
- Initialiser des bibliothèques externes qui nécessitent le DOM
- Configurer des écouteurs d'événements

**Qu'est-ce qui se passe après la création d'une nouvelle tâche ?**

Quand une nouvelle tâche est créée depuis la page Accueil, le composant Tasks n'est pas détruit puis recréé, donc `onMounted` n'est **pas** appelé à nouveau. 

**Comment s'y prendre pour recharger les tâches ?**

Pour recharger les tâches après création, on utilise un `watch` sur la route :

```javascript
watch(() => route.name, (newRoute) => {
  if (newRoute === 'Tasks') {
    loadTasks()
  }
}, { immediate: true })
```

Cela permet de recharger les tâches à chaque fois qu'on navigue vers la page Tasks.

## Étape 13 : Récupérer les saisies des utilisateurs (Champ de recherche)

**Fichier : `src/views/Tasks.vue`**

```vue
<input
  id="search"
  v-model="searchText"
  type="text"
  placeholder="Rechercher par mot-clé..."
/>
```

Le champ de recherche est lié à la variable réactive `searchText` avec `v-model`.

## Étape 14 : Filtrer les tâches

**Fichier : `src/views/Tasks.vue`**

Le filtrage est implémenté dans une computed property :

```javascript
const filteredTasks = computed(() => {
  let result = tasks.value

  // Filtrage par type
  if (selectedType.value) {
    result = result.filter(task => task.temporality === selectedType.value)
  }

  // Filtrage par texte
  if (searchText.value.trim()) {
    const search = searchText.value.toLowerCase().trim()
    result = result.filter(task =>
      task.input.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search)
    )
  }

  return result
})
```

Les deux filtres (par type et par texte) peuvent être combinés.

## Étape 15 : Afficher les tâches filtrées

Le template utilise directement `filteredTasks` :

```vue
<div v-for="task in filteredTasks" :key="task.id" class="task-item">
  ...
</div>
```

Comme `filteredTasks` est une computed property, elle se met à jour automatiquement quand `selectedType` ou `searchText` changent.

## Étape 16 : Créer et binder un groupe de boutons radio

**Fichier : `src/views/Tasks.vue`**

```vue
<input
  type="radio"
  v-model="selectedType"
  value="court-terme"
/>
```

Tous les boutons radio sont liés à la même variable `selectedType` avec `v-model`, mais ont des valeurs différentes (`""`, `"court-terme"`, `"moyen-terme"`, `"long-terme"`).

## Étape 17 : Utiliser un watcher sur la variable des boutons radio

**Fichier : `src/views/Tasks.vue`**

```javascript
watch(selectedType, (newValue) => {
  console.log('Type sélectionné changé :', newValue)
})
```

**Qu'est-ce qu'un Watcher ?**

Un Watcher (ou observateur) permet de surveiller les changements d'une valeur réactive et d'exécuter une fonction lorsque cette valeur change. Contrairement à une computed property qui retourne une valeur calculée, un watcher exécute du code (effets de bord, appels API, logs, etc.).

**Différence entre Watcher et Computed Property :**
- **Computed Property** : Retourne une valeur calculée à partir d'autres valeurs réactives (recommandé pour les transformations de données)
- **Watcher** : Exécute du code quand une valeur change (recommandé pour les effets de bord)

Dans notre cas, le watcher est utilisé pour logger les changements de type sélectionné.

## Étape 18 : Valider un formulaire à l'aide d'une computed

**Fichier : `src/components/TaskForm.vue`**

```javascript
const isFormValid = computed(() => {
  return (
    formData.value.input.trim() !== '' &&
    formData.value.description.trim() !== '' &&
    formData.value.temporality !== ''
  )
})
```

La computed property `isFormValid` retourne `true` seulement si tous les champs sont remplis. Elle est utilisée pour désactiver le bouton "Créer" :

```vue
<button type="submit" :disabled="!isFormValid">
  Créer
</button>
```

Le bouton n'est actif que lorsque tous les champs (input, description, temporality) sont renseignés.

## Étape 19 : Supprimer une tâche

**Fichier : `src/views/Tasks.vue`**

```javascript
const deleteTask = (id) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
    deleteTaskService(id)
    loadTasks() // Recharger la liste
  }
}
```

La suppression demande une confirmation avant d'appeler le service et de recharger la liste.

## Étape 20 : Persister dans localStorage

**Fichier : `src/services/taskService.js`**

Deux méthodes principales :

**1. Méthode pour sauvegarder toutes les tâches :**
```javascript
export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}
```

**2. Méthode pour récupérer toutes les tâches :**
```javascript
export function getTasks() {
  const tasks = localStorage.getItem(STORAGE_KEY)
  return tasks ? JSON.parse(tasks) : []
}
```

**Utilisation :**
- Les tâches sont sauvegardées automatiquement à chaque ajout ou suppression
- Les tâches sont chargées au montage du composant Tasks avec `onMounted`
- Les données persistent même après fermeture du navigateur

## Structure finale des fichiers

```
src/
├── components/
│   └── TaskForm.vue          # Formulaire avec validation (Étape 4, 5, 6, 7, 18)
├── services/
│   └── taskService.js        # Service avec localStorage (Étape 8, 20)
├── views/
│   ├── Accueil.vue          # Page d'accueil (Étape 3)
│   ├── Tasks.vue            # Liste et filtres (Étape 9, 10, 11, 12, 13, 14, 15, 16, 17, 19)
│   └── About.vue            # Page À propos
├── router/
│   └── index.js             # Configuration router (Étape 9)
├── App.vue                  # Composant racine avec navigation (Étape 2, 3)
└── main.js                  # Point d'entrée avec router (Étape 2)
```

## Commandes à copier dans le fichier Word

```bash
# 1. Création du projet
npx -p @vue/cli vue create gestionnaire-taches

# 2. Installation de Vue Router et PWA
npm install vue-router@^4.0.0
npm install --save-dev @vue/cli-plugin-router @vue/cli-plugin-pwa

# 3. Démarrage du serveur de développement
npm run serve

# 4. Build pour production
npm run build

# 5. Linting
npm run lint
```

## Conclusion

Toutes les fonctionnalités demandées dans le TP ont été implémentées :
- ✅ Application Vue.js 3 avec Vue CLI
- ✅ Navigation avec Vue Router
- ✅ Composant formulaire avec refs bindés
- ✅ Service de gestion des tâches
- ✅ Persistance dans localStorage
- ✅ Filtrage par type et par texte
- ✅ Validation du formulaire
- ✅ Lifecycle hooks (onMounted)
- ✅ Watchers
- ✅ Computed properties
- ✅ Support PWA


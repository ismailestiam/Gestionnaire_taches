<template>
  <div class="tasks">
    <h1>Liste des tâches</h1>

    <!-- Filtre par type avec boutons radio - Étape 16 -->
    <div class="filters">
      <div class="radio-group">
        <label>Filtrer par type :</label>
        <label class="radio-label">
          <input
            type="radio"
            v-model="selectedType"
            value=""
          />
          Toutes
        </label>
        <label class="radio-label">
          <input
            type="radio"
            v-model="selectedType"
            value="court-terme"
          />
          Court terme
        </label>
        <label class="radio-label">
          <input
            type="radio"
            v-model="selectedType"
            value="moyen-terme"
          />
          Moyen terme
        </label>
        <label class="radio-label">
          <input
            type="radio"
            v-model="selectedType"
            value="long-terme"
          />
          Long terme
        </label>
      </div>

      <!-- Champ de recherche - Étape 13 -->
      <div class="search-group">
        <label for="search">Rechercher :</label>
        <input
          id="search"
          v-model="searchText"
          type="text"
          placeholder="Rechercher par mot-clé..."
          class="search-input"
        />
      </div>
    </div>

    <!-- Liste des tâches filtrées - Étape 10, 14, 15 -->
    <div v-if="filteredTasks.length === 0" class="no-tasks">
      Aucune tâche trouvée.
    </div>

    <div v-else class="tasks-list">
      <div
        v-for="task in filteredTasks"
        :key="task.id"
        class="task-item"
      >
        <div class="task-header">
          <h3>{{ task.input }}</h3>
          <button
            @click="deleteTask(task.id)"
            class="btn-delete"
            title="Supprimer"
          >
            ×
          </button>
        </div>
        <p class="task-description">{{ task.description }}</p>
        <span class="task-type" :class="task.temporality">
          {{ formatTemporality(task.temporality) }}
        </span>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getTasks, deleteTask as deleteTaskService } from '../services/taskService'

export default {
  name: 'Tasks',
  setup() {
    const route = useRoute()
    const tasks = ref([])
    const selectedType = ref('')
    const searchText = ref('')

    // Fonction pour formater la temporalité (Kebab Case vers texte lisible) - Étape 11
    const formatTemporality = (temp) => {
      const mapping = {
        'court-terme': 'Court terme',
        'moyen-terme': 'Moyen terme',
        'long-terme': 'Long terme'
      }
      return mapping[temp] || temp
    }

    // Charger les tâches depuis localStorage - Étape 20
    const loadTasks = () => {
      tasks.value = getTasks()
    }

    // Lifecycle hook onMounted - Étape 12
    // Explication du lifecycle hook onMounted :
    // onMounted s'exécute après que le composant est monté dans le DOM
    // C'est le moment idéal pour charger les données depuis localStorage
    // car à ce stade, le composant est prêt et peut accéder au DOM
    // 
    // Après la création d'une nouvelle tâche, onMounted est-il appliqué ?
    // Réponse : Non, car le composant Tasks n'est pas détruit puis recréé
    // lorsqu'une nouvelle tâche est créée depuis la page Accueil.
    // Pour recharger les tâches après création, on doit utiliser watch sur la route
    // ou recharger manuellement dans la vue Accueil après création de tâche.
    onMounted(() => {
      loadTasks()
    })

    // Surveiller les changements de route pour recharger les tâches
    // Cela permet de recharger les tâches quand on navigue vers cette page
    watch(() => route.name, (newRoute) => {
      if (newRoute === 'Tasks') {
        loadTasks()
      }
    }, { immediate: true })

    // Computed property pour filtrer les tâches - Étape 14, 15
    const filteredTasks = computed(() => {
      let result = tasks.value

      // Filtrage par type - Étape 14
      if (selectedType.value) {
        result = result.filter(task => task.temporality === selectedType.value)
      }

      // Filtrage par texte de recherche - Étape 13, 14
      if (searchText.value.trim()) {
        const search = searchText.value.toLowerCase().trim()
        result = result.filter(task =>
          task.input.toLowerCase().includes(search) ||
          task.description.toLowerCase().includes(search)
        )
      }

      return result
    })

    // Watcher sur selectedType - Étape 17
    // Un Watcher permet de surveiller les changements d'une valeur réactive
    // et d'exécuter une fonction lorsque cette valeur change
    watch(selectedType, (newValue) => {
      console.log('Type sélectionné changé :', newValue)
      // On pourrait ajouter d'autres logiques ici si nécessaire
    })

    // Fonction pour supprimer une tâche - Étape 19
    const deleteTask = (id) => {
      if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
        deleteTaskService(id)
        loadTasks() // Recharger la liste après suppression
        // Note: après suppression, onMounted n'est PAS appelé à nouveau
        // car le composant n'est pas détruit puis recréé
        // On doit donc recharger manuellement les tâches
      }
    }

    return {
      tasks,
      selectedType,
      searchText,
      filteredTasks,
      formatTemporality,
      deleteTask,
      loadTasks
    }
  }
}
</script>

<style scoped>
.tasks {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
}

.filters {
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
}

.radio-group {
  margin-bottom: 20px;
}

.radio-group label:first-child {
  display: block;
  font-weight: bold;
  margin-bottom: 10px;
}

.radio-label {
  display: inline-block;
  margin-right: 20px;
  cursor: pointer;
}

.radio-label input[type="radio"] {
  margin-right: 5px;
}

.search-group {
  margin-top: 15px;
}

.search-group label {
  display: block;
  font-weight: bold;
  margin-bottom: 8px;
}

.search-input {
  width: 100%;
  max-width: 400px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

.tasks-list {
  display: grid;
  gap: 20px;
}

.task-item {
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.task-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.task-header h3 {
  margin: 0;
  color: #2c3e50;
}

.btn-delete {
  background-color: #ff4757;
  color: white;
  border: none;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s;
}

.btn-delete:hover {
  background-color: #ee5a6f;
}

.task-description {
  color: #666;
  margin-bottom: 10px;
}

.task-type {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  text-transform: uppercase;
}

.task-type.court-terme {
  background-color: #ff6b6b;
  color: white;
}

.task-type.moyen-terme {
  background-color: #4ecdc4;
  color: white;
}

.task-type.long-terme {
  background-color: #45b7d1;
  color: white;
}

.no-tasks {
  text-align: center;
  padding: 40px;
  color: #999;
  font-size: 18px;
}
</style>


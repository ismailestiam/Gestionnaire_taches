<template>
  <div class="task-form">
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="input">Titre de la tâche :</label>
        <input
          id="input"
          ref="inputRef"
          v-model="formData.input"
          type="text"
          placeholder="Ex: Apprendre Vue3"
          class="form-control"
        />
      </div>

      <div class="form-group">
        <label for="description">Description :</label>
        <textarea
          id="description"
          ref="descriptionRef"
          v-model="formData.description"
          placeholder="Description de la tâche"
          class="form-control"
          rows="3"
        ></textarea>
      </div>

      <div class="form-group">
        <label for="temporality">Type de tâche :</label>
        <select
          id="temporality"
          ref="temporalityRef"
          v-model="formData.temporality"
          class="form-control"
        >
          <option value="">Sélectionnez un type</option>
          <option value="court-terme">Court terme</option>
          <option value="moyen-terme">Moyen terme</option>
          <option value="long-terme">Long terme</option>
        </select>
      </div>

      <button
        type="submit"
        :disabled="!isFormValid"
        class="btn btn-primary"
      >
        Créer
      </button>
    </form>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { addTask } from '../services/taskService'

export default {
  name: 'TaskForm',
  emits: ['task-created'],
  setup(props, { emit }) {
    // Références pour les inputs (bindings avec refs) - Étape 5
    const inputRef = ref(null)
    const descriptionRef = ref(null)
    const temporalityRef = ref(null)

    // Données du formulaire
    const formData = ref({
      input: '',
      description: '',
      temporality: ''
    })

    // Computed property pour valider le formulaire - Étape 18
    const isFormValid = computed(() => {
      return (
        formData.value.input.trim() !== '' &&
        formData.value.description.trim() !== '' &&
        formData.value.temporality !== ''
      )
    })

    // Gestion de la soumission du formulaire - Étape 6
    const handleSubmit = () => {
      if (isFormValid.value) {
        // Ajouter la tâche via le service - Étape 8
        const newTask = addTask({
          input: formData.value.input,
          description: formData.value.description,
          temporality: formData.value.temporality
        })

        // Émettre un événement personnalisé - Étape 7
        emit('task-created', newTask)

        // Réinitialiser le formulaire
        formData.value = {
          input: '',
          description: '',
          temporality: ''
        }

        // Remettre le focus sur le premier champ
        if (inputRef.value) {
          inputRef.value.focus()
        }
      }
    }

    return {
      inputRef,
      descriptionRef,
      temporalityRef,
      formData,
      isFormValid,
      handleSubmit
    }
  }
}
</script>

<style scoped>
.task-form {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
}

.form-control {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  box-sizing: border-box;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-primary {
  background-color: #42b983;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #35a372;
}

.btn-primary:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

textarea.form-control {
  resize: vertical;
}
</style>


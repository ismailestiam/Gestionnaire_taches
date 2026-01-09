<template>
  <div class="accueil">
    <h1>Planifiez vos actions !</h1>
    <TaskForm @task-created="onTaskCreated" />
  </div>
</template>

<script>
import TaskForm from '../components/TaskForm.vue'

export default {
  name: 'Accueil',
  components: {
    TaskForm
  },
  setup() {
    const onTaskCreated = (task) => {
      console.log('Tâche créée :', task)
    }

    return {
      onTaskCreated
    }
  }
}
</script>

<style scoped>
.accueil {
  padding: 20px;
}

h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
}
</style>


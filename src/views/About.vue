<template>
  <div class="about">
    <h1>À propos</h1>
    <div class="content">
      <p>Cette application de gestion de tâches a été développée avec Vue.js 3.</p>
      <p>Elle permet de créer, afficher, filtrer et supprimer des tâches organisées par temporalité (court terme, moyen terme, long terme).</p>
      <p>Les données sont stockées dans le localStorage de votre navigateur.</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'About'
}
</script>

<style scoped>
.about {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
}

.content {
  background-color: #f5f5f5;
  padding: 30px;
  border-radius: 8px;
  line-height: 1.8;
}

.content p {
  margin-bottom: 15px;
  color: #555;
}
</style>


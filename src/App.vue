<template>
  <div id="app">
    <!-- Barre de navigation - Étape 3 -->
    <nav class="navbar">
      <router-link to="/" class="nav-link">Accueil</router-link>
      <router-link to="/tasks" class="nav-link">Tâches</router-link>
      <router-link to="/about" class="nav-link">A propos</router-link>
    </nav>

    <!-- Titre de l'application - Étape 3 -->
    <h1 class="app-title">Gestionnaire de tâches</h1>

    <!-- Vue router - Étape 9 -->
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  min-height: 100vh;
}

.navbar {
  background-color: #2c3e50;
  padding: 15px 0;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 10px 20px;
  margin: 0 10px;
  display: inline-block;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.nav-link:hover,
.nav-link.router-link-active {
  background-color: #42b983;
}

.app-title {
  text-align: center;
  margin: 20px 0;
  color: #2c3e50;
  font-size: 28px;
}
</style>

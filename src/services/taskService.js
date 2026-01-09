// Service pour gérer les tâches avec localStorage

const STORAGE_KEY = 'gestionnaire-taches'

// Récupérer toutes les tâches depuis localStorage
export function getTasks() {
  const tasks = localStorage.getItem(STORAGE_KEY)
  return tasks ? JSON.parse(tasks) : []
}

// Sauvegarder toutes les tâches dans localStorage
export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

// Ajouter une nouvelle tâche
export function addTask(task) {
  const tasks = getTasks()
  const newTask = {
    id: Date.now(),
    ...task
  }
  tasks.push(newTask)
  saveTasks(tasks)
  return newTask
}

// Supprimer une tâche par son ID
export function deleteTask(id) {
  const tasks = getTasks()
  const filteredTasks = tasks.filter(task => task.id !== id)
  saveTasks(filteredTasks)
  return filteredTasks
}


const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  // Configuration PWA
  pwa: {
    name: 'Gestionnaire de tâches',
    themeColor: '#42b983',
    msTileColor: '#42b983',
    appleMobileWebAppCapable: 'yes',
    appleMobileWebAppStatusBarStyle: 'black',
    manifestOptions: {
      name: 'Gestionnaire de tâches',
      short_name: 'Tâches',
      description: 'Application de gestion de tâches développée avec Vue.js 3',
      start_url: './',
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#42b983',
      icons: [
        {
          src: './img/icons/android-chrome-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: './img/icons/android-chrome-512x512.png',
          sizes: '512x512',
          type: 'image/png'
        }
      ]
    }
  }
})

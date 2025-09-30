import { createApp } from 'vue'
import { createPinia } from 'pinia'  // Import Pinia
import App from './App.vue'
import router from './router'

// Import CSS
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'

const app = createApp(App)
const pinia = createPinia()  // Create Pinia instance

app.use(pinia)  // Use Pinia
app.use(router)
app.mount('#app')
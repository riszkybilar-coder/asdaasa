<template>
  <div id="app">
    <NavBar />
    <div v-if="loading" class="loading-overlay">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
    <router-view v-else />
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'
import { useAuthStore } from './stores/auth'
import { ref, onMounted } from 'vue'

export default {
  name: 'App',
  components: {
    NavBar
  },
  setup() {
    const authStore = useAuthStore()
    const loading = ref(true)

    onMounted(async () => {
      try {
        // Check authentication on app start
        const isAuthenticated = authStore.checkAuth()
        
        // Jika ada token, validasi ke server (jika method ada)
        if (isAuthenticated && authStore.validateToken) {
          // Gunakan optional chaining untuk safety
          await authStore.validateToken?.()
        }
      } catch (error) {
        console.error('Auth validation error:', error)
        // Tetap lanjutkan meski error validation
      } finally {
        loading.value = false
      }
    })

    return {
      loading
    }
  }
}
</script>

<style>
/* Style Anda tetap sama, tidak perlu diubah */
#app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  position: relative;
  min-height: 100vh;
}

.hero-section {
  background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
              url('https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80');
  background-size: cover;
  background-position: center;
  color: white;
  padding: 100px 0;
  text-align: center;
}

.card {
  transition: transform 0.3s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}

.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

/* Responsive improvements */
@media (max-width: 768px) {
  .hero-section {
    padding: 60px 0;
  }
  
  .hero-section h1 {
    font-size: 2rem;
  }
  
  .hero-section p {
    font-size: 1rem;
  }
}

/* Accessibility improvements */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Smooth transitions for all interactive elements */
a, button, .card, .nav-link {
  transition: all 0.3s ease;
}

/* Focus styles for accessibility */
a:focus, button:focus {
  outline: 2px solid #0d6efd;
  outline-offset: 2px;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
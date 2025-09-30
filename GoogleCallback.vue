<template>
  <div class="google-callback">
    <div class="loading-container">
      <div class="spinner"></div>
      <p>Memproses login Google...</p>
    </div>
  </div>
</template>

<script>
// Import yang benar
import api from '../services/api.js' // default import
// atau jika menggunakan named export:
// import { api } from '../services/api.js'

export default {
  name: 'GoogleCallback',
  mounted() {
    this.handleGoogleCallback()
  },
  methods: {
    async handleGoogleCallback() {
      try {
        // Ambil token dari URL
        const urlParams = new URLSearchParams(window.location.search)
        const token = urlParams.get('token')
        const error = urlParams.get('error')

        if (error) {
          throw new Error(error)
        }

        if (!token) {
          throw new Error('Token tidak ditemukan')
        }

        // Simpan token
        localStorage.setItem('auth_token', token)

        // Dapatkan data user
        const userResponse = await api.get('/user', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        const user = userResponse.data

        // Simpan user data ke localStorage
        localStorage.setItem('user', JSON.stringify(user))
        localStorage.setItem('userRole', user.role)
        localStorage.setItem('isAuthenticated', 'true')

        // Redirect berdasarkan role
        if (user.role === 'admin_opd') {
          this.$router.push('/admin-opd')
        } else {
          this.$router.push('/user')
        }

      } catch (error) {
        console.error('Google login error:', error)
        
        // Tampilkan pesan error
        alert('Login dengan Google gagal: ' + error.message)
        
        // Redirect ke login
        this.$router.push('/login')
      }
    }
  }
}
</script>

<style scoped>
.google-callback {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(to right, #e2e2e2, #c9d6ff);
}

.loading-container {
  text-align: center;
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #7494ec;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-container p {
  color: #333;
  font-size: 1.1rem;
}
</style>
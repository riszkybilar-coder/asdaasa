<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <h2>Login</h2>
        <p class="login-subtitle">Masuk untuk mengakses fitur yang tersedia</p>
      </div>

      <div v-if="message" :class="['alert-message', messageType === 'error' ? 'alert-error' : 'alert-success']">
        {{ message }}
      </div>

      <!-- Pilihan Tipe Login -->
      <div class="form-group">
        <label for="role" class="form-label">Masuk Sebagai</label>
        <select 
          id="role"
          class="form-select" 
          v-model="loginType"
          name="role"
        >
          <option value="user">Pengguna</option>
          <option value="admin_perangkat">Admin Perangkat Daerah</option>
        </select>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <input
            v-model="form.email"
            type="email"
            required
            placeholder="Email"
            name="email"
            :class="{ 'error': messageType === 'error' }"
          >
        </div>

        <div class="form-group password-group">
          <input
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            required
            placeholder="Password"
            name="password"
            :class="{ 'error': messageType === 'error' }"
          >
          <button 
            type="button" 
            class="password-toggle"
            @click="togglePasswordVisibility"
          >
            <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
          </button>
        </div>

        <!-- Form khusus untuk admin -->
        <div class="form-group password-group" v-if="loginType !== 'user'">
          <input
            v-model="form.admin_code"
            :type="showAdminCode ? 'text' : 'password'"
            required
            placeholder="Kode Admin"
            name="admin_code"
            :class="{ 'error': messageType === 'error' }"
          >
          <button 
            type="button" 
            class="password-toggle"
            @click="toggleAdminCodeVisibility"
          >
            <i :class="showAdminCode ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
          </button>
          <div class="form-text">Kode khusus untuk akses admin</div>
        </div>

        <button 
          type="submit" 
          class="login-btn"
          :class="loginType === 'user' ? 'btn-primary' : 'btn-warning'"
          :disabled="loading"
        >
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Masuk...' : loginButtonText }}
        </button>
      </form>

      <div class="login-footer">
        <p>Belum punya akun? <router-link to="/register" class="link">Daftar di sini</router-link></p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

export default {
  name: 'LoginPage',
  setup() {
    const authStore = useAuthStore()
    const router = useRouter()
    
    const loading = ref(false)
    const message = ref('')
    const messageType = ref('')
    const loginType = ref('user')
    const showPassword = ref(false)
    const showAdminCode = ref(false)
    
    const form = ref({
      email: '',
      password: '',
      admin_code: ''
    })

    // Teks tombol login berdasarkan tipe
    const loginButtonText = computed(() => {
      if (loginType.value === 'user') return 'Masuk'
      return 'Masuk sebagai Admin Perangkat Daerah'
    })

    // Toggle password visibility
    const togglePasswordVisibility = () => {
      showPassword.value = !showPassword.value
    }

    const toggleAdminCodeVisibility = () => {
      showAdminCode.value = !showAdminCode.value
    }

    const handleLogin = async () => {
      loading.value = true
      message.value = ''
      
      try {
        let result = { success: false, error: '' }
        
        if (loginType.value === 'user') {
          result = await authStore.login({
            email: form.value.email,
            password: form.value.password
          })
        } else {
          if (!form.value.admin_code) {
            messageType.value = 'error'
            message.value = 'Kode admin diperlukan'
            loading.value = false
            return
          }
          
          const adminCodes = {
            admin_perangkat: 'admin123'
          }
          
          if (form.value.admin_code !== adminCodes[loginType.value]) {
            messageType.value = 'error'
            message.value = 'Kode admin tidak valid'
            loading.value = false
            return
          }
          
          result.success = true
          
          localStorage.setItem('isAuthenticated', 'true')
          localStorage.setItem('userRole', loginType.value)
          localStorage.setItem('userEmail', form.value.email)
        }
        
        if (result.success) {
          messageType.value = 'success'
          message.value = 'Login berhasil!'
          
          setTimeout(() => {
            router.push('/')
          }, 1000)
        } else {
          messageType.value = 'error'
          message.value = result.error || 'Login gagal. Periksa email dan password Anda.'
        }
      } catch (error) {
        messageType.value = 'error'
        message.value = 'Terjadi kesalahan saat login'
      } finally {
        loading.value = false
      }
    }

    return {
      form,
      loading,
      message,
      messageType,
      loginType,
      showPassword,
      showAdminCode,
      loginButtonText,
      togglePasswordVisibility,
      toggleAdminCodeVisibility,
      handleLogin
    }
  }
}
</script>



<style scoped>



.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.login-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  padding: 30px;
  width: 100%;
  max-width: 450px;
}

.login-header {
  text-align: center;
  margin-bottom: 25px;
}

.login-header h2 {
  color: #2c3e50;
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 10px 0;
}

.login-subtitle {
  color: #7f8c8d;
  font-size: 14px;
  margin: 0;
  line-height: 1.4;
}

.alert-message {
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 14px;
  text-align: center;
}

.alert-error {
  background-color: #ffeaea;
  color: #e74c3c;
  border: 1px solid #ffe0e0;
}

.alert-success {
  background-color: #e8f6ef;
  color: #27ae60;
  border: 1px solid #d4efdf;
}

.form-group {
  margin-bottom: 20px;
  position: relative;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  color: #2c3e50;
  font-weight: 500;
}

.form-select {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
  background-color: white;
}

.form-select:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.form-group input {
  width: 100%;
  padding: 14px 45px 14px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.form-group input.error {
  border-color: #e74c3c;
}

.password-group {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #7f8c8d;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: color 0.3s ease;
}

.password-toggle:hover {
  color: #3498db;
}

.password-toggle i {
  font-size: 16px;
}

.form-text {
  color: #7f8c8d;
  font-size: 12px;
  margin-top: 5px;
  display: block;
}

.login-btn {
  width: 100%;
  padding: 14px;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-primary {
  background-color: #3498db;
}

.btn-primary:hover:not(:disabled) {
  background-color: #2980b9;
}

.btn-warning {
  background-color: #f39c12;
}

.btn-warning:hover:not(:disabled) {
  background-color: #e67e22;
}

.login-btn:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid transparent;
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.login-footer {
  text-align: center;
  margin-top: 20px;
}

.login-footer p {
  color: #7f8c8d;
  margin: 0;
}

.link {
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
}

.link:hover {
  text-decoration: underline;
}

@media (max-width: 480px) {
  .login-card {
    padding: 20px;
    margin: 10px;
  }
  
  .form-group input,
  .form-select {
    padding: 12px 40px 12px 14px;
  }
  
  .password-toggle {
    right: 10px;
  }
}
</style>
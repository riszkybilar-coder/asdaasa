<template>
  <div class="register-container">
    <!-- Header -->
    <div class="header">
      <h1>Portal Ilmu Pengetahuan</h1>
      <nav class="nav-menu">
        <router-link to="/">Home</router-link>
        <router-link to="/articles">Artikel</router-link>
        <router-link to="/documents">Dokumen</router-link>
        <router-link to="/discussion">Diskusi</router-link>
      </nav>
    </div>

    <!-- Register Card -->
    <div class="register-card">
      <div class="register-header">
        <h2>Daftar</h2>
        <p class="register-subtitle">Dengan mendaftar, Anda akan bisa mengakses fitur yang lain</p>
      </div>

      <!-- Login Type Selection -->
      <div class="form-group">
        <label for="role" class="form-label">Daftar Sebagai</label>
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

      <!-- Register Form -->
      <form @submit.prevent="handleRegister" class="register-form">
        <div class="form-group">
          <input
            v-model="form.name"
            type="text"
            required
            placeholder="Nama Lengkap"
            name="name"
            :class="{ 'error': errors.name }"
          >
          <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
        </div>

        <div class="form-group">
          <input
            v-model="form.email"
            type="email"
            required
            placeholder="Email"
            name="email"
            :class="{ 'error': errors.email }"
          >
          <span v-if="errors.email" class="error-message">{{ errors.email }}</span>
        </div>

        <div class="form-group password-group">
          <input
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            required
            placeholder="Password"
            name="password"
            :class="{ 'error': errors.password }"
            @input="validatePassword"
          >
          <button 
            type="button" 
            class="password-toggle"
            @click="togglePasswordVisibility"
          >
            <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
          </button>
          <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
          <div class="password-hint">Password minimal 6 karakter</div>
        </div>

        <div class="form-group password-group">
          <input
            v-model="form.confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            required
            placeholder="Konfirmasi Password"
            name="confirmPassword"
            :class="{ 'error': errors.confirmPassword }"
          >
          <button 
            type="button" 
            class="password-toggle"
            @click="toggleConfirmPasswordVisibility"
          >
            <i :class="showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
          </button>
          <span v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</span>
        </div>

        <!-- Admin Code Field (for admin types) -->
        <div class="form-group password-group" v-if="loginType !== 'user'">
          <input
            v-model="form.adminCode"
            :type="showAdminCode ? 'text' : 'password'"
            required
            placeholder="Kode Admin"
            name="adminCode"
            :class="{ 'error': errors.adminCode }"
          >
          <button 
            type="button" 
            class="password-toggle"
            @click="toggleAdminCodeVisibility"
          >
            <i :class="showAdminCode ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
          </button>
          <span v-if="errors.adminCode" class="error-message">{{ errors.adminCode }}</span>
          <div class="form-text">Kode khusus untuk akses admin</div>
        </div>

        <button
          type="submit"
          class="register-btn"
          :class="loginType === 'user' ? 'btn-primary' : 'btn-warning'"
          :disabled="loading"
        >
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Mendaftarkan...' : registerButtonText }}
        </button>

        <div v-if="errorMessage" class="error-message general-error">
          {{ errorMessage }}
        </div>
      </form>

      <div class="register-footer">
        <p>Sudah punya akun? <router-link to="/login" class="link">Login di sini</router-link></p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

export default {
  name: 'Register',
  setup() {
    const authStore = useAuthStore()
    const router = useRouter()
    
    const loginType = ref('user')
    const showPassword = ref(false)
    const showConfirmPassword = ref(false)
    const showAdminCode = ref(false)
    
    const form = reactive({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      adminCode: ''
    })

    const errors = reactive({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      adminCode: ''
    })

    const loading = ref(false)
    const errorMessage = ref('')

    const registerButtonText = computed(() => {
      if (loginType.value === 'user') return 'Daftar'
      return 'Daftar sebagai Admin Perangkat Daerah'
    })

    const togglePasswordVisibility = () => {
      showPassword.value = !showPassword.value
    }

    const toggleConfirmPasswordVisibility = () => {
      showConfirmPassword.value = !showConfirmPassword.value
    }

    const toggleAdminCodeVisibility = () => {
      showAdminCode.value = !showAdminCode.value
    }

    const validateEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(email)
    }

    const validatePassword = () => {
      if (form.password.length < 6) {
        errors.password = 'Password minimal 6 karakter'
      } else {
        errors.password = ''
      }

      if (form.confirmPassword && form.password !== form.confirmPassword) {
        errors.confirmPassword = 'Password tidak cocok'
      } else {
        errors.confirmPassword = ''
      }
    }

    const validateForm = () => {
      let isValid = true
      Object.keys(errors).forEach(key => errors[key] = '')

      if (!form.name.trim()) {
        errors.name = 'Nama harus diisi'
        isValid = false
      }

      if (!form.email.trim()) {
        errors.email = 'Email harus diisi'
        isValid = false
      } else if (!validateEmail(form.email)) {
        errors.email = 'Format email tidak valid'
        isValid = false
      }

      if (!form.password) {
        errors.password = 'Password harus diisi'
        isValid = false
      } else if (form.password.length < 6) {
        errors.password = 'Password minimal 6 karakter'
        isValid = false
      }

      if (!form.confirmPassword) {
        errors.confirmPassword = 'Konfirmasi password harus diisi'
        isValid = false
      } else if (form.password !== form.confirmPassword) {
        errors.confirmPassword = 'Password tidak cocok'
        isValid = false
      }

      if (loginType.value !== 'user') {
        if (!form.adminCode) {
          errors.adminCode = 'Kode admin harus diisi'
          isValid = false
        } else {
          const adminCodes = {
            admin_perangkat: 'admin123'
          }
          if (form.adminCode !== adminCodes[loginType.value]) {
            errors.adminCode = 'Kode admin tidak valid'
            isValid = false
          }
        }
      }

      return isValid
    }

    const handleRegister = async () => {
      if (!validateForm()) return
      loading.value = true
      errorMessage.value = ''
      try {
        await new Promise(resolve => setTimeout(resolve, 1500))
        const userData = {
          id: Math.random().toString(36).substr(2, 9),
          name: form.name,
          email: form.email,
          role: loginType.value
        }
        localStorage.setItem('user', JSON.stringify(userData))
        localStorage.setItem('authToken', 'dummy-token-' + Date.now())
        authStore.setUser(userData)
        authStore.setAuthenticated(true)
        
        router.push('/')
      } catch (error) {
        console.error('Register error:', error)
        errorMessage.value = 'Terjadi kesalahan saat mendaftar. Silakan coba lagi.'
      } finally {
        loading.value = false
      }
    }

    return {
      loginType,
      form,
      errors,
      loading,
      errorMessage,
      showPassword,
      showConfirmPassword,
      showAdminCode,
      registerButtonText,
      togglePasswordVisibility,
      toggleConfirmPasswordVisibility,
      toggleAdminCodeVisibility,
      validatePassword,
      handleRegister
    }
  }
}
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.header {
  text-align: center;
  margin-bottom: 30px;
  width: 100%;
}

.header h1 {
  color: #2c3e50;
  font-size: 2.5rem;
  margin-bottom: 20px;
  font-weight: 700;
}

.nav-menu {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 30px;
}

.nav-menu a {
  color: #34495e;
  text-decoration: none;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.nav-menu a:hover {
  background-color: rgba(52, 152, 219, 0.1);
  color: #3498db;
}

.register-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  padding: 30px;
  width: 100%;
  max-width: 450px;
}

.register-header {
  text-align: center;
  margin-bottom: 25px;
}

.register-header h2 {
  color: #2c3e50;
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 10px 0;
}

.register-subtitle {
  color: #7f8c8d;
  font-size: 14px;
  margin: 0;
  line-height: 1.4;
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
  height: 52px;
  line-height: 1.5;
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
  height: 52px;
  line-height: 1.5;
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
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.password-toggle:hover {
  color: #3498db;
}

.password-toggle i {
  font-size: 16px;
  line-height: 1;
}

.password-hint {
  color: #7f8c8d;
  font-size: 12px;
  margin-top: 5px;
  display: block;
}

.error-message {
  color: #e74c3c;
  font-size: 14px;
  margin-top: 5px;
  display: block;
}

.form-text {
  color: #7f8c8d;
  font-size: 12px;
  margin-top: 5px;
  display: block;
}

.general-error {
  text-align: center;
  margin-top: 15px;
  padding: 10px;
  background-color: #ffeaea;
  border-radius: 6px;
  border: 1px solid #ffe0e0;
}

.register-btn {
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
  height: 52px;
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

.register-btn:disabled {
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

.register-footer {
  text-align: center;
  margin-top: 20px;
}

.register-footer p {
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
  .header h1 {
    font-size: 2rem;
  }
  
  .nav-menu {
    flex-wrap: wrap;
    gap: 10px;
  }
  
  .register-card {
    padding: 20px;
    margin: 10px;
  }
  
  .form-group input,
  .form-select {
    padding: 12px 40px 12px 14px;
    height: 48px;
  }
  
  .password-toggle {
    right: 10px;
  }
  
  .register-btn {
    height: 48px;
  }
}
</style>
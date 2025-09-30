<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
    <div class="container">
      <router-link class="navbar-brand d-flex align-items-center" to="/">
        <!-- Logo dengan import -->
        <img 
          :src="logo" 
          alt="Portal Ilmu Pengetahuan" 
          class="logo-image me-2"
          style="height: 40px; width: auto;"
        >
        <strong>Portal Ilmu Pengetahuan</strong>
      </router-link>
      
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <router-link class="nav-link" to="/">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/articles">Artikel</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/documents">Dokumen</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/discussion">Diskusi</router-link>
          </li>
          <li class="nav-item" v-if="auth.isAuthenticated">
            <router-link class="nav-link" to="/profile">Profil</router-link>
          </li>
          <!-- Menu Admin Kabupaten (hanya tampil untuk admin) -->
          <li class="nav-item" v-if="auth.isAuthenticated && auth.user?.role === 'admin_kabupaten'">
            <router-link class="nav-link" to="/admin-kabupaten">
              <i class="fas fa-user-shield me-1"></i>Admin Kabupaten
            </router-link>
          </li>
          <!-- Menu Admin Perangkat Daerah (hanya tampil untuk admin) -->
          <li class="nav-item" v-if="auth.isAuthenticated && auth.user?.role === 'admin_opd'">
            <router-link class="nav-link" to="/admin-opd">
              <i class="fas fa-user-cog me-1"></i>Admin OPD
            </router-link>
          </li>
        </ul>
        
        <div class="d-flex">
          <template v-if="auth.isAuthenticated">
            <span class="navbar-text me-3">
              <i class="fas fa-user me-1"></i> Halo, {{ auth.user?.name }}
              <span v-if="auth.user?.role" class="badge bg-info ms-2">
                {{ getRoleName(auth.user.role) }}
              </span>
            </span>
            <button @click="handleLogout" class="btn btn-outline-light">
              <i class="fas fa-sign-out-alt me-2"></i>Logout
            </button>
          </template>
          <template v-else>
            <router-link to="/login" class="btn btn-outline-light me-2">
              <i class="fas fa-sign-in-alt me-2"></i>Login
            </router-link>
            <router-link to="/register" class="btn btn-primary">
              <i class="fas fa-user-plus me-2"></i>Daftar
            </router-link>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
// IMPORT LOGO - sesuaikan path dengan file yang ada
import logo from '@/assets/physics (1).png'

export default {
  name: 'NavBar',
  setup() {
    const auth = useAuthStore()
    const router = useRouter()
    
    const handleLogout = async () => {
      if (confirm('Apakah Anda yakin ingin logout?')) {
        await auth.logout()
        router.push('/')
      }
    }

    // Fungsi untuk mendapatkan nama role yang lebih user-friendly
    const getRoleName = (role) => {
      const roleNames = {
        'user': 'Pengguna',
        'admin_opd': 'Admin OPD',
        'admin_kabupaten': 'Admin Kabupaten',
        'guest': 'Tamu'
      }
      return roleNames[role] || role
    }

    return {
      auth,
      handleLogout,
      getRoleName,
      logo // Return logo untuk digunakan di template
    }
  }
}
</script>

<style scoped>
.navbar-nav .nav-link.router-link-active {
  color: #0d6efd !important;
  font-weight: bold;
}

.nav-link {
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #0d6efd !important;
}

.navbar-text {
  font-size: 0.9rem;
}

.btn {
  border-radius: 6px;
  font-weight: 500;
}

.badge {
  font-size: 0.7rem;
  padding: 0.3em 0.6em;
}

/* Style untuk logo */
.logo-image {
  transition: transform 0.3s ease;
}

.logo-image:hover {
  transform: scale(1.05);
}

/* Style khusus untuk menu admin */
.nav-item .nav-link i {
  width: 16px;
  text-align: center;
}

/* Responsive adjustments */
@media (max-width: 992px) {
  .navbar-text {
    display: none;
  }
  
  .logo-image {
    height: 35px !important;
  }
}

@media (max-width: 768px) {
  .logo-image {
    height: 30px !important;
  }
  
  .navbar-brand strong {
    font-size: 0.9rem;
  }
}
</style>
<template>
  <div class="container py-5">
    <div class="row">
      <!-- Sidebar Profil -->
      <div class="col-lg-4">
        <div class="card mb-4">
          <div class="card-body text-center">
            <!-- Foto Profil -->
            <div class="position-relative d-inline-block">
              <img :src="user.fotoProfil" alt="avatar" class="rounded-circle img-fluid" style="width: 150px; height: 150px; object-fit: cover;">
              <!-- Overlay untuk ganti foto -->
              <div class="photo-overlay" @click="triggerFileInput">
                <i class="fas fa-camera"></i>
                <small>Ganti Foto</small>
              </div>
              <input 
                type="file" 
                ref="fileInput"
                class="d-none" 
                accept="image/*"
                @change="handlePhotoUpload"
              >
            </div>
            <h5 class="my-3">{{ user.nama }}</h5>
            <p class="text-muted mb-4">{{ user.email }}</p>
            
            <!-- Badge Role -->
            <div class="mb-3">
              <span class="badge" :class="roleBadgeClass">
                {{ user.role === 'admin_perangkat' ? 'Admin Perangkat Daerah' : 'Pengguna' }}
              </span>
            </div>
            
            <!-- Deskripsi Profil -->
            <div class="profile-description mb-3">
              <p class="text-muted small" v-if="!editingDescription">{{ user.deskripsi || 'Tidak ada deskripsi profil' }}</p>
              <div v-else>
                <textarea 
                  class="form-control form-control-sm" 
                  v-model="tempDescription" 
                  rows="3"
                  placeholder="Tulis deskripsi profil Anda..."
                ></textarea>
                <div class="mt-2">
                  <button class="btn btn-success btn-sm me-1" @click="saveDescription">
                    <i class="fas fa-check"></i> Simpan
                  </button>
                  <button class="btn btn-secondary btn-sm" @click="cancelEditDescription">
                    <i class="fas fa-times"></i> Batal
                  </button>
                </div>
              </div>
              <button 
                v-if="!editingDescription" 
                class="btn btn-outline-primary btn-sm mt-2"
                @click="startEditDescription"
              >
                <i class="fas fa-edit"></i> {{ user.deskripsi ? 'Edit Deskripsi' : 'Tambah Deskripsi' }}
              </button>
            </div>

            <div class="d-flex justify-content-center mb-2 gap-2">
              <button type="button" class="btn btn-primary" @click="openEditModal">
                <i class="fas fa-edit"></i> Edit Profil
              </button>
            </div>
          </div>
        </div>

        <!-- Informasi Kontak -->
        <div class="card mb-4">
          <div class="card-header d-flex justify-content-between align-items-center">
            <h6 class="mb-0">Informasi Kontak</h6>
            <button class="btn btn-sm btn-outline-secondary" @click="openEditModal">
              <i class="fas fa-edit"></i>
            </button>
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">Email</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ user.email }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">Bergabung</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ user.tanggalBergabung }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">No. Telepon</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ user.telepon }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Konten Utama -->
      <div class="col-lg-8">
        <!-- Informasi Profil -->
        <div class="card mb-4">
          <div class="card-header d-flex justify-content-between align-items-center">
            <h5 class="mb-0">Informasi Profil</h5>
            <button class="btn btn-sm btn-outline-primary" @click="openEditModal">
              <i class="fas fa-edit"></i> Edit
            </button>
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">Nama Lengkap</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ user.nama }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">Email</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ user.email }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">No. Telepon</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ user.telepon }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">Role</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">
                  <span class="badge" :class="roleBadgeClass">
                    {{ user.role === 'admin_perangkat' ? 'Admin Perangkat Daerah' : 'Pengguna' }}
                  </span>
                </p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">Bergabung Sejak</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ user.tanggalBergabung }}</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Artikel yang Dipublish -->
        <div class="card mb-4">
          <div class="card-header">
            <h5 class="mb-0">Artikel yang Dipublish</h5>
          </div>
          <div class="card-body">
            <div class="list-group">
              <a href="#" class="list-group-item list-group-item-action" 
                 v-for="artikel in user.artikel" :key="artikel.id">
                <div class="d-flex w-100 justify-content-between align-items-start">
                  <div class="flex-grow-1">
                    <h6 class="mb-1">{{ artikel.judul }}</h6>
                    <p class="mb-1 text-muted small">{{ artikel.deskripsi }}</p>
                    <div class="d-flex align-items-center mt-2">
                      <span class="badge bg-secondary me-2">{{ artikel.kategori }}</span>
                      <small class="text-muted me-3">
                        <i class="fas fa-eye me-1"></i>{{ artikel.dilihat }} dilihat
                      </small>
                      <small class="text-muted">
                        <i class="fas fa-comments me-1"></i>{{ artikel.komentar }} komentar
                      </small>
                    </div>
                  </div>
                  <small class="text-muted text-nowrap ms-3">{{ artikel.tanggal }}</small>
                </div>
              </a>
            </div>
            
            <!-- Empty State -->
            <div v-if="user.artikel.length === 0" class="text-center py-4">
              <i class="fas fa-newspaper fa-3x text-muted mb-3"></i>
              <h6 class="text-muted">Belum ada artikel yang dipublish</h6>
              <p class="text-muted small">Artikel yang Anda publish akan muncul di sini</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Edit Profil -->
    <div v-if="showEditModal" class="modal fade show d-block" style="background: rgba(0,0,0,0.5)">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Edit Profil</h5>
            <button type="button" class="btn-close" @click="closeEditModal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveProfile">
              <div class="mb-3">
                <label class="form-label">Nama Lengkap</label>
                <input type="text" class="form-control" v-model="editForm.nama" required>
              </div>

              <div class="mb-3">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" v-model="editForm.email" required>
              </div>

              <div class="mb-3">
                <label class="form-label">No. Telepon</label>
                <input type="tel" class="form-control" v-model="editForm.telepon" required>
              </div>

              <div class="mb-3">
                <label class="form-label">Tanggal Bergabung</label>
                <input type="date" class="form-control" v-model="editForm.tanggalBergabung" required>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeEditModal">Batal</button>
            <button type="button" class="btn btn-primary" @click="saveProfile">
              <i class="fas fa-save"></i> Simpan Perubahan
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast Notifikasi -->
    <div v-if="showToast" class="position-fixed top-0 end-0 p-3" style="z-index: 11">
      <div class="toast show" role="alert">
        <div class="toast-header" :class="toastType === 'success' ? 'bg-success text-white' : 'bg-danger text-white'">
          <strong class="me-auto">{{ toastTitle }}</strong>
          <button type="button" class="btn-close btn-close-white" @click="showToast = false"></button>
        </div>
        <div class="toast-body">
          {{ toastMessage }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserProfile',
  data() {
    return {
      user: {
        nama: '',
        email: '',
        telepon: '',
        tanggalBergabung: '',
        fotoProfil: 'https://via.placeholder.com/150',
        deskripsi: '',
        role: '',
        artikel: []
      },
      showEditModal: false,
      editingDescription: false,
      tempDescription: '',
      showToast: false,
      toastTitle: '',
      toastMessage: '',
      toastType: 'success',
      editForm: {
        nama: '',
        email: '',
        telepon: '',
        tanggalBergabung: ''
      }
    }
  },
  computed: {
    roleBadgeClass() {
      return this.user.role === 'admin_perangkat' ? 'bg-warning' : 'bg-primary'
    }
  },
  mounted() {
    this.loadUserData();
  },
  methods: {
    loadUserData() {
      // Ambil data dari localStorage
      const userEmail = localStorage.getItem('userEmail');
      const userRole = localStorage.getItem('userRole');
      const userName = localStorage.getItem('userName');

      // Data untuk masing-masing user
      const userData = {
        'user@example.com': {
          nama: 'User Biasa',
          email: 'user@example.com',
          telepon: '0812-3456-7890',
          tanggalBergabung: '2023-03-15',
          fotoProfil: 'https://via.placeholder.com/150/3498db/ffffff?text=User',
          deskripsi: 'Pengguna aktif forum diskusi ilmu pengetahuan. Tertarik dengan perkembangan teknologi dan sains.',
          role: 'user',
          artikel: [
            { 
              id: 1, 
              judul: 'Tips Belajar Pemrograman untuk Pemula', 
              deskripsi: 'Panduan lengkap untuk memulai perjalanan belajar pemrograman dari nol.',
              kategori: 'Teknologi',
              dilihat: 89,
              komentar: 5,
              tanggal: '15 Sept 2025'
            }
          ]
        },
        'admin@example.com': {
          nama: 'Admin Perangkat Daerah',
          email: 'admin@example.com',
          telepon: '0813-9876-5432',
          tanggalBergabung: '2021-01-10',
          fotoProfil: 'https://via.placeholder.com/150/f39c12/ffffff?text=Admin',
          deskripsi: 'Admin forum diskusi ilmu pengetahuan dengan fokus pada konten edukasi dan penelitian. Berpengalaman dalam mengelola konten akademik.',
          role: 'admin_perangkat',
          artikel: [
            { 
              id: 1, 
              judul: 'Perkembangan Teknologi AI dalam Pendidikan', 
              deskripsi: 'Bagaimana artificial intelligence mengubah landscape pendidikan modern dan implikasinya untuk masa depan.',
              kategori: 'Teknologi',
              dilihat: 245,
              komentar: 12,
              tanggal: '20 Sept 2025'
            },
            { 
              id: 2, 
              judul: 'Pentingnya Literasi Digital di Era Modern', 
              deskripsi: 'Mengapa literasi digital menjadi skill wajib di abad 21 dan cara mengembangkannya.',
              kategori: 'Edukasi',
              dilihat: 189,
              komentar: 8,
              tanggal: '15 Sept 2025'
            },
            { 
              id: 3, 
              judul: 'Inovasi Terbaru dalam Penelitian Kesehatan', 
              deskripsi: 'Temuan terbaru dalam dunia medis yang dapat merevolusi cara kita menangani penyakit.',
              kategori: 'Kesehatan',
              dilihat: 312,
              komentar: 15,
              tanggal: '10 Sept 2025'
            }
          ]
        }
      };

      // Set data user berdasarkan email
      if (userEmail && userData[userEmail]) {
        this.user = { ...userData[userEmail] };
        this.formatTanggalBergabung();
      } else {
        // Fallback jika tidak ada data
        this.user.nama = userName || 'Pengguna';
        this.user.email = userEmail || 'user@example.com';
        this.user.role = userRole || 'user';
        this.user.telepon = '0812-3456-7890';
        this.user.tanggalBergabung = '2023-01-01';
        this.user.deskripsi = 'Pengguna forum diskusi ilmu pengetahuan.';
        this.formatTanggalBergabung();
      }
    },

    // Format tanggal untuk display
    formatTanggalBergabung() {
      if (this.user.tanggalBergabung) {
        const date = new Date(this.user.tanggalBergabung);
        this.user.tanggalBergabung = date.toLocaleDateString('id-ID', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }
    },

    // Foto Profil
    triggerFileInput() {
      this.$refs.fileInput.click();
    },

    handlePhotoUpload(event) {
      const file = event.target.files[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) { // 2MB limit
          this.showNotification('Error', 'Ukuran file terlalu besar. Maksimal 2MB.', 'error');
          return;
        }

        if (!file.type.startsWith('image/')) {
          this.showNotification('Error', 'File harus berupa gambar.', 'error');
          return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
          this.user.fotoProfil = e.target.result;
          this.showNotification('Sukses', 'Foto profil berhasil diubah.', 'success');
        };
        reader.readAsDataURL(file);
      }
    },

    // Deskripsi Profil
    startEditDescription() {
      this.tempDescription = this.user.deskripsi;
      this.editingDescription = true;
    },

    saveDescription() {
      this.user.deskripsi = this.tempDescription;
      this.editingDescription = false;
      this.showNotification('Sukses', 'Deskripsi profil berhasil disimpan.', 'success');
    },

    cancelEditDescription() {
      this.editingDescription = false;
      this.tempDescription = '';
    },

    // Modal Edit Profil
    openEditModal() {
      // Copy data user ke form edit
      this.editForm = { ...this.user };
      // Convert display date back to input format
      if (this.user.tanggalBergabung) {
        const date = new Date(this.user.tanggalBergabung);
        this.editForm.tanggalBergabung = date.toISOString().split('T')[0];
      }
      this.showEditModal = true;
    },

    closeEditModal() {
      this.showEditModal = false;
    },

    saveProfile() {
      // Update user data
      this.user.nama = this.editForm.nama;
      this.user.email = this.editForm.email;
      this.user.telepon = this.editForm.telepon;
      
      // Format tanggal bergabung untuk display
      if (this.editForm.tanggalBergabung) {
        const date = new Date(this.editForm.tanggalBergabung);
        this.user.tanggalBergabung = date.toLocaleDateString('id-ID', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }

      // Update localStorage
      localStorage.setItem('userName', this.user.nama);
      localStorage.setItem('userEmail', this.user.email);

      this.showEditModal = false;
      this.showNotification('Sukses', 'Profil berhasil diperbarui.', 'success');
    },

    // Notifikasi
    showNotification(title, message, type) {
      this.toastTitle = title;
      this.toastMessage = message;
      this.toastType = type;
      this.showToast = true;
      
      // Auto hide setelah 3 detik
      setTimeout(() => {
        this.showToast = false;
      }, 3000);
    }
  }
}
</script>

<style scoped>
.photo-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  opacity: 0;
  transition: opacity 0.3s ease;
  cursor: pointer;
}

.photo-overlay:hover {
  opacity: 1;
}

.photo-overlay i {
  font-size: 1.5rem;
  margin-bottom: 5px;
}

.photo-overlay small {
  font-size: 0.8rem;
}

.profile-description {
  min-height: 80px;
}

.list-group-item {
  transition: all 0.2s ease;
  border: none;
  border-bottom: 1px solid #e9ecef;
}

.list-group-item:last-child {
  border-bottom: none;
}

.list-group-item:hover {
  background-color: #f8f9fa;
  transform: translateX(2px);
}

.modal {
  backdrop-filter: blur(5px);
}

.toast {
  animation: slideInRight 0.3s ease;
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.form-control:focus, .form-select:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
}

.card {
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
  transition: box-shadow 0.15s ease-in-out;
}

.card:hover {
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

.btn {
  transition: all 0.15s ease-in-out;
}

.badge {
  font-size: 0.7em;
}

@media (max-width: 768px) {
  .modal-dialog {
    margin: 1rem;
  }
  
  .photo-overlay {
    opacity: 0.8;
  }
  
  .list-group-item {
    padding: 0.75rem 0.5rem;
  }
}
</style>
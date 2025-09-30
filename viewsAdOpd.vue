<template>
  <div class="admin-opd-container">
    <NavBar />
    
    <div class="admin-content">
      <div class="admin-header">
        <h1>Dashboard Admin OPD</h1>
        <p>Selamat datang, {{ user.name }}. Anda login sebagai Admin OPD {{ user.opd_name }}.</p>
      </div>

      <div class="stats-cards">
        <div class="stat-card">
          <div class="stat-icon">
            <i class="fas fa-users"></i>
          </div>
          <div class="stat-info">
            <h3>{{ stats.users }}</h3>
            <p>Pengguna OPD</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">
            <i class="fas fa-file-alt"></i>
          </div>
          <div class="stat-info">
            <h3>{{ stats.documents }}</h3>
            <p>Dokumen OPD</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">
            <i class="fas fa-comments"></i>
          </div>
          <div class="stat-info">
            <h3>{{ stats.discussions }}</h3>
            <p>Diskusi Aktif</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">
            <i class="fas fa-chart-line"></i>
          </div>
          <div class="stat-info">
            <h3>{{ stats.engagement }}%</h3>
            <p>Keterlibatan OPD</p>
          </div>
        </div>
      </div>

      <div class="admin-panels">
        <div class="panel">
          <div class="panel-header">
            <h2>Manajemen Pengguna OPD</h2>
            <button class="btn-primary" @click="showAddUserModal">Tambah Pengguna</button>
          </div>
          <div class="panel-content">
            <div class="table-controls">
              <div class="search-box">
                <i class="fas fa-search"></i>
                <input 
                  type="text" 
                  placeholder="Cari pengguna..." 
                  v-model="searchQuery"
                  @input="filterUsers"
                >
              </div>
            </div>
            <table class="data-table">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Email</th>
                  <th>Jabatan</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="user in filteredUsers" :key="user.id">
                  <td>{{ user.name }}</td>
                  <td>{{ user.email }}</td>
                  <td><span class="badge">{{ user.position }}</span></td>
                  <td><span :class="['status', user.status]">{{ user.status }}</span></td>
                  <td>
                    <button class="btn-icon" title="Edit" @click="editUser(user)">
                      <i class="fas fa-edit"></i>
                    </button>
                    <button 
                      class="btn-icon btn-danger" 
                      title="Hapus" 
                      @click="deleteUser(user)"
                      :disabled="user.role === 'admin_opd'"
                    >
                      <i class="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel-row">
          <div class="panel half">
            <div class="panel-header">
              <h2>Dokumen Terbaru OPD</h2>
              <button class="btn-primary" @click="showUploadModal">Unggah Dokumen</button>
            </div>
            <div class="panel-content">
              <ul class="document-list">
                <li v-for="doc in recentDocuments" :key="doc.id">
                  <div class="doc-info">
                    <h4>{{ doc.title }}</h4>
                    <p>Oleh: {{ doc.author }} · {{ doc.date }}</p>
                  </div>
                  <div class="doc-actions">
                    <button class="btn-icon" title="Download" @click="downloadDocument(doc)">
                      <i class="fas fa-download"></i>
                    </button>
                    <button class="btn-icon" title="Lihat Detail" @click="viewDocument(doc)">
                      <i class="fas fa-eye"></i>
                    </button>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div class="panel half">
            <div class="panel-header">
              <h2>Aktivitas Terkini OPD</h2>
            </div>
            <div class="panel-content">
              <ul class="activity-list">
                <li v-for="activity in recentActivities" :key="activity.id">
                  <div class="activity-icon">
                    <i :class="activity.icon"></i>
                  </div>
                  <div class="activity-info">
                    <p>{{ activity.description }}</p>
                    <span class="activity-time">{{ activity.time }}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Tambah/Edit User -->
    <div v-if="showUserModal" class="modal-overlay">
      <div class="modal">
        <div class="modal-header">
          <h3>{{ isEditing ? 'Edit' : 'Tambah' }} Pengguna</h3>
          <button class="btn-close" @click="closeModal">&times;</button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="saveUser">
            <div class="form-group">
              <label>Nama Lengkap</label>
              <input type="text" v-model="currentUser.name" required>
            </div>
            <div class="form-group">
              <label>Email</label>
              <input type="email" v-model="currentUser.email" required>
            </div>
            <div class="form-group">
              <label>Jabatan</label>
              <input type="text" v-model="currentUser.position" required>
            </div>
            <div class="form-group">
              <label>Role</label>
              <select v-model="currentUser.role" required>
                <option value="user">User</option>
                <option value="admin_opd">Admin OPD</option>
              </select>
            </div>
            <div class="form-actions">
              <button type="button" class="btn-secondary" @click="closeModal">Batal</button>
              <button type="submit" class="btn-primary">Simpan</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'

export default {
  name: 'ViewAdOpd',
  components: {
    NavBar
  },
  data() {
    return {
      user: {
        name: 'Admin OPD',
        opd_name: 'Dinas Komunikasi dan Informatika',
        role: 'admin_opd'
      },
      stats: {
        users: 42,
        documents: 128,
        discussions: 56,
        engagement: 78
      },
      userList: [
        { id: 1, name: 'Ahmad Sutisna', email: 'ahmad@opd.example.com', position: 'Staff IT', role: 'user', status: 'active' },
        { id: 2, name: 'Siti Rahayu', email: 'siti@opd.example.com', position: 'Analis Data', role: 'user', status: 'active' },
        { id: 3, name: 'Budi Santoso', email: 'budi@opd.example.com', position: 'Staff', role: 'user', status: 'inactive' },
        { id: 4, name: 'Dewi Anggraini', email: 'dewi@opd.example.com', position: 'Admin OPD', role: 'admin_opd', status: 'active' }
      ],
      recentDocuments: [
        { id: 1, title: 'Laporan Keuangan OPD 2025', author: 'Bendahara OPD', date: '2 jam lalu' },
        { id: 2, title: 'Proposal Pengembangan Sistem', author: 'Tim IT', date: '5 jam lalu' },
        { id: 3, title: 'Dokumen Rapat Bulanan', author: 'Sekretaris OPD', date: '1 hari lalu' }
      ],
      recentActivities: [
        { id: 1, icon: 'fas fa-user-plus', description: 'Pengguna baru terdaftar: Rina Wijaya', time: '10 menit lalu' },
        { id: 2, icon: 'fas fa-file-upload', description: 'Dokumen baru diunggah: Proposal Kegiatan', time: '30 menit lalu' },
        { id: 3, icon: 'fas fa-comment', description: 'Diskusi baru dibuat: Pengembangan Aplikasi', time: '1 jam lalu' },
        { id: 4, icon: 'fas fa-download', description: 'Laporan Keuangan didownload 8 kali', time: '2 jam lalu' }
      ],
      searchQuery: '',
      filteredUsers: [],
      showUserModal: false,
      isEditing: false,
      currentUser: {
        id: null,
        name: '',
        email: '',
        position: '',
        role: 'user',
        status: 'active'
      }
    }
  },
  mounted() {
    this.filteredUsers = [...this.userList];
    this.fetchOpdData();
  },
  methods: {
    fetchOpdData() {
      // Method untuk mengambil data OPD dari API
      console.log('Mengambil data admin OPD...');
      // Implementasi API call akan ditambahkan di sini
    },
    filterUsers() {
      if (!this.searchQuery) {
        this.filteredUsers = [...this.userList];
        return;
      }
      
      const query = this.searchQuery.toLowerCase();
      this.filteredUsers = this.userList.filter(user => 
        user.name.toLowerCase().includes(query) || 
        user.email.toLowerCase().includes(query) ||
        user.position.toLowerCase().includes(query)
      );
    },
    showAddUserModal() {
      this.isEditing = false;
      this.currentUser = {
        id: null,
        name: '',
        email: '',
        position: '',
        role: 'user',
        status: 'active'
      };
      this.showUserModal = true;
    },
    editUser(user) {
      this.isEditing = true;
      this.currentUser = { ...user };
      this.showUserModal = true;
    },
    saveUser() {
      if (this.isEditing) {
        // Update user yang ada
        const index = this.userList.findIndex(u => u.id === this.currentUser.id);
        if (index !== -1) {
          this.userList.splice(index, 1, { ...this.currentUser });
        }
      } else {
        // Tambah user baru
        const newId = Math.max(...this.userList.map(u => u.id)) + 1;
        this.userList.push({ ...this.currentUser, id: newId });
      }
      
      this.closeModal();
      this.filterUsers(); // Refresh filtered list
    },
    deleteUser(user) {
      if (user.role === 'admin_opd') {
        alert('Tidak dapat menghapus Admin OPD');
        return;
      }
      
      if (confirm(`Apakah Anda yakin ingin menghapus ${user.name}?`)) {
        this.userList = this.userList.filter(u => u.id !== user.id);
        this.filterUsers(); // Refresh filtered list
      }
    },
    closeModal() {
      this.showUserModal = false;
    },
    showUploadModal() {
      // Implementasi modal upload dokumen
      alert('Fitur upload dokumen akan diimplementasikan di sini');
    },
    downloadDocument(doc) {
      // Implementasi download dokumen
      console.log('Download dokumen:', doc.title);
    },
    viewDocument(doc) {
      // Implementasi view dokumen
      console.log('Lihat dokumen:', doc.title);
    }
  }
}
</script>

<style scoped>
.admin-opd-container {
  min-height: 100vh;
  background-color: #f5f7f9;
}

.admin-content {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.admin-header {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  margin-bottom: 20px;
}

.admin-header h1 {
  margin: 0;
  color: #2c3e50;
}

.admin-header p {
  margin: 5px 0 0;
  color: #7f8c8d;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.stat-icon {
  background: #27ae60;
  color: white;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  font-size: 20px;
}

.stat-info h3 {
  margin: 0;
  font-size: 24px;
  color: #2c3e50;
}

.stat-info p {
  margin: 5px 0 0;
  color: #7f8c8d;
}

.admin-panels {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.panel {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  overflow: hidden;
}

.panel-header {
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.panel-header h2 {
  margin: 0;
  font-size: 18px;
  color: #2c3e50;
}

.panel-content {
  padding: 20px;
}

.panel-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.table-controls {
  margin-bottom: 15px;
  display: flex;
  justify-content: flex-end;
}

.search-box {
  position: relative;
  width: 250px;
}

.search-box i {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #7f8c8d;
}

.search-box input {
  width: 100%;
  padding: 8px 15px 8px 35px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th,
.data-table td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.data-table th {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #2c3e50;
}

.badge {
  background: #e3f2fd;
  color: #1976d2;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.status {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.status.active {
  background: #e8f5e9;
  color: #2e7d32;
}

.status.inactive {
  background: #ffebee;
  color: #c62828;
}

.btn-primary {
  background: #27ae60;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
}

.btn-secondary {
  background: #95a5a6;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  margin-right: 10px;
}

.btn-icon {
  background: transparent;
  border: none;
  color: #7f8c8d;
  cursor: pointer;
  padding: 5px;
  margin: 0 2px;
}

.btn-icon:hover {
  color: #27ae60;
}

.btn-icon:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-icon:disabled:hover {
  color: #7f8c8d;
}

.btn-danger:hover {
  color: #e74c3c;
}

.document-list,
.activity-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.document-list li,
.activity-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}

.document-list li:last-child,
.activity-list li:last-child {
  border-bottom: none;
}

.doc-info h4 {
  margin: 0 0 5px;
  font-size: 14px;
  color: #2c3e50;
}

.doc-info p {
  margin: 0;
  font-size: 12px;
  color: #7f8c8d;
}

.activity-list li {
  display: flex;
  align-items: flex-start;
}

.activity-icon {
  background: #f5f7f9;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 10px;
  color: #27ae60;
}

.activity-info {
  flex: 1;
}

.activity-info p {
  margin: 0 0 5px;
  font-size: 14px;
  color: #2c3e50;
}

.activity-time {
  font-size: 12px;
  color: #7f8c8d;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  border-radius: 8px;
  width: 500px;
  max-width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  margin: 0;
}

.btn-close {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #7f8c8d;
}

.modal-body {
  padding: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #2c3e50;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}

@media (max-width: 768px) {
  .panel-row {
    grid-template-columns: 1fr;
  }
  
  .stats-cards {
    grid-template-columns: 1fr;
  }
  
  .data-table {
    display: block;
    overflow-x: auto;
  }
  
  .modal {
    width: 95%;
  }
}
</style>
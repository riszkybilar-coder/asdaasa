<template>
  <div class="user-general-container">
    <NavBar />
    
    <div class="user-content">
      <div class="user-header">
        <h1>Dashboard Pengguna</h1>
        <p>Selamat datang, {{ user.name }}. Akses terbatas untuk pengguna umum.</p>
        <div class="user-badges">
          <span class="badge badge-user">User General</span>
          <span class="badge badge-access">Akses Terbatas</span>
        </div>
      </div>

      <!-- Quick Stats untuk User -->
      <div class="stats-cards">
        <div class="stat-card">
          <div class="stat-icon">
            <i class="fas fa-file-alt"></i>
          </div>
          <div class="stat-info">
            <h3>{{ userStats.total_documents }}</h3>
            <p>Dokumen Diakses</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">
            <i class="fas fa-comments"></i>
          </div>
          <div class="stat-info">
            <h3>{{ userStats.total_comments }}</h3>
            <p>Komentar</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">
            <i class="fas fa-download"></i>
          </div>
          <div class="stat-info">
            <h3>{{ userStats.total_downloads }}</h3>
            <p>Download</p>
          </div>
        </div>
      </div>

      <!-- Quick Actions untuk User -->
      <div class="quick-actions">
        <h2>Akses Cepat</h2>
        <div class="action-buttons">
          <router-link to="/documents" class="action-btn">
            <i class="fas fa-search"></i>
            <span>Cari Dokumen</span>
          </router-link>
          <router-link to="/articles" class="action-btn">
            <i class="fas fa-newspaper"></i>
            <span>Baca Artikel</span>
          </router-link>
          <router-link to="/discussion" class="action-btn">
            <i class="fas fa-comments"></i>
            <span>Forum Diskusi</span>
          </router-link>
          <router-link to="/profile" class="action-btn">
            <i class="fas fa-user-cog"></i>
            <span>Edit Profil</span>
          </router-link>
        </div>
      </div>

      <!-- Dokumen Terbaru -->
      <div class="panel">
        <div class="panel-header">
          <h2>Dokumen Terbaru</h2>
          <router-link to="/documents" class="btn-primary">
            <i class="fas fa-eye"></i> Lihat Semua
          </router-link>
        </div>
        <div class="panel-content">
          <div class="document-grid">
            <div v-for="doc in recentDocuments" :key="doc.id" class="document-card">
              <div class="doc-icon">
                <i class="fas fa-file-pdf"></i>
              </div>
              <div class="doc-info">
                <h4>{{ doc.title }}</h4>
                <p class="doc-description">{{ doc.description }}</p>
                <div class="doc-meta">
                  <span><i class="fas fa-building"></i> {{ doc.opd }}</span>
                  <span><i class="fas fa-calendar"></i> {{ doc.date }}</span>
                </div>
              </div>
              <div class="doc-actions">
                <button class="btn-icon" title="Lihat Detail" @click="viewDocument(doc)">
                  <i class="fas fa-eye"></i>
                </button>
                <button class="btn-icon" title="Download" @click="downloadDocument(doc)">
                  <i class="fas fa-download"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Aktivitas Terbaru User -->
      <div class="panel">
        <div class="panel-header">
          <h2>Aktivitas Terkini Anda</h2>
        </div>
        <div class="panel-content">
          <ul class="activity-list">
            <li v-for="activity in userActivities" :key="activity.id">
              <div class="activity-icon" :class="activity.type">
                <i :class="activity.icon"></i>
              </div>
              <div class="activity-info">
                <p>{{ activity.description }}</p>
                <div class="activity-meta">
                  <span class="activity-time">{{ activity.time }}</span>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'

export default {
  name: 'ViewUser',
  components: {
    NavBar
  },
  data() {
    return {
      user: {
        name: 'User General',
        role: 'user',
        opd: 'Dinas Pendidikan'
      },
      userStats: {
        total_documents: 24,
        total_comments: 8,
        total_downloads: 15
      },
      recentDocuments: [
        {
          id: 1,
          title: 'Laporan Keuangan Triwulan IV 2024',
          description: 'Laporan keuangan dinas pendidikan triwulan terakhir',
          opd: 'Dinas Pendidikan',
          date: '15 Jan 2025',
          type: 'pdf'
        },
        {
          id: 2,
          title: 'Pedoman Pembelajaran Digital',
          description: 'Panduan penggunaan platform digital untuk pembelajaran',
          opd: 'Dinas Pendidikan',
          date: '12 Jan 2025',
          type: 'pdf'
        },
        {
          id: 3,
          title: 'Statistik Pendidikan Kabupaten',
          description: 'Data statistik pendidikan tahun 2024',
          opd: 'Dinas Pendidikan',
          date: '10 Jan 2025',
          type: 'xlsx'
        }
      ],
      userActivities: [
        {
          id: 1,
          icon: 'fas fa-download',
          type: 'download',
          description: 'Mendownload "Laporan Keuangan Triwulan IV 2024"',
          time: '2 jam lalu'
        },
        {
          id: 2,
          icon: 'fas fa-comment',
          type: 'comment',
          description: 'Berkomentar pada artikel "Digitalisasi Pendidikan"',
          time: '1 hari lalu'
        },
        {
          id: 3,
          icon: 'fas fa-search',
          type: 'search',
          description: 'Mencari dokumen tentang "kurikulum 2024"',
          time: '2 hari lalu'
        }
      ]
    }
  },
  mounted() {
    this.fetchUserData();
  },
  methods: {
    fetchUserData() {
      // Fetch data user dari API
      console.log('Mengambil data user general...');
    },
    viewDocument(doc) {
      this.$router.push(`/documents/${doc.id}`);
    },
    downloadDocument(doc) {
      console.log('Downloading document:', doc.title);
      // Implementasi download logic
    }
  }
}
</script>

<style scoped>
.user-general-container {
  min-height: 100vh;
  background-color: #f5f7f9;
}

.user-content {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.user-header {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  margin-bottom: 20px;
}

.badge-user {
  background: #27ae60;
  color: white;
}

.badge-access {
  background: #f39c12;
  color: white;
}

.document-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 15px;
}

.document-card {
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 15px;
  display: flex;
  align-items: flex-start;
  gap: 15px;
}

.doc-icon {
  font-size: 24px;
  color: #e74c3c;
  padding: 10px;
  background: #ffeaea;
  border-radius: 6px;
}

.doc-info {
  flex: 1;
}

.doc-info h4 {
  margin: 0 0 8px;
  color: #2c3e50;
  font-size: 16px;
}

.doc-description {
  margin: 0 0 10px;
  color: #7f8c8d;
  font-size: 14px;
  line-height: 1.4;
}

.doc-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: #95a5a6;
}

.doc-meta i {
  margin-right: 4px;
}

.doc-actions {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

/* Responsive Design */
@media (max-width: 768px) {
  .document-grid {
    grid-template-columns: 1fr;
  }
  
  .document-card {
    flex-direction: column;
  }
  
  .doc-actions {
    flex-direction: row;
    justify-content: flex-end;
    width: 100%;
    margin-top: 10px;
  }
}
</style>
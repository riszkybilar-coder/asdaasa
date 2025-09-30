<template>
  <div class="container py-5">
    <h2 class="mb-4">Dokumen Ilmiah</h2>
    
    <!-- Upload Section -->
    <div class="card mb-4">
      <div class="card-header bg-primary text-white">
        <h5 class="mb-0">Unggah Dokumen Baru</h5>
      </div>
      <div class="card-body">
        <form @submit.prevent="uploadDocument">
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Judul Dokumen</label>
              <input type="text" class="form-control" v-model="newDocument.title" required>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Kategori</label>
              <select class="form-select" v-model="newDocument.category" required>
                <option value="">Pilih Kategori</option>
                <option v-for="category in categories" :key="category">{{ category }}</option>
              </select>
            </div>
          </div>
          
          <div class="mb-3">
            <label class="form-label">Deskripsi</label>
            <textarea class="form-control" v-model="newDocument.description" rows="3"></textarea>
          </div>
          
          <div class="mb-3">
            <label class="form-label">Unggah File</label>
            <div class="input-group">
              <input 
                type="file" 
                class="form-control" 
                ref="fileInput"
                @change="handleFileUpload"
                accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png,.mp3,.mp4,.txt"
                required
              >
              <button 
                class="btn btn-outline-secondary" 
                type="button"
                @click="$refs.fileInput.click()"
              >
                <i class="fas fa-paperclip"></i> Pilih File
              </button>
            </div>
            <div class="form-text">
              Format yang didukung: PDF, DOC, DOCX, PPT, PPTX, JPG, PNG, MP3, MP4, TXT
            </div>
            
            <!-- File Preview -->
            <div v-if="newDocument.file" class="mt-3 p-3 border rounded">
              <div class="d-flex align-items-center">
                <i :class="fileIcon" class="fa-2x me-3 text-primary"></i>
                <div class="flex-grow-1">
                  <h6 class="mb-1">{{ newDocument.file.name }}</h6>
                  <small class="text-muted">
                    {{ formatFileSize(newDocument.file.size) }} • 
                    {{ newDocument.file.type }}
                  </small>
                </div>
                <button 
                  type="button" 
                  class="btn btn-sm btn-danger"
                  @click="removeFile"
                >
                  <i class="fas fa-times"></i>
                </button>
              </div>
            </div>
          </div>
          
          <button 
            type="submit" 
            class="btn btn-primary"
            :disabled="!newDocument.file || !newDocument.title"
          >
            <i class="fas fa-upload"></i> Unggah Dokumen
          </button>
        </form>
      </div>
    </div>
    
    <!-- Search and Filter -->
    <div class="row mb-4">
      <div class="col-md-6 mb-2">
        <div class="input-group">
          <input 
            type="text" 
            class="form-control" 
            placeholder="Cari dokumen..." 
            v-model="searchQuery"
          >
          <button class="btn btn-outline-primary" type="button">
            <i class="fas fa-search"></i>
          </button>
        </div>
      </div>
      <div class="col-md-3 mb-2">
        <select class="form-select" v-model="filterCategory">
          <option value="">Semua Kategori</option>
          <option v-for="category in categories" :key="category">{{ category }}</option>
        </select>
      </div>
      <div class="col-md-3 mb-2">
        <select class="form-select" v-model="filterType">
          <option value="">Semua Tipe</option>
          <option v-for="type in fileTypes" :key="type">{{ type }}</option>
        </select>
      </div>
    </div>

    <!-- Documents List -->
    <div class="row">
      <div 
        class="col-md-6 col-lg-4 mb-4" 
        v-for="document in filteredDocuments" 
        :key="document.id"
      >
        <div class="card h-100 document-card">
          <div class="card-body">
            <div class="d-flex align-items-start mb-3">
              <i :class="getFileIcon(document.type)" class="fa-2x me-3 text-primary"></i>
              <div>
                <h5 class="card-title">{{ document.title }}</h5>
                <h6 class="card-subtitle mb-2 text-muted">{{ document.author }}</h6>
              </div>
            </div>
            
            <p class="card-text text-truncate">{{ document.description }}</p>
            
            <div class="mb-3">
              <span class="badge bg-secondary me-1">{{ document.category }}</span>
              <span class="badge bg-info">{{ document.type }}</span>
            </div>
            
            <div class="d-flex justify-content-between align-items-center">
              <small class="text-muted">{{ formatDate(document.date) }}</small>
              <small class="text-muted">{{ formatFileSize(document.size) }}</small>
            </div>
          </div>
          
          <div class="card-footer bg-transparent">
            <div class="d-flex justify-content-between">
              <button 
                class="btn btn-sm btn-outline-primary"
                @click="downloadDocument(document)"
              >
                <i class="fas fa-download"></i> Download
              </button>
              
              <button 
                class="btn btn-sm btn-outline-secondary"
                @click="previewDocument(document)"
                v-if="isPreviewable(document.type)"
              >
                <i class="fas fa-eye"></i> Preview
              </button>
              
              <div class="d-flex align-items-center">
                <small class="text-muted me-2">
                  <i class="fas fa-download"></i> {{ document.downloads }}
                </small>
                <small class="text-muted">
                  <i class="fas fa-eye"></i> {{ document.views }}
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredDocuments.length === 0" class="text-center py-5">
      <i class="fas fa-folder-open fa-3x text-muted mb-3"></i>
      <h4 class="text-muted">Tidak ada dokumen ditemukan</h4>
      <p class="text-muted">Coba ubah filter pencarian atau unggah dokumen baru</p>
    </div>

    <!-- Pagination -->
    <nav aria-label="Page navigation" class="mt-4">
      <ul class="pagination justify-content-center">
        <li class="page-item disabled"><a class="page-link" href="#">Sebelumnya</a></li>
        <li class="page-item active"><a class="page-link" href="#">1</a></li>
        <li class="page-item"><a class="page-link" href="#">2</a></li>
        <li class="page-item"><a class="page-link" href="#">3</a></li>
        <li class="page-item"><a class="page-link" href="#">Selanjutnya</a></li>
      </ul>
    </nav>
  </div>
</template>

<script>
export default {
  name: 'Documents',
  data() {
    return {
      searchQuery: '',
      filterCategory: '',
      filterType: '',
      categories: ['Fisika', 'Kimia', 'Biologi', 'Matematika', 'Teknologi', 'Lingkungan', 'Kedokteran'],
      fileTypes: ['PDF', 'DOC', 'DOCX', 'PPT', 'PPTX', 'JPG', 'PNG', 'MP3', 'MP4', 'TXT'],
      newDocument: {
        title: '',
        category: '',
        description: '',
        file: null
      },
      documents: [
        {
          id: 1,
          title: 'Studi tentang Superkonduktor Suhu Tinggi',
          author: 'Dr. Ahmad Santoso, M.Sc.',
          description: 'Penelitian tentang material superkonduktor yang bekerja pada suhu relatif tinggi dan aplikasinya dalam teknologi modern.',
          date: new Date('2023-03-10'),
          category: 'Fisika',
          type: 'PDF',
          size: 2457600,
          downloads: 42,
          views: 156
        },
        {
          id: 2,
          title: 'Sintesis Nanopartikel untuk Aplikasi Medis',
          author: 'Prof. Sri Rahayu, Ph.D.',
          description: 'Metode baru sintesis nanopartikel untuk targeted drug delivery system dalam pengobatan kanker.',
          date: new Date('2023-03-05'),
          category: 'Kimia',
          type: 'DOCX',
          size: 1843200,
          downloads: 31,
          views: 89
        },
        {
          id: 3,
          title: 'Presentasi Teknologi Energi Terbarukan',
          author: 'Tim Riset Energi',
          description: 'Presentasi tentang perkembangan terbaru teknologi energi surya dan angin serta implementasinya.',
          date: new Date('2023-02-28'),
          category: 'Teknologi',
          type: 'PPTX',
          size: 3670016,
          downloads: 28,
          views: 74
        },
        {
          id: 4,
          title: 'Gambar Struktur DNA',
          author: 'Lab Biologi Molekuler',
          description: 'Gambar high-resolution struktur DNA double helix hasil pemindaian mikroskop elektron.',
          date: new Date('2023-02-25'),
          category: 'Biologi',
          type: 'JPG',
          size: 1572864,
          downloads: 56,
          views: 203
        },
        {
          id: 5,
          title: 'Audio Penjelasan Teori Relativitas',
          author: 'Dr. Budi Fisika',
          description: 'Rekaman audio penjelasan sederhana tentang teori relativitas Einstein untuk pemula.',
          date: new Date('2023-02-20'),
          category: 'Fisika',
          type: 'MP3',
          size: 10485760,
          downloads: 67,
          views: 189
        }
      ]
    }
  },
  computed: {
    filteredDocuments() {
      let filtered = this.documents;
      
      // Filter berdasarkan pencarian
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        filtered = filtered.filter(doc => 
          doc.title.toLowerCase().includes(query) || 
          doc.author.toLowerCase().includes(query) ||
          doc.description.toLowerCase().includes(query)
        );
      }
      
      // Filter berdasarkan kategori
      if (this.filterCategory) {
        filtered = filtered.filter(doc => doc.category === this.filterCategory);
      }
      
      // Filter berdasarkan tipe file
      if (this.filterType) {
        filtered = filtered.filter(doc => doc.type === this.filterType);
      }
      
      return filtered;
    },
    fileIcon() {
      if (!this.newDocument.file) return 'fas fa-file';
      const type = this.newDocument.file.type;
      
      if (type.includes('pdf')) return 'fas fa-file-pdf';
      if (type.includes('word')) return 'fas fa-file-word';
      if (type.includes('powerpoint') || type.includes('presentation')) return 'fas fa-file-powerpoint';
      if (type.includes('image')) return 'fas fa-file-image';
      if (type.includes('audio')) return 'fas fa-file-audio';
      if (type.includes('video')) return 'fas fa-file-video';
      if (type.includes('text')) return 'fas fa-file-alt';
      
      return 'fas fa-file';
    }
  },
  methods: {
    handleFileUpload(event) {
      const file = event.target.files[0];
      if (file) {
        this.newDocument.file = file;
      }
    },
    
    removeFile() {
      this.newDocument.file = null;
      this.$refs.fileInput.value = null;
    },
    
    uploadDocument() {
      if (!this.newDocument.file || !this.newDocument.title) return;
      
      const fileType = this.getFileType(this.newDocument.file.type);
      
      const newDoc = {
        id: Date.now(),
        title: this.newDocument.title,
        author: 'Anda', // Nanti diganti dengan data user
        description: this.newDocument.description,
        date: new Date(),
        category: this.newDocument.category,
        type: fileType,
        size: this.newDocument.file.size,
        downloads: 0,
        views: 0
      };
      
      this.documents.unshift(newDoc);
      
      // Reset form
      this.newDocument = {
        title: '',
        category: '',
        description: '',
        file: null
      };
      this.removeFile();
      
      alert('Dokumen berhasil diunggah!');
    },
    
    downloadDocument(document) {
      alert(`Mengunduh: ${document.title}\n\nIni adalah simulasi unduhan.`);
      document.downloads++;
    },
    
    previewDocument(document) {
      alert(`Membuka preview: ${document.title}\n\nIni adalah simulasi preview.`);
      document.views++;
    },
    
    isPreviewable(type) {
      return ['PDF', 'JPG', 'PNG', 'TXT'].includes(type);
    },
    
    getFileIcon(type) {
      const icons = {
        'PDF': 'fas fa-file-pdf',
        'DOC': 'fas fa-file-word',
        'DOCX': 'fas fa-file-word',
        'PPT': 'fas fa-file-powerpoint',
        'PPTX': 'fas fa-file-powerpoint',
        'JPG': 'fas fa-file-image',
        'PNG': 'fas fa-file-image',
        'MP3': 'fas fa-file-audio',
        'MP4': 'fas fa-file-video',
        'TXT': 'fas fa-file-alt'
      };
      return icons[type] || 'fas fa-file';
    },
    
    getFileType(mimeType) {
      const types = {
        'application/pdf': 'PDF',
        'application/msword': 'DOC',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
        'application/vnd.ms-powerpoint': 'PPT',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'PPTX',
        'image/jpeg': 'JPG',
        'image/png': 'PNG',
        'audio/mpeg': 'MP3',
        'video/mp4': 'MP4',
        'text/plain': 'TXT'
      };
      return types[mimeType] || 'FILE';
    },
    
    formatDate(date) {
      return new Date(date).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    },
    
    formatFileSize(bytes) {
      if (bytes === 0) return '0 Bytes';
      const k = 1024;
      const sizes = ['Bytes', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
  }
}
</script>

<style scoped>
.document-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.document-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.card-footer {
  border-top: 1px solid rgba(0,0,0,0.1);
}

.badge {
  font-size: 0.75em;
}

.form-text {
  font-size: 0.875em;
}
</style>
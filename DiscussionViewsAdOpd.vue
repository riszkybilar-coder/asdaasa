<template>
  <div class="container py-5">
    <h2 class="mb-4">Forum Diskusi Ilmu Pengetahuan</h2>
    
    <!-- Admin Panel -->
    <div v-if="currentUser.role === 'admin'" class="card mb-4 border-warning">
      <div class="card-header bg-warning text-dark">
        <h5 class="mb-0"><i class="fas fa-crown me-2"></i>Panel Admin</h5>
      </div>
      <div class="card-body">
        <div class="row">
          <div class="col-md-3">
            <div class="card text-center">
              <div class="card-body">
                <h3 class="text-primary">{{ statistics.totalTopics }}</h3>
                <p class="mb-0">Total Diskusi</p>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card text-center">
              <div class="card-body">
                <h3 class="text-success">{{ statistics.totalComments }}</h3>
                <p class="mb-0">Total Komentar</p>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card text-center">
              <div class="card-body">
                <h3 class="text-info">{{ statistics.totalUsers }}</h3>
                <p class="mb-0">Pengguna</p>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card text-center">
              <div class="card-body">
                <h3 class="text-danger">{{ reportedContent.length }}</h3>
                <p class="mb-0">Konten Dilaporkan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Form Diskusi -->
    <div class="card mb-5">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">Mulai Diskusi Baru</h5>
        <span v-if="currentUser.role === 'admin'" class="badge bg-danger">
          <i class="fas fa-crown me-1"></i>ADMIN
        </span>
      </div>
      <div class="card-body">
        <div class="mb-3">
          <label for="topic" class="form-label">Judul Diskusi</label>
          <input 
            type="text" 
            class="form-control" 
            id="topic" 
            v-model="newTopic.title" 
            placeholder="Masukkan judul diskusi"
            required
          >
        </div>
        <div class="mb-3">
          <label for="content" class="form-label">Isi Diskusi</label>
          <div class="input-group">
            <textarea 
              class="form-control" 
              id="content" 
              rows="4" 
              v-model="newTopic.content" 
              placeholder="Tulis isi diskusi di sini..."
              @keypress.enter.prevent="submitDiscussion"
              required
            ></textarea>
          </div>
          <div class="mt-2">
            <small class="text-muted">Tekan Enter untuk mengirim, Shift+Enter untuk baris baru</small>
          </div>
        </div>
        
        <!-- Unggah Gambar -->
        <div class="mb-3">
          <label class="form-label">Lampirkan Gambar (opsional)</label>
          <div class="d-flex align-items-center">
            <input 
              type="file" 
              ref="fileInput"
              class="form-control" 
              accept="image/*" 
              @change="handleImageUpload"
              style="display: none"
            >
            <button 
              class="btn btn-outline-secondary me-2" 
              @click.prevent="$refs.fileInput.click()"
            >
              <i class="fas fa-image"></i> Pilih Gambar
            </button>
            <span v-if="newTopic.image" class="text-success">
              <i class="fas fa-check"></i> Gambar terpilih
            </span>
          </div>
          <div v-if="newTopic.image" class="mt-2">
            <img :src="newTopic.imagePreview" class="img-thumbnail" style="max-height: 100px">
            <button 
              class="btn btn-sm btn-danger ms-2" 
              @click="removeImage"
            >
              <i class="fas fa-times"></i>
            </button>
          </div>
        </div>
        
        <!-- Kategori -->
        <div class="mb-3">
          <label class="form-label">Kategori</label>
          <select class="form-select" v-model="newTopic.category">
            <option value="">Pilih Kategori</option>
            <option v-for="category in categories" :key="category">{{ category }}</option>
          </select>
        </div>
        
        <!-- Tag -->
        <div class="mb-3">
          <label class="form-label">Tag (pisahkan dengan koma)</label>
          <input 
            type="text" 
            class="form-control" 
            v-model="newTopic.tagsInput" 
            placeholder="contoh: fisika, astronomi, penelitian"
          >
        </div>
        
        <!-- Pinned Option untuk Admin -->
        <div v-if="currentUser.role === 'admin'" class="mb-3 form-check">
          <input 
            type="checkbox" 
            class="form-check-input" 
            id="pinnedTopic" 
            v-model="newTopic.isPinned"
          >
          <label class="form-check-label" for="pinnedTopic">
            <i class="fas fa-thumbtack text-warning me-1"></i> 
            Sematkan diskusi ini (akan muncul di atas)
          </label>
        </div>

        <!-- Lock Option untuk Admin -->
        <div v-if="currentUser.role === 'admin'" class="mb-3 form-check">
          <input 
            type="checkbox" 
            class="form-check-input" 
            id="lockedTopic" 
            v-model="newTopic.isLocked"
          >
          <label class="form-check-label" for="lockedTopic">
            <i class="fas fa-lock text-danger me-1"></i> 
            Kunci diskusi (tidak bisa dikomentari)
          </label>
        </div>
        
        <button 
          type="button" 
          class="btn btn-primary" 
          @click="submitDiscussion"
          :disabled="!newTopic.title || !newTopic.content"
        >
          <i class="fas fa-paper-plane"></i> Posting Diskusi
        </button>
      </div>
    </div>
    
    <!-- Daftar Diskusi -->
    <div class="mb-4">
      <div class="d-flex justify-content-between align-items-center">
        <h4>Topik Diskusi Terbaru</h4>
        <div class="btn-group">
          <button 
            class="btn btn-outline-secondary btn-sm"
            :class="{ 'active': viewMode === 'all' }"
            @click="viewMode = 'all'"
          >
            Semua
          </button>
          <button 
            v-if="currentUser.role === 'admin'"
            class="btn btn-outline-warning btn-sm"
            :class="{ 'active': viewMode === 'reported' }"
            @click="viewMode = 'reported'"
          >
            <i class="fas fa-flag me-1"></i> Dilaporkan
          </button>
        </div>
      </div>
      <div class="row mb-3">
        <div class="col-md-6">
          <div class="input-group">
            <input 
              type="text" 
              class="form-control" 
              placeholder="Cari topik diskusi..." 
              v-model="searchQuery"
            >
            <button class="btn btn-outline-secondary" type="button">
              <i class="fas fa-search"></i>
            </button>
          </div>
        </div>
        <div class="col-md-6">
          <select class="form-select" v-model="filterCategory">
            <option value="">Semua Kategori</option>
            <option v-for="category in categories" :key="category">{{ category }}</option>
          </select>
        </div>
      </div>
    </div>
    
    <!-- List Topik -->
    <div class="list-group">
      <!-- Pinned Topics -->
      <div 
        v-for="topic in pinnedTopics" 
        :key="topic.id"
        class="list-group-item list-group-item-warning"
      >
        <div class="d-flex w-100 justify-content-between align-items-start">
          <div class="flex-grow-1">
            <div class="d-flex align-items-center mb-2">
              <h5 class="mb-0 me-2">{{ topic.title }}</h5>
              <span class="badge bg-warning me-2">
                <i class="fas fa-thumbtack me-1"></i>Disematkan
              </span>
              <span v-if="topic.isLocked" class="badge bg-danger">
                <i class="fas fa-lock me-1"></i>Terkunci
              </span>
            </div>
            <p class="mb-1">{{ topic.content }}</p>
            
            <!-- Info Tambahan -->
            <div class="d-flex justify-content-between align-items-center mt-2">
              <div>
                <small class="text-muted">Oleh: {{ topic.author }}</small>
                <span v-if="topic.category" class="badge bg-secondary ms-2">{{ topic.category }}</span>
              </div>
              <div>
                <span class="badge bg-primary rounded-pill me-2">{{ getTotalComments(topic.id) }} komentar</span>
                <span class="badge bg-info rounded-pill me-2">{{ topic.views }} dilihat</span>
                <button class="btn btn-sm btn-outline-primary" @click="likeTopic(topic.id)">
                  <i class="fas fa-thumbs-up"></i> {{ topic.likes }}
                </button>
              </div>
            </div>
            
            <!-- Admin Actions -->
            <div v-if="currentUser.role === 'admin'" class="admin-actions mt-2 pt-2 border-top">
              <small class="text-muted me-3">Admin Actions:</small>
              <button 
                class="btn btn-sm btn-outline-success me-1"
                @click="togglePinTopic(topic.id)"
                :title="topic.isPinned ? 'Lepas sematan' : 'Sematkan'"
              >
                <i class="fas fa-thumbtack"></i>
              </button>
              <button 
                class="btn btn-sm btn-outline-warning me-1"
                @click="toggleLockTopic(topic.id)"
                :title="topic.isLocked ? 'Buka kunci' : 'Kunci diskusi'"
              >
                <i class="fas" :class="topic.isLocked ? 'fa-unlock' : 'fa-lock'"></i>
              </button>
              <button 
                class="btn btn-sm btn-outline-danger"
                @click="deleteTopic(topic.id)"
                title="Hapus diskusi"
              >
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Regular Topics -->
      <div 
        v-for="topic in filteredTopics" 
        :key="topic.id"
        class="list-group-item list-group-item-action"
        :class="{
          'border-danger': topic.reports && topic.reports.length > 0,
          'list-group-item-danger': topic.reports && topic.reports.length > 2
        }"
      >
        <div class="d-flex w-100 justify-content-between align-items-start">
          <div class="flex-grow-1">
            <div class="d-flex align-items-center mb-2">
              <h5 class="mb-0 me-2">{{ topic.title }}</h5>
              <span v-if="topic.reports && topic.reports.length > 0" class="badge bg-danger me-2">
                <i class="fas fa-flag me-1"></i>{{ topic.reports.length }} Laporan
              </span>
              <span v-if="topic.isLocked" class="badge bg-danger">
                <i class="fas fa-lock me-1"></i>Terkunci
              </span>
            </div>
            <p class="mb-1">{{ topic.content }}</p>
            
            <!-- Gambar -->
            <div v-if="topic.image" class="mb-2">
              <img :src="topic.image" class="img-thumbnail" style="max-height: 150px">
            </div>
            
            <!-- Info Tambahan -->
            <div class="d-flex justify-content-between align-items-center">
              <div>
                <small class="text-muted">Oleh: {{ topic.author }}</small>
                <span v-if="topic.category" class="badge bg-secondary ms-2">{{ topic.category }}</span>
              </div>
              <div>
                <span class="badge bg-primary rounded-pill me-2">{{ getTotalComments(topic.id) }} komentar</span>
                <span class="badge bg-info rounded-pill me-2">{{ topic.views }} dilihat</span>
                <button class="btn btn-sm btn-outline-primary" @click="likeTopic(topic.id)">
                  <i class="fas fa-thumbs-up"></i> {{ topic.likes }}
                </button>
              </div>
            </div>
            
            <!-- Tag -->
            <div v-if="topic.tags && topic.tags.length" class="mt-2">
              <span 
                v-for="tag in topic.tags" 
                :key="tag" 
                class="badge bg-light text-dark me-1"
              >
                #{{ tag }}
              </span>
            </div>

            <!-- Admin Actions -->
            <div v-if="currentUser.role === 'admin'" class="admin-actions mt-2 pt-2 border-top">
              <small class="text-muted me-3">Admin Actions:</small>
              <button 
                class="btn btn-sm btn-outline-success me-1"
                @click="togglePinTopic(topic.id)"
                :title="topic.isPinned ? 'Lepas sematan' : 'Sematkan'"
              >
                <i class="fas fa-thumbtack"></i>
              </button>
              <button 
                class="btn btn-sm btn-outline-warning me-1"
                @click="toggleLockTopic(topic.id)"
                :title="topic.isLocked ? 'Buka kunci' : 'Kunci diskusi'"
              >
                <i class="fas" :class="topic.isLocked ? 'fa-unlock' : 'fa-lock'"></i>
              </button>
              <button 
                class="btn btn-sm btn-outline-info me-1"
                @click="viewReports(topic)"
                :title="`Lihat ${topic.reports ? topic.reports.length : 0} laporan`"
                v-if="topic.reports && topic.reports.length > 0"
              >
                <i class="fas fa-flag"></i> {{ topic.reports.length }}
              </button>
              <button 
                class="btn btn-sm btn-outline-danger"
                @click="deleteTopic(topic.id)"
                title="Hapus diskusi"
              >
                <i class="fas fa-trash"></i>
              </button>
            </div>

            <!-- Fitur Diskusi Reddit-like -->
            <div class="mt-3">
              <!-- Tombol Aksi -->
              <div class="d-flex gap-2 mb-3 flex-wrap">
                <button 
                  class="btn btn-sm btn-outline-success" 
                  @click="toggleReplyForm(topic.id)"
                  :disabled="topic.isLocked"
                >
                  <i class="fas fa-reply"></i> Balas
                </button>
                <button 
                  class="btn btn-sm btn-outline-secondary" 
                  @click="toggleComments(topic.id)"
                >
                  <i class="fas fa-comments"></i> 
                  {{ getTotalComments(topic.id) }} Komentar
                </button>
                <button 
                  class="btn btn-sm btn-outline-danger" 
                  @click="toggleSaveTopic(topic.id)"
                  :class="{ 'btn-danger': isTopicSaved(topic.id) }"
                >
                  <i class="fas fa-bookmark"></i> 
                  {{ isTopicSaved(topic.id) ? 'Disimpan' : 'Simpan' }}
                </button>
                <button 
                  class="btn btn-sm btn-outline-warning" 
                  @click="shareTopic(topic)"
                >
                  <i class="fas fa-share"></i> Bagikan
                </button>
                <button 
                  v-if="currentUser.role !== 'admin'"
                  class="btn btn-sm btn-outline-danger" 
                  @click="reportTopic(topic.id)"
                >
                  <i class="fas fa-flag"></i> Laporkan
                </button>
              </div>

              <!-- Komentar Section -->
              <div v-if="expandedTopics.includes(topic.id)" class="comments-section">
                <!-- Quick Comment Form -->
                <div class="quick-comment-form card mb-3">
                  <div class="card-body">
                    <div class="d-flex align-items-start">
                      <div class="user-avatar me-3">
                        <div class="avatar-circle bg-primary text-white">
                          {{ getInitials(currentUser.name) }}
                        </div>
                      </div>
                      <div class="flex-grow-1">
                        <textarea 
                          class="form-control mb-2" 
                          rows="2" 
                          v-model="quickReplyContents[topic.id]" 
                          placeholder="Tambah komentar..."
                        ></textarea>
                        <div class="d-flex justify-content-end">
                          <button 
                            class="btn btn-sm btn-primary" 
                            @click="submitQuickComment(topic.id)"
                            :disabled="!quickReplyContents[topic.id]"
                          >
                            <i class="fas fa-paper-plane"></i> Komentar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- List Komentar -->
                <div class="comments-list">
                  <div 
                    v-for="comment in getComments(topic.id)" 
                    :key="comment.id" 
                    class="comment-item card mb-3"
                  >
                    <div class="card-body">
                      <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                          <strong class="me-2">{{ comment.author }}</strong>
                          <small class="text-muted">{{ formatRelativeTime(comment.date) }}</small>
                        </div>
                        <button 
                          v-if="currentUser.role === 'admin' || comment.author === currentUser.name"
                          class="btn btn-sm btn-outline-danger"
                          @click="deleteComment(comment.id)"
                        >
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                      <p class="mb-2">{{ comment.content }}</p>
                      <div class="comment-actions">
                        <button 
                          class="btn btn-sm btn-outline-primary me-2"
                          @click="likeComment(comment.id)"
                        >
                          <i class="fas fa-thumbs-up"></i> {{ comment.likes }}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Tidak ada komentar -->
                <div v-if="!getComments(topic.id).length" class="text-center text-muted py-3">
                  <p>Belum ada komentar. Jadilah yang pertama berkomentar!</p>
                </div>
              </div>

              <!-- Form Komentar Utama -->
              <div v-if="activeReplyForm === topic.id" class="reply-form mb-3">
                <div class="card">
                  <div class="card-body">
                    <textarea 
                      class="form-control mb-2" 
                      rows="3" 
                      v-model="replyContents[topic.id]" 
                      placeholder="Tulis komentar Anda..."
                    ></textarea>
                    <div class="d-flex justify-content-end">
                      <button 
                        class="btn btn-sm btn-secondary me-2" 
                        @click="cancelReply(topic.id)"
                      >
                        Batal
                      </button>
                      <button 
                        class="btn btn-sm btn-primary" 
                        @click="submitComment(topic.id)"
                        :disabled="!replyContents[topic.id]"
                      >
                        <i class="fas fa-paper-plane"></i> Kirim Komentar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Modal Laporan -->
    <div v-if="selectedTopicForReports" class="modal fade show d-block" style="background: rgba(0,0,0,0.5)">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Laporan untuk: {{ selectedTopicForReports.title }}</h5>
            <button type="button" class="btn-close" @click="selectedTopicForReports = null"></button>
          </div>
          <div class="modal-body">
            <div v-if="selectedTopicForReports.reports && selectedTopicForReports.reports.length">
              <div v-for="report in selectedTopicForReports.reports" :key="report.id" class="card mb-2">
                <div class="card-body">
                  <p class="mb-1"><strong>Alasan:</strong> {{ report.reason }}</p>
                  <p class="mb-1"><strong>Pelapor:</strong> {{ report.reporter }}</p>
                  <small class="text-muted">{{ formatDate(report.date) }}</small>
                </div>
              </div>
            </div>
            <div v-else class="text-center text-muted py-3">
              <p>Tidak ada laporan untuk diskusi ini.</p>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="selectedTopicForReports = null">Tutup</button>
            <button 
              type="button" 
              class="btn btn-danger" 
              @click="clearReports(selectedTopicForReports.id)"
            >
              Hapus Semua Laporan
            </button>
          </div>
        </div>
      </div>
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
  name: 'DiscussionAdmin',
  data() {
    return {
      viewMode: 'all',
      searchQuery: '',
      filterCategory: '',
      categories: ['Fisika', 'Kimia', 'Biologi', 'Astronomi', 'Teknologi', 'Matematika', 'Lingkungan'],
      newTopic: {
        title: '',
        content: '',
        category: '',
        tagsInput: '',
        image: null,
        imagePreview: null,
        isPinned: false,
        isLocked: false
      },
      // Data user saat ini (simulasi admin)
      currentUser: {
        id: 1,
        name: 'Admin Forum',
        role: 'admin' // 'admin' atau 'user'
      },
      selectedTopicForReports: null,
      // Statistics untuk admin panel
      statistics: {
        totalTopics: 0,
        totalComments: 0,
        totalUsers: 156
      },
      // State untuk fitur diskusi
      activeReplyForm: null,
      expandedTopics: [],
      savedTopics: [],
      likedComments: [],
      replyContents: {},
      quickReplyContents: {},
      
      // Data contoh dengan fitur admin
      topics: [
        {
          id: 1,
          title: 'Apakah kehidupan mungkin ada di planet lain?',
          content: 'Saya sedang meneliti tentang kemungkinan adanya kehidupan di exoplanet yang baru ditemukan.',
          author: 'Ahmad Riyadi',
          date: new Date(),
          replies: 24,
          views: 156,
          likes: 42,
          category: 'Astronomi',
          tags: ['astronomi', 'exoplanet', 'kehidupan'],
          image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
          isPinned: true,
          isLocked: false,
          reports: [
            {
              id: 1,
              reason: 'Konten tidak sesuai dengan fakta ilmiah',
              reporter: 'User123',
              date: new Date(Date.now() - 2 * 60 * 60 * 1000)
            }
          ]
        },
        {
          id: 2,
          title: 'Dampak penerapan energi terbarukan terhadap ekonomi',
          content: 'Bagaimana transisi ke energi terbarukan akan mempengaruhi ekonomi global?',
          author: 'Siti Nurhaliza',
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          replies: 18,
          views: 89,
          likes: 31,
          category: 'Teknologi',
          tags: ['energi', 'ekonomi', 'teknologi'],
          isPinned: false,
          isLocked: true,
          reports: [
            {
              id: 1,
              reason: 'Diskusi mengandung informasi menyesatkan',
              reporter: 'ScienceLover',
              date: new Date(Date.now() - 5 * 60 * 60 * 1000)
            }
          ]
        }
      ],
      // Data komentar
      comments: [
        {
          id: 101,
          topicId: 1,
          author: 'Budi Santoso',
          content: 'Menarik sekali penelitiannya!',
          date: new Date(Date.now() - 5 * 60 * 60 * 1000),
          likes: 8
        }
      ]
    }
  },
  computed: {
    pinnedTopics() {
      return this.topics.filter(topic => topic.isPinned)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
    },
    
    regularTopics() {
      return this.topics.filter(topic => !topic.isPinned)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
    },
    
    filteredTopics() {
      let filtered = this.regularTopics
      
      if (this.viewMode === 'reported') {
        filtered = filtered.filter(topic => topic.reports && topic.reports.length > 0)
      }
      
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(topic => 
          topic.title.toLowerCase().includes(query) || 
          topic.content.toLowerCase().includes(query) ||
          (topic.tags && topic.tags.some(tag => tag.toLowerCase().includes(query)))
        )
      }
      
      if (this.filterCategory) {
        filtered = filtered.filter(topic => topic.category === this.filterCategory)
      }
      
      return filtered
    },
    
    reportedContent() {
      const reportedTopics = this.topics.filter(topic => topic.reports && topic.reports.length > 0)
      const reportedComments = this.comments.filter(comment => comment.reports && comment.reports.length > 0)
      return [...reportedTopics, ...reportedComments]
    }
  },
  mounted() {
    this.updateStatistics()
  },
  methods: {
    updateStatistics() {
      this.statistics.totalTopics = this.topics.length
      this.statistics.totalComments = this.comments.length
    },
    
    // Methods untuk Admin
    deleteTopic(topicId) {
      if (confirm('Apakah Anda yakin ingin menghapus diskusi ini?')) {
        const topicIndex = this.topics.findIndex(topic => topic.id === topicId)
        if (topicIndex > -1) {
          const topicTitle = this.topics[topicIndex].title
          this.topics.splice(topicIndex, 1)
          this.comments = this.comments.filter(comment => comment.topicId !== topicId)
          alert(`Diskusi "${topicTitle}" berhasil dihapus!`)
          this.updateStatistics()
        }
      }
    },
    
    togglePinTopic(topicId) {
      const topic = this.topics.find(t => t.id === topicId)
      if (topic) {
        topic.isPinned = !topic.isPinned
        const action = topic.isPinned ? 'disematkan' : 'tidak disematkan'
        alert(`Diskusi "${topic.title}" ${action}`)
      }
    },
    
    toggleLockTopic(topicId) {
      const topic = this.topics.find(t => t.id === topicId)
      if (topic) {
        topic.isLocked = !topic.isLocked
        const action = topic.isLocked ? 'dikunci' : 'dibuka'
        alert(`Diskusi "${topic.title}" ${action}`)
      }
    },
    
    viewReports(topic) {
      this.selectedTopicForReports = topic
    },
    
    clearReports(topicId) {
      const topic = this.topics.find(t => t.id === topicId)
      if (topic) {
        topic.reports = []
        this.selectedTopicForReports = null
        alert('Semua laporan untuk diskusi ini telah dihapus.')
      }
    },
    
    reportTopic(topicId) {
      const reason = prompt('Mengapa Anda melaporkan diskusi ini?')
      if (reason) {
        const topic = this.topics.find(t => t.id === topicId)
        if (topic) {
          if (!topic.reports) {
            topic.reports = []
          }
          topic.reports.push({
            id: Date.now(),
            reason: reason,
            reporter: this.currentUser.name,
            date: new Date()
          })
          alert('Terima kasih telah melaporkan. Admin akan meninjau laporan Anda.')
        }
      }
    },
    
    // Methods untuk diskusi
    submitDiscussion() {
      if (!this.newTopic.title || !this.newTopic.content) return
      
      const tags = this.newTopic.tagsInput
        ? this.newTopic.tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag)
        : []
      
      const newTopic = {
        id: Date.now(),
        title: this.newTopic.title,
        content: this.newTopic.content,
        author: this.currentUser.name,
        date: new Date(),
        replies: 0,
        views: 0,
        likes: 0,
        category: this.newTopic.category,
        tags: tags,
        image: this.newTopic.image,
        isPinned: this.newTopic.isPinned && this.currentUser.role === 'admin',
        isLocked: this.newTopic.isLocked && this.currentUser.role === 'admin',
        reports: []
      }
      
      this.topics.unshift(newTopic)
      
      // Reset form
      this.newTopic = {
        title: '',
        content: '',
        category: '',
        tagsInput: '',
        image: null,
        imagePreview: null,
        isPinned: false,
        isLocked: false
      }
      
      this.updateStatistics()
      alert('Diskusi berhasil diposting!')
    },
    
    handleImageUpload(event) {
      const file = event.target.files[0]
      if (file && file.type.startsWith('image/')) {
        this.newTopic.image = URL.createObjectURL(file)
        this.newTopic.imagePreview = this.newTopic.image
      }
    },
    
    removeImage() {
      this.newTopic.image = null
      this.newTopic.imagePreview = null
      this.$refs.fileInput.value = null
    },
    
    likeTopic(topicId) {
      const topic = this.topics.find(t => t.id === topicId)
      if (topic) {
        topic.likes++
      }
    },
    
    formatDate(date) {
      return new Date(date).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    },

    formatRelativeTime(date) {
      const now = new Date()
      const diffMs = now - new Date(date)
      const diffMins = Math.floor(diffMs / 60000)
      const diffHours = Math.floor(diffMs / 3600000)
      const diffDays = Math.floor(diffMs / 86400000)

      if (diffMins < 1) return 'baru saja'
      if (diffMins < 60) return `${diffMins} menit lalu`
      if (diffHours < 24) return `${diffHours} jam lalu`
      if (diffDays < 7) return `${diffDays} hari lalu`
      return this.formatDate(date)
    },

    getTotalComments(topicId) {
      return this.comments.filter(comment => comment.topicId === topicId).length
    },

    getComments(topicId) {
      return this.comments.filter(comment => comment.topicId === topicId)
    },

    toggleReplyForm(topicId) {
      const topic = this.topics.find(t => t.id === topicId)
      if (topic && topic.isLocked) {
        alert('Diskusi ini terkunci dan tidak dapat dikomentari.')
        return
      }
      
      this.activeReplyForm = this.activeReplyForm === topicId ? null : topicId
      if (this.activeReplyForm === topicId) {
        this.replyContents[topicId] = ''
      }
    },

    cancelReply(topicId) {
      this.activeReplyForm = null
      this.replyContents[topicId] = ''
    },

    submitComment(topicId) {
      if (!this.replyContents[topicId]) return

      const newComment = {
        id: Date.now(),
        topicId: topicId,
        author: this.currentUser.name,
        content: this.replyContents[topicId],
        date: new Date(),
        likes: 0
      }

      this.comments.push(newComment)
      this.activeReplyForm = null
      this.replyContents[topicId] = ''
      this.updateStatistics()
    },

    submitQuickComment(topicId) {
      if (!this.quickReplyContents[topicId]) return

      const newComment = {
        id: Date.now(),
        topicId: topicId,
        author: this.currentUser.name,
        content: this.quickReplyContents[topicId],
        date: new Date(),
        likes: 0
      }

      this.comments.push(newComment)
      this.quickReplyContents[topicId] = ''
      this.updateStatistics()
    },

    toggleComments(topicId) {
      const index = this.expandedTopics.indexOf(topicId)
      if (index > -1) {
        this.expandedTopics.splice(index, 1)
      } else {
        this.expandedTopics.push(topicId)
      }
    },

    likeComment(commentId) {
      const comment = this.comments.find(c => c.id === commentId)
      if (comment) {
        comment.likes++
      }
    },

    deleteComment(commentId) {
      if (confirm('Apakah Anda yakin ingin menghapus komentar ini?')) {
        const index = this.comments.findIndex(c => c.id === commentId)
        if (index > -1) {
          this.comments.splice(index, 1)
          this.updateStatistics()
        }
      }
    },

    toggleSaveTopic(topicId) {
      const index = this.savedTopics.indexOf(topicId)
      if (index > -1) {
        this.savedTopics.splice(index, 1)
      } else {
        this.savedTopics.push(topicId)
      }
    },

    isTopicSaved(topicId) {
      return this.savedTopics.includes(topicId)
    },

    shareTopic(topic) {
      const shareUrl = `${window.location.origin}?topic=${topic.id}`
      navigator.clipboard.writeText(shareUrl)
      alert('Link diskusi telah disalin ke clipboard!')
    },

    getInitials(name) {
      return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    }
  }
}
</script>

<style scoped>
.list-group-item {
  transition: all 0.3s ease;
}

.list-group-item:hover {
  background-color: #f8f9fa;
}

.list-group-item-warning {
  border-left: 4px solid #ffc107;
}

.admin-actions {
  background-color: #f8f9fa;
  border-radius: 4px;
  padding: 8px;
}

.badge {
  cursor: pointer;
}

.img-thumbnail {
  max-width: 100%;
  height: auto;
}

textarea {
  resize: vertical;
  min-height: 120px;
}

.comment-item {
  border-left: 3px solid #007bff;
}

.reply-form {
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.comment-actions {
  border-top: 1px solid #e9ecef;
  padding-top: 10px;
}

.avatar-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 14px;
}

.quick-comment-form {
  border: 2px dashed #dee2e6;
}

@media (max-width: 768px) {
  .admin-actions .btn {
    font-size: 0.7rem;
    padding: 0.2rem 0.4rem;
  }
}
</style>
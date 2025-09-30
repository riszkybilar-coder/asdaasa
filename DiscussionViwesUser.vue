<template>
  <div class="container py-5">
    <h2 class="mb-4">Forum Diskusi Ilmu Pengetahuan</h2>
    
    <!-- Form Diskusi -->
    <div class="card mb-5">
      <div class="card-header">
        <h5>Mulai Diskusi Baru</h5>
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
      <h4>Topik Diskusi Terbaru</h4>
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
      <div 
        class="list-group-item list-group-item-action" 
        v-for="topic in filteredTopics" 
        :key="topic.id"
      >
        <div class="d-flex w-100 justify-content-between">
          <h5 class="mb-1">{{ topic.title }}</h5>
          <small>{{ formatDate(topic.date) }}</small>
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

        <!-- Fitur Diskusi Reddit-like -->
        <div class="mt-3">
          <!-- Tombol Aksi -->
          <div class="d-flex gap-2 mb-3 flex-wrap">
            <button 
              class="btn btn-sm btn-outline-success" 
              @click="toggleReplyForm(topic.id)"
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
          </div>

          <!-- Form Komentar Utama -->
          <div v-if="activeReplyForm === topic.id" class="reply-form mb-3">
            <div class="card">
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
                      rows="3" 
                      v-model="replyContents[topic.id]" 
                      placeholder="Tulis komentar Anda..."
                      ref="commentTextarea"
                    ></textarea>
                    <div class="d-flex justify-content-between align-items-center">
                      <small class="text-muted">Membalas sebagai: {{ currentUser.name }}</small>
                      <div>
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

          <!-- Daftar Komentar -->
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

            <!-- Sorting Komentar -->
            <div class="comment-sorting mb-3">
              <small class="text-muted me-2">Urutkan berdasarkan:</small>
              <div class="btn-group btn-group-sm">
                <button 
                  class="btn btn-outline-secondary" 
                  :class="{ 'active': commentSorting[topic.id] === 'newest' }"
                  @click="setCommentSorting(topic.id, 'newest')"
                >
                  Terbaru
                </button>
                <button 
                  class="btn btn-outline-secondary" 
                  :class="{ 'active': commentSorting[topic.id] === 'popular' }"
                  @click="setCommentSorting(topic.id, 'popular')"
                >
                  Terpopuler
                </button>
                <button 
                  class="btn btn-outline-secondary" 
                  :class="{ 'active': commentSorting[topic.id] === 'oldest' }"
                  @click="setCommentSorting(topic.id, 'oldest')"
                >
                  Terlama
                </button>
              </div>
            </div>

            <!-- List Komentar -->
            <div class="comments-list">
              <div 
                v-for="comment in getSortedComments(topic.id)" 
                :key="comment.id" 
                class="comment-item card mb-3"
                :class="{ 'op-comment': comment.author === topic.author }"
              >
                <div class="card-body">
                  <div class="d-flex align-items-start">
                    <!-- User Avatar -->
                    <div class="user-avatar me-3">
                      <div class="avatar-circle" :class="getAvatarClass(comment.author)">
                        {{ getInitials(comment.author) }}
                      </div>
                    </div>
                    
                    <!-- Comment Content -->
                    <div class="flex-grow-1">
                      <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                          <strong class="me-2">{{ comment.author }}</strong>
                          <span v-if="comment.author === topic.author" class="badge bg-primary badge-sm">OP</span>
                          <small class="text-muted ms-2">{{ formatRelativeTime(comment.date) }}</small>
                        </div>
                        <div class="dropdown">
                          <button class="btn btn-sm btn-outline-secondary border-0" type="button" data-bs-toggle="dropdown">
                            <i class="fas fa-ellipsis-h"></i>
                          </button>
                          <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="#" @click="reportComment(comment)"><i class="fas fa-flag"></i> Laporkan</a></li>
                            <li v-if="comment.author === currentUser.name"><hr class="dropdown-divider"></li>
                            <li v-if="comment.author === currentUser.name"><a class="dropdown-item text-danger" href="#" @click="deleteComment(comment.id)"><i class="fas fa-trash"></i> Hapus</a></li>
                          </ul>
                        </div>
                      </div>
                      
                      <p class="mb-2 comment-content">{{ comment.content }}</p>
                      
                      <!-- Comment Actions -->
                      <div class="comment-actions d-flex align-items-center">
                        <button 
                          class="btn btn-sm btn-outline-primary me-2 d-flex align-items-center"
                          @click="likeComment(comment.id)"
                          :class="{ 'btn-primary': hasLikedComment(comment.id) }"
                        >
                          <i class="fas fa-thumbs-up me-1"></i> 
                          <span>{{ comment.likes }}</span>
                        </button>
                        <button 
                          class="btn btn-sm btn-outline-secondary me-2 d-flex align-items-center"
                          @click="toggleNestedReply(comment.id)"
                        >
                          <i class="fas fa-reply me-1"></i> Balas
                        </button>
                        <button 
                          class="btn btn-sm btn-outline-secondary"
                          @click="toggleCommentExpansion(comment.id)"
                        >
                          <i class="fas fa-expand-alt me-1"></i>
                          {{ isCommentExpanded(comment.id) ? 'Sembunyikan' : 'Lihat' }} Balasan 
                          ({{ getNestedReplies(comment.id).length }})
                        </button>
                      </div>

                      <!-- Form Balasan Bertingkat -->
                      <div v-if="activeNestedReply === comment.id" class="nested-reply-form mt-3">
                        <div class="d-flex align-items-start">
                          <div class="user-avatar me-3">
                            <div class="avatar-circle bg-primary text-white small-avatar">
                              {{ getInitials(currentUser.name) }}
                            </div>
                          </div>
                          <div class="flex-grow-1">
                            <textarea 
                              class="form-control mb-2" 
                              rows="2" 
                              v-model="nestedReplyContents[comment.id]" 
                              placeholder="Tulis balasan..."
                              ref="nestedReplyTextarea"
                            ></textarea>
                            <div class="d-flex gap-2">
                              <button 
                                class="btn btn-sm btn-primary" 
                                @click="submitNestedReply(comment)"
                                :disabled="!nestedReplyContents[comment.id]"
                              >
                                <i class="fas fa-paper-plane"></i> Kirim
                              </button>
                              <button 
                                class="btn btn-sm btn-secondary" 
                                @click="cancelNestedReply(comment.id)"
                              >
                                Batal
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      <!-- Balasan Bertingkat -->
                      <div v-if="isCommentExpanded(comment.id) && getNestedReplies(comment.id).length" class="nested-replies mt-3">
                        <div 
                          v-for="nestedReply in getNestedReplies(comment.id)" 
                          :key="nestedReply.id" 
                          class="nested-reply card bg-light mt-2"
                        >
                          <div class="card-body py-2">
                            <div class="d-flex align-items-start">
                              <div class="user-avatar me-2">
                                <div class="avatar-circle small-avatar" :class="getAvatarClass(nestedReply.author)">
                                  {{ getInitials(nestedReply.author) }}
                                </div>
                              </div>
                              <div class="flex-grow-1">
                                <div class="d-flex justify-content-between align-items-start">
                                  <div>
                                    <strong class="me-2">{{ nestedReply.author }}</strong>
                                    <span v-if="nestedReply.author === topic.author" class="badge bg-primary badge-sm">OP</span>
                                    <small class="text-muted ms-2">{{ formatRelativeTime(nestedReply.date) }}</small>
                                  </div>
                                  <button 
                                    class="btn btn-sm btn-outline-primary border-0" 
                                    @click="likeNestedReply(nestedReply.id)"
                                    :class="{ 'btn-primary': hasLikedNestedReply(nestedReply.id) }"
                                  >
                                    <i class="fas fa-thumbs-up"></i> {{ nestedReply.likes }}
                                  </button>
                                </div>
                                <p class="mb-0 mt-1">{{ nestedReply.content }}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Tidak ada komentar -->
            <div v-if="!getComments(topic.id).length" class="text-center text-muted py-5">
              <i class="fas fa-comments fa-3x mb-3"></i>
              <h5>Belum ada komentar</h5>
              <p>Jadilah yang pertama berkomentar pada diskusi ini!</p>
            </div>

            <!-- Load More Comments -->
            <div v-if="getComments(topic.id).length > 5" class="text-center mt-3">
              <button class="btn btn-outline-primary btn-sm" @click="loadMoreComments(topic.id)">
                <i class="fas fa-chevron-down"></i> Muat Lebih Banyak Komentar
              </button>
            </div>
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
  name: 'DiscussionViewsUser',
  data() {
    return {
      searchQuery: '',
      filterCategory: '',
      categories: ['Fisika', 'Kimia', 'Biologi', 'Astronomi', 'Teknologi', 'Matematika', 'Lingkungan'],
      newTopic: {
        title: '',
        content: '',
        category: '',
        tagsInput: '',
        image: null,
        imagePreview: null
      },
      // Data user saat ini (simulasi)
      currentUser: {
        id: 1,
        name: 'Pengguna Aktif'
      },
      // State untuk fitur diskusi
      activeReplyForm: null,
      activeNestedReply: null,
      expandedTopics: [],
      savedTopics: [],
      likedComments: [],
      likedNestedReplies: [],
      replyContents: {},
      quickReplyContents: {},
      nestedReplyContents: {},
      commentSorting: {},
      expandedComments: [],
      visibleCommentCounts: {},
      
      // Data contoh
      topics: [
        {
          id: 1,
          title: 'Apakah kehidupan mungkin ada di planet lain?',
          content: 'Saya sedang meneliti tentang kemungkinan adanya kehidupan di exoplanet yang baru ditemukan. Menurut penelitian terbaru, ada beberapa kandidat planet yang memiliki kondisi mirip Bumi.',
          author: 'Ahmad Riyadi',
          date: new Date(),
          replies: 24,
          views: 156,
          likes: 42,
          category: 'Astronomi',
          tags: ['astronomi', 'exoplanet', 'kehidupan'],
          image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
        },
        {
          id: 2,
          title: 'Dampak penerapan energi terbarukan terhadap ekonomi',
          content: 'Bagaimana transisi ke energi terbarukan akan mempengaruhi ekonomi global dalam dekade mendatang? Apakah akan menciptakan lebih banyak lapangan kerja?',
          author: 'Siti Nurhaliza',
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 hari lalu
          replies: 18,
          views: 89,
          likes: 31,
          category: 'Teknologi',
          tags: ['energi', 'ekonomi', 'teknologi']
        }
      ],
      // Data komentar dan balasan
      comments: [
        {
          id: 101,
          topicId: 1,
          author: 'Budi Santoso',
          content: 'Menarik sekali penelitiannya! Menurut saya, kemungkinan besar ada kehidupan mikroorganisme di planet lain. Kita sudah menemukan banyak extremophiles di Bumi yang bisa bertahan di kondisi ekstrim.',
          date: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 jam lalu
          likes: 8
        },
        {
          id: 102,
          topicId: 1,
          author: 'Dewi Lestari',
          content: 'Saya setuju, tapi kita juga harus mempertimbangkan faktor radiasi kosmik yang bisa menghambat perkembangan kehidupan. Apakah ada penelitian tentang kemampuan organisme bertahan radiasi di luar angkasa?',
          date: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 jam lalu
          likes: 5
        },
        {
          id: 103,
          topicId: 2,
          author: 'Rizki Pratama',
          content: 'Menurut laporan International Renewable Energy Agency, transisi energi terbarukan bisa menciptakan 42 juta pekerjaan globally pada 2050. Tapi perlu juga dipersiapkan skill baru untuk pekerjaan tersebut.',
          date: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 jam lalu
          likes: 3
        }
      ],
      nestedReplies: [
        {
          id: 1001,
          commentId: 101,
          author: 'Ahmad Riyadi',
          content: 'Terima kasih tanggapannya! Ya, penelitian tentang mikroorganisme extraterrestrial memang sedang berkembang pesat.',
          date: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 jam lalu
          likes: 3
        },
        {
          id: 1002,
          commentId: 101,
          author: 'Budi Santoso',
          content: 'Sangat setuju! NASA sedang meneliti bakteri yang bisa bertahan di Mars simulated condition.',
          date: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 jam lalu
          likes: 1
        }
      ]
    }
  },
  computed: {
    filteredTopics() {
      let filtered = this.topics
      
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
    }
  },
  methods: {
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
        image: this.newTopic.image
      }
      
      this.topics.unshift(newTopic)
      
      // Reset form
      this.newTopic = {
        title: '',
        content: '',
        category: '',
        tagsInput: '',
        image: null,
        imagePreview: null
      }
      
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

    // Fitur Komentar Utama
    toggleReplyForm(topicId) {
      this.activeReplyForm = this.activeReplyForm === topicId ? null : topicId
      if (this.activeReplyForm === topicId) {
        this.replyContents[topicId] = ''
        this.$nextTick(() => {
          this.$refs.commentTextarea?.focus()
        })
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
    },

    toggleComments(topicId) {
      const index = this.expandedTopics.indexOf(topicId)
      if (index > -1) {
        this.expandedTopics.splice(index, 1)
      } else {
        this.expandedTopics.push(topicId)
        // Set default sorting untuk topik ini
        if (!this.commentSorting[topicId]) {
          this.commentSorting[topicId] = 'newest'
        }
      }
    },

    getComments(topicId) {
      return this.comments.filter(comment => comment.topicId === topicId)
    },

    getSortedComments(topicId) {
      const comments = this.getComments(topicId)
      const sortType = this.commentSorting[topicId] || 'newest'
      
      switch (sortType) {
        case 'newest':
          return comments.sort((a, b) => new Date(b.date) - new Date(a.date))
        case 'oldest':
          return comments.sort((a, b) => new Date(a.date) - new Date(b.date))
        case 'popular':
          return comments.sort((a, b) => b.likes - a.likes)
        default:
          return comments
      }
    },

    setCommentSorting(topicId, sortType) {
      this.commentSorting[topicId] = sortType
    },

    getTotalComments(topicId) {
      const mainComments = this.comments.filter(comment => comment.topicId === topicId).length
      return mainComments
    },

    likeComment(commentId) {
      const comment = this.comments.find(c => c.id === commentId)
      if (comment) {
        const likeIndex = this.likedComments.indexOf(commentId)
        if (likeIndex > -1) {
          // Unlike
          this.likedComments.splice(likeIndex, 1)
          comment.likes = Math.max(0, comment.likes - 1)
        } else {
          // Like
          this.likedComments.push(commentId)
          comment.likes++
        }
      }
    },

    hasLikedComment(commentId) {
      return this.likedComments.includes(commentId)
    },

    // Fitur Balasan Bertingkat
    toggleNestedReply(commentId) {
      this.activeNestedReply = this.activeNestedReply === commentId ? null : commentId
      if (this.activeNestedReply === commentId) {
        this.nestedReplyContents[commentId] = ''
        this.$nextTick(() => {
          this.$refs.nestedReplyTextarea?.focus()
        })
      }
    },

    cancelNestedReply(commentId) {
      this.activeNestedReply = null
      this.nestedReplyContents[commentId] = ''
    },

    submitNestedReply(parentComment) {
      if (!this.nestedReplyContents[parentComment.id]) return

      const newNestedReply = {
        id: Date.now(),
        commentId: parentComment.id,
        author: this.currentUser.name,
        content: this.nestedReplyContents[parentComment.id],
        date: new Date(),
        likes: 0
      }

      this.nestedReplies.push(newNestedReply)
      this.activeNestedReply = null
      this.nestedReplyContents[parentComment.id] = ''
      
      // Auto expand comment ketika ada balasan baru
      if (!this.expandedComments.includes(parentComment.id)) {
        this.expandedComments.push(parentComment.id)
      }
    },

    getNestedReplies(commentId) {
      return this.nestedReplies.filter(reply => reply.commentId === commentId)
        .sort((a, b) => new Date(a.date) - new Date(b.date))
    },

    likeNestedReply(replyId) {
      const reply = this.nestedReplies.find(r => r.id === replyId)
      if (reply) {
        const likeIndex = this.likedNestedReplies.indexOf(replyId)
        if (likeIndex > -1) {
          this.likedNestedReplies.splice(likeIndex, 1)
          reply.likes = Math.max(0, reply.likes - 1)
        } else {
          this.likedNestedReplies.push(replyId)
          reply.likes++
        }
      }
    },

    hasLikedNestedReply(replyId) {
      return this.likedNestedReplies.includes(replyId)
    },

    toggleCommentExpansion(commentId) {
      const index = this.expandedComments.indexOf(commentId)
      if (index > -1) {
        this.expandedComments.splice(index, 1)
      } else {
        this.expandedComments.push(commentId)
      }
    },

    isCommentExpanded(commentId) {
      return this.expandedComments.includes(commentId)
    },

    // Fitur Lainnya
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
      if (navigator.share) {
        navigator.share({
          title: topic.title,
          text: topic.content,
          url: window.location.href
        })
      } else {
        const shareUrl = `${window.location.origin}?topic=${topic.id}`
        navigator.clipboard.writeText(shareUrl)
        alert('Link diskusi telah disalin ke clipboard!')
      }
    },

    // Helper Functions
    getInitials(name) {
      return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    },

    getAvatarClass(authorName) {
      const colors = ['bg-primary', 'bg-success', 'bg-danger', 'bg-warning', 'bg-info', 'bg-secondary']
      const index = authorName.length % colors.length
      return colors[index]
    },

    reportComment(comment) {
      alert(`Melaporkan komentar dari ${comment.author}: ${comment.content.substring(0, 50)}...`)
    },

    deleteComment(commentId) {
      if (confirm('Apakah Anda yakin ingin menghapus komentar ini?')) {
        const index = this.comments.findIndex(c => c.id === commentId)
        if (index > -1) {
          this.comments.splice(index, 1)
          // Juga hapus nested replies yang terkait
          this.nestedReplies = this.nestedReplies.filter(reply => {
            const parentComment = this.comments.find(c => c.id === reply.commentId)
            return parentComment // Hapus reply jika parent comment sudah dihapus
          })
        }
      }
    },

    loadMoreComments(topicId) {
      const currentCount = this.visibleCommentCounts[topicId] || 5
      this.visibleCommentCounts[topicId] = currentCount + 5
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
  transform: translateX(5px);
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

/* Styling untuk komentar */
.comment-item {
  border-left: 3px solid #007bff;
  margin-left: 10px;
}

.comment-item.op-comment {
  border-left-color: #28a745;
  background-color: #f8fff9;
}

.nested-reply {
  margin-left: 30px;
  border-left: 2px solid #6c757d;
}

.reply-form, .nested-reply-form {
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

.btn-outline-primary:hover, .btn-outline-secondary:hover {
  transform: translateY(-1px);
}

/* User Avatar */
.user-avatar {
  flex-shrink: 0;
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

.avatar-circle.small-avatar {
  width: 32px;
  height: 32px;
  font-size: 12px;
}

.badge-sm {
  font-size: 0.6em;
  padding: 0.2em 0.4em;
}

.comment-content {
  white-space: pre-wrap;
  line-height: 1.5;
}

.quick-comment-form {
  border: 2px dashed #dee2e6;
}

.comment-sorting .btn-group .btn.active {
  background-color: #007bff;
  color: white;
  border-color: #007bff;
}

.dropdown-toggle::after {
  display: none;
}

/* Responsive design */
@media (max-width: 768px) {
  .nested-reply {
    margin-left: 15px;
  }
  
  .comment-item {
    margin-left: 5px;
  }
  
  .avatar-circle {
    width: 32px;
    height: 32px;
    font-size: 12px;
  }
  
  .comment-actions .btn {
    font-size: 0.8rem;
    padding: 0.25rem 0.5rem;
  }
}
</style>
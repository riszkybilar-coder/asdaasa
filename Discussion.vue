<template>
  <div class="container py-5">
    <h2 class="mb-4">Forum Diskusi Ilmu Pengetahuan</h2>
    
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
            <span class="badge bg-primary rounded-pill me-2">{{ topic.replies }} balasan</span>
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
import { ref } from "vue"

export default {
  name: 'Discussion',
  setup() {
    const searchQuery = ref('')
    const filterCategory = ref('')
    
    return {
      searchQuery,
      filterCategory
    }
  },
  data() {
    return {
      categories: ['Fisika', 'Kimia', 'Biologi', 'Astronomi', 'Teknologi', 'Matematika', 'Lingkungan'],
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
      ]
    }
  },
  computed: {
    filteredTopics() {
      let filtered = this.topics
      
      // Filter berdasarkan pencarian
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(topic => 
          topic.title.toLowerCase().includes(query) || 
          topic.content.toLowerCase().includes(query) ||
          (topic.tags && topic.tags.some(tag => tag.toLowerCase().includes(query)))
        )
      }
      
      // Filter berdasarkan kategori
      if (this.filterCategory) {
        filtered = filtered.filter(topic => topic.category === this.filterCategory)
      }
      
      return filtered
    }
  },
  methods: {
    likeTopic(topicId) {
      const topic = this.topics.find(t => t.id === topicId)
      if (topic) {
        topic.likes++
        alert(`Anda menyukai diskusi "${topic.title}"`)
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
</style>
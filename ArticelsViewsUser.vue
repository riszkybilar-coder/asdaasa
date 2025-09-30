<template>
  <div class="container py-5">
    <div class="row">
      <div class="col-lg-8">
        <h2 class="mb-4">Artikel Ilmu Pengetahuan</h2>
        
        <!-- Search Bar -->
        <div class="input-group mb-4">
          <input 
            type="text" 
            class="form-control" 
            placeholder="Cari artikel..." 
            v-model="searchQuery"
          >
          <button class="btn btn-primary" type="button">
            <i class="fas fa-search"></i> Cari
          </button>
        </div>
        
        <!-- Articles Grid -->
        <div class="row">
          <div 
            class="col-md-6 mb-4" 
            v-for="article in filteredArticles" 
            :key="article.id"
          >
            <div class="card h-100 article-card">
              <img :src="article.image" class="card-img-top" alt="Article image" style="height: 200px; object-fit: cover;">
              <div class="card-body">
                <h5 class="card-title">{{ article.title }}</h5>
                <p class="card-text">{{ article.excerpt }}</p>
                
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="badge bg-primary">{{ article.category }}</span>
                  <small class="text-muted">{{ formatDate(article.date) }}</small>
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <small class="text-muted">
                    <i class="fas fa-eye"></i> {{ article.views }} views
                  </small>
                  <small class="text-muted">
                    <i class="fas fa-comments"></i> {{ article.comments }} comments
                  </small>
                  <small class="text-muted">
                    <i class="fas fa-heart"></i> {{ article.likes }} likes
                  </small>
                </div>
              </div>
              <div class="card-footer bg-transparent">
                <button class="btn btn-outline-primary btn-sm w-100" @click="readArticle(article)">
                  <i class="fas fa-book-open"></i> Baca Selengkapnya
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Empty State -->
        <div v-if="filteredArticles.length === 0" class="text-center py-5">
          <i class="fas fa-search fa-3x text-muted mb-3"></i>
          <h4 class="text-muted">Tidak ada artikel ditemukan</h4>
          <p class="text-muted">Coba kata kunci pencarian yang berbeda</p>
        </div>
        
        <!-- Pagination -->
        <nav aria-label="Page navigation" class="mt-4">
          <ul class="pagination justify-content-center">
            <li class="page-item disabled">
              <a class="page-link" href="#" tabindex="-1">Previous</a>
            </li>
            <li class="page-item active"><a class="page-link" href="#">1</a></li>
            <li class="page-item"><a class="page-link" href="#">2</a></li>
            <li class="page-item"><a class="page-link" href="#">3</a></li>
            <li class="page-item">
              <a class="page-link" href="#">Next</a>
            </li>
          </ul>
        </nav>
      </div>
      
      <!-- Sidebar -->
      <div class="col-lg-4">
        <!-- Categories -->
        <div class="card mb-4">
          <div class="card-header">
            <h5 class="mb-0">Kategori</h5>
          </div>
          <div class="card-body">
            <div class="list-group">
              <button 
                v-for="category in categories" 
                :key="category"
                class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                :class="{ active: selectedCategory === category }"
                @click="toggleCategory(category)"
              >
                {{ category }}
                <span class="badge bg-primary rounded-pill">{{ getCategoryCount(category) }}</span>
              </button>
            </div>
          </div>
        </div>
        
        <!-- Popular Articles -->
        <div class="card mb-4">
          <div class="card-header">
            <h5 class="mb-0">Artikel Populer</h5>
          </div>
          <div class="card-body">
            <div class="list-group">
              <a 
                v-for="article in popularArticles" 
                :key="'popular-' + article.id"
                href="#" 
                class="list-group-item list-group-item-action"
                @click.prevent="readArticle(article)"
              >
                <div class="d-flex w-100 justify-content-between">
                  <h6 class="mb-1">{{ article.title }}</h6>
                  <small>{{ formatDate(article.date) }}</small>
                </div>
                <small class="text-muted">{{ article.category }}</small>
              </a>
            </div>
          </div>
        </div>
        
        <!-- Tags -->
        <div class="card">
          <div class="card-header">
            <h5 class="mb-0">Tag Populer</h5>
          </div>
          <div class="card-body">
            <div class="d-flex flex-wrap gap-2">
              <span 
                v-for="tag in popularTags" 
                :key="tag"
                class="badge bg-secondary cursor-pointer"
                @click="searchByTag(tag)"
              >
                #{{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Articles',
  data() {
    return {
      searchQuery: '',
      selectedCategory: '',
      categories: ['Fisika', 'Kimia', 'Biologi', 'Astronomi', 'Teknologi', 'Matematika', 'Lingkungan'],
      popularTags: ['sains', 'teknologi', 'riset', 'penemuan', 'inovasi', 'edukasi'],
      articles: [
        {
          id: 1,
          title: 'Perkembangan Teknologi AI dalam Ilmu Kedokteran',
          excerpt: 'Bagaimana kecerdasan buatan mengubah wajah dunia medis modern dengan diagnosa yang lebih akurat dan perawatan personalisasi.',
          content: 'Konten lengkap artikel tentang AI dalam kedokteran...',
          date: new Date('2023-03-15'),
          category: 'Teknologi',
          image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
          views: 1245,
          comments: 23,
          likes: 89,
          tags: ['ai', 'kedokteran', 'teknologi']
        },
        {
          id: 2,
          title: 'Eksplorasi Luar Angkasa: Misi Terbaru ke Mars',
          excerpt: 'Penemuan terbaru dari misi penjelajahan Planet Merah yang mengungkap rahasia tentang kemungkinan kehidupan masa lalu.',
          content: 'Konten lengkap artikel tentang eksplorasi Mars...',
          date: new Date('2023-03-10'),
          category: 'Astronomi',
          image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
          views: 987,
          comments: 15,
          likes: 67,
          tags: ['mars', 'angkasa', 'eksplorasi']
        },
        {
          id: 3,
          title: 'Perubahan Iklim dan Dampaknya terhadap Keanekaragaman Hayati',
          excerpt: 'Studi komprehensif tentang efek pemanasan global pada ekosistem dan langkah-langkah konservasi yang diperlukan.',
          content: 'Konten lengkap artikel tentang perubahan iklim...',
          date: new Date('2023-03-05'),
          category: 'Lingkungan',
          image: 'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
          views: 1567,
          comments: 34,
          likes: 102,
          tags: ['iklim', 'lingkungan', 'konservasi']
        },
        {
          id: 4,
          title: 'Revolusi Material Graphene dan Aplikasinya',
          excerpt: 'Material ajaib yang mengubah masa depan teknologi dengan sifat konduktivitas dan kekuatan yang luar biasa.',
          content: 'Konten lengkap artikel tentang graphene...',
          date: new Date('2023-02-28'),
          category: 'Teknologi',
          image: 'https://images.unsplash.com/photo-1581094288338-231b058b38b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
          views: 876,
          comments: 18,
          likes: 54,
          tags: ['graphene', 'material', 'teknologi']
        },
        {
          id: 5,
          title: 'Neurosains: Memetakan Otak Manusia',
          excerpt: 'Kemajuan dalam pemahaman tentang organ paling kompleks dan implikasinya terhadap pengobatan penyakit neurologis.',
          content: 'Konten lengkap artikel tentang neurosains...',
          date: new Date('2023-02-22'),
          category: 'Biologi',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
          views: 1342,
          comments: 29,
          likes: 78,
          tags: ['neurosains', 'otak', 'kedokteran']
        },
        {
          id: 6,
          title: 'Energi Fusi: Sumber Energi Masa Depan',
          excerpt: 'Mendekati realisasi energi bersih yang tak terbatas melalui teknologi fusi nuklir yang aman dan efisien.',
          content: 'Konten lengkap artikel tentang energi fusi...',
          date: new Date('2023-02-18'),
          category: 'Fisika',
          image: 'https://images.unsplash.com/photo-1581089778245-3ce67677f718?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
          views: 1098,
          comments: 31,
          likes: 95,
          tags: ['energi', 'fusi', 'fisika']
        }
      ]
    }
  },
  computed: {
    filteredArticles() {
      let filtered = this.articles;
      
      // Filter berdasarkan pencarian
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        filtered = filtered.filter(article => 
          article.title.toLowerCase().includes(query) || 
          article.excerpt.toLowerCase().includes(query) ||
          article.category.toLowerCase().includes(query) ||
          article.tags.some(tag => tag.toLowerCase().includes(query))
        );
      }
      
      // Filter berdasarkan kategori
      if (this.selectedCategory) {
        filtered = filtered.filter(article => article.category === this.selectedCategory);
      }
      
      return filtered;
    },
    
    popularArticles() {
      return [...this.articles]
        .sort((a, b) => b.views - a.views)
        .slice(0, 3);
    }
  },
  methods: {
    readArticle(article) {
      alert(`Membaca artikel: ${article.title}\n\nIni adalah simulasi pembacaan artikel.`);
      article.views++;
    },
    
    toggleCategory(category) {
      if (this.selectedCategory === category) {
        this.selectedCategory = '';
      } else {
        this.selectedCategory = category;
      }
    },
    
    searchByTag(tag) {
      this.searchQuery = tag;
      this.selectedCategory = '';
    },
    
    getCategoryCount(category) {
      return this.articles.filter(article => article.category === category).length;
    },
    
    formatDate(date) {
      return new Date(date).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
  }
}
</script>

<style scoped>
.article-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.article-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.cursor-pointer {
  cursor: pointer;
}

.list-group-item.active {
  background-color: #0d6efd;
  border-color: #0d6efd;
}

.badge {
  font-size: 0.75em;
}

.card-img-top {
  transition: transform 0.3s ease;
}

.article-card:hover .card-img-top {
  transform: scale(1.05);
}
</style>
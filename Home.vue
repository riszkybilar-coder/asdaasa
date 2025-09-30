<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <h1>Artikel Terbaru</h1>
      <p>Temukan artikel dan berita terbaru dari sumber terpercaya</p>
    </section>

    <!-- Articles Grid -->
    <section class="articles-grid">
      <div v-for="article in articles" :key="article.id" class="article-card">
        <div class="article-image" v-if="article.image">
          <img :src="`/storage/${article.image}`" :alt="article.title">
        </div>
        <div class="article-content">
          <div class="article-meta">
            <span class="category">{{ article.category }}</span>
            <span class="date">{{ formatDate(article.publish_date) }}</span>
          </div>
          <h3 class="article-title">{{ article.title }}</h3>
          <p class="article-excerpt">{{ article.excerpt }}</p>
          <button @click="readArticle(article.id)" class="read-more-btn">
            Baca Selengkapnya
          </button>
        </div>
      </div>
    </section>

    <!-- Portal Features -->
    <section class="portal-features">
      <h2>Fitur Portal Ilmu Pengetahuan</h2>
      <div class="features-grid">
        <div v-for="feature in features" :key="feature.title" class="feature-card">
          <div class="feature-icon">{{ feature.icon }}</div>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
          <button @click="navigateTo(feature.route)" class="feature-btn">
            Jelajahi
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      articles: [],
      features: []
    };
  },
  async mounted() {
    await this.fetchArticles();
    await this.fetchFeatures();
  },
  methods: {
    async fetchArticles() {
      try {
        const response = await axios.get('/api/articles');
        this.articles = response.data.articles;
      } catch (error) {
        console.error('Failed to fetch articles:', error);
      }
    },
    async fetchFeatures() {
      try {
        const response = await axios.get('/api/portal/features');
        this.features = response.data.features;
      } catch (error) {
        console.error('Failed to fetch features:', error);
      }
    },
    readArticle(articleId) {
      this.$router.push(`/article/${articleId}`);
    },
    navigateTo(route) {
      this.$router.push(route);
    },
    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }
  }
};
</script>

<style scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.hero {
  text-align: center;
  margin-bottom: 50px;
}

.hero h1 {
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 10px;
}

.hero p {
  font-size: 1.2rem;
  color: #666;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
}

.article-card {
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s ease;
}

.article-card:hover {
  transform: translateY(-5px);
}

.article-image {
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.article-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.article-content {
  padding: 20px;
}

.article-meta {
  display: flex;
  justify-content: between;
  align-items: center;
  margin-bottom: 10px;
}

.category {
  background: #7494ec;
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.date {
  color: #666;
  font-size: 0.9rem;
}

.article-title {
  font-size: 1.3rem;
  color: #333;
  margin-bottom: 10px;
  line-height: 1.4;
}

.article-excerpt {
  color: #666;
  line-height: 1.6;
  margin-bottom: 15px;
}

.read-more-btn {
  background: #7494ec;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.read-more-btn:hover {
  background: #6884d3;
}

.portal-features {
  margin-top: 60px;
}

.portal-features h2 {
  text-align: center;
  margin-bottom: 40px;
  color: #333;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.feature-card {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}

.feature-card h3 {
  color: #333;
  margin-bottom: 15px;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
}

.feature-btn {
  background: transparent;
  color: #7494ec;
  border: 2px solid #7494ec;
  padding: 8px 20px;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.feature-btn:hover {
  background: #7494ec;
  color: white;
}
</style>
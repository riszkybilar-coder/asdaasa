<template>
  <div class="col-md-4 mb-4">
    <div class="card h-100">
      <img :src="article.image" class="card-img-top" alt="Article image">
      <div class="card-body">
        <h5 class="card-title">{{ article.title }}</h5>
        <p class="card-text">{{ article.excerpt }}</p>
        <div class="d-flex justify-content-between align-items-center">
          <small class="text-muted">{{ article.date }}</small>
          <router-link :to="'/articles/' + article.id" class="btn btn-sm btn-primary">Baca Selengkapnya</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ArticleCard',
  props: {
    article: Object
  }
}
</script>
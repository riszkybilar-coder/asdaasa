<template>
  <div class="unauthorized-container">
    <div class="unauthorized-content">
      <h1>403 - Akses Ditolak</h1>
      <p>Maaf, Anda tidak memiliki izin untuk mengakses halaman ini.</p>
      <div class="actions">
        <router-link to="/" class="btn-primary">Kembali ke Home</router-link>
        <button @click="goBack" class="btn-secondary">Kembali ke Halaman Sebelumnya</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Unauthorized',
  methods: {
    goBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
.unauthorized-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  padding: 20px;
}

.unauthorized-content {
  text-align: center;
  max-width: 500px;
}

.unauthorized-content h1 {
  color: #dc3545;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.unauthorized-content p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  color: #6c757d;
}

.actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary, .btn-secondary {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  text-decoration: none;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-primary:hover {
  background-color: #0056b3;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background-color: #545b62;
}

@media (max-width: 768px) {
  .actions {
    flex-direction: column;
    align-items: center;
  }
  
  .btn-primary, .btn-secondary {
    width: 200px;
  }
}
</style>
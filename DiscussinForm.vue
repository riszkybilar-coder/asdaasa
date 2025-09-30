<template>
  <div class="card">
    <div class="card-header">
      <h5>Mulai Diskusi Baru</h5>
    </div>
    <div class="card-body">
      <form @submit.prevent="submitDiscussion">
        <div class="mb-3">
          <label for="topic" class="form-label">Topik Diskusi</label>
          <input type="text" class="form-control" id="topic" v-model="topic" required>
        </div>
        <div class="mb-3">
          <label for="content" class="form-label">Isi Diskusi</label>
          <textarea class="form-control" id="content" rows="4" v-model="content" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Posting Diskusi</button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DiscussionForm',
  data() {
    return {
      topic: '',
      content: ''
    }
  },
  methods: {
    submitDiscussion() {
      if (this.topic && this.content) {
        alert(`Diskusi "${this.topic}" berhasil diposting!`);
        this.topic = '';
        this.content = '';
      }
    }
  }
}
</script>
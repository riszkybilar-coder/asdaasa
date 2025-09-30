<template>
  <div class="container py-5">
    <div class="row">
      <div class="col-lg-4">
        <div class="card mb-4">
          <div class="card-body text-center">
            <img src="https://via.placeholder.com/150" alt="avatar" class="rounded-circle img-fluid" style="width: 150px;">
            <h5 class="my-3">{{ user.name }}</h5>
            <p class="text-muted mb-1">{{ user.title }}</p>
            <p class="text-muted mb-4">{{ user.institution }}</p>
            <div class="d-flex justify-content-center mb-2">
              <button type="button" class="btn btn-primary">Edit Profil</button>
            </div>
          </div>
        </div>
        <div class="card mb-4">
          <div class="card-body">
            <div class="row">
              <div class="col-sm-3">
                <p class="mb-0">Email</p>
              </div>
              <div class="col-sm-9">
                <p class="text-muted mb-0">{{ user.email }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-3">
                <p class="mb-0">Bergabung</p>
              </div>
              <div class="col-sm-9">
                <p class="text-muted mb-0">{{ user.joinDate }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-3">
                <p class="mb-0">Minat Riset</p>
              </div>
              <div class="col-sm-9">
                <p class="text-muted mb-0">{{ user.researchInterest }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-lg-8">
        <div class="card mb-4">
          <div class="card-body">
            <div class="row">
              <div class="col-sm-3">
                <p class="mb-0">Nama Lengkap</p>
              </div>
              <div class="col-sm-9">
                <p class="text-muted mb-0">{{ user.name }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-3">
                <p class="mb-0">Bidang Keahlian</p>
              </div>
              <div class="col-sm-9">
                <p class="text-muted mb-0">{{ user.expertise }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-3">
                <p class="mb-0">Pendidikan</p>
              </div>
              <div class="col-sm-9">
                <p class="text-muted mb-0">{{ user.education }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-3">
                <p class="mb-0">Alamat</p>
              </div>
              <div class="col-sm-9">
                <p class="text-muted mb-0">{{ user.address }}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="row">
          <div class="col-md-6">
            <div class="card mb-4">
              <div class="card-header">
                <h5>Artikel Saya</h5>
              </div>
              <div class="card-body">
                <div class="list-group">
                  <a href="#" class="list-group-item list-group-item-action" v-for="article in user.articles" :key="article.id">
                    <div class="d-flex w-100 justify-content-between">
                      <h6 class="mb-1">{{ article.title }}</h6>
                      <small>{{ article.date }}</small>
                    </div>
                    <small class="text-muted">{{ article.views }} dilihat • {{ article.likes }} suka</small>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="card mb-4">
              <div class="card-header">
                <h5>Diskusi Saya</h5>
              </div>
              <div class="card-body">
                <div class="list-group">
                  <a href="#" class="list-group-item list-group-item-action" v-for="discussion in user.discussions" :key="discussion.id">
                    <div class="d-flex w-100 justify-content-between">
                      <h6 class="mb-1">{{ discussion.title }}</h6>
                      <small>{{ discussion.date }}</small>
                    </div>
                    <small class="text-muted">{{ discussion.replies }} balasan</small>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Profile',
  data() {
    return {
      user: {
        name: 'Dr. Ahmad Riyadi',
        title: 'Peneliti Fisika Teoretis',
        institution: 'Universitas Ilmu Pengetahuan',
        email: 'ahmad.riyadi@universitas.ilmu',
        joinDate: '15 Januari 2022',
        researchInterest: 'Fisika Kuantum, Teori Relativitas, Kosmologi',
        expertise: 'Fisika Teoretis',
        education: 'S3 Fisika Teoretis - Universitas Teknologi Dunia',
        address: 'Jl. Pengetahuan No. 123, Kota Ilmu, 12345',
        articles: [
          {
            id: 1,
            title: 'Teori String dan Multiverse',
            date: '10 Maret 2023',
            views: 245,
            likes: 32
          },
          {
            id: 2,
            title: 'Mekanika Kuantum dalam Sistem Kompleks',
            date: '25 Februari 2023',
            views: 187,
            likes: 28
          },
          {
            id: 3,
            title: 'Interpretasi Dunia Paralel dalam Fisika Kuantum',
            date: '5 Februari 2023',
            views: 321,
            likes: 45
          }
        ],
        discussions: [
          {
            id: 1,
            title: 'Apakah kehidupan mungkin ada di planet lain?',
            date: '2 hari yang lalu',
            replies: 24
          },
          {
            id: 2,
            title: 'Misteri materi gelap dan energi gelap',
            date: '1 minggu yang lalu',
            replies: 15
          }
        ]
      }
    }
  }
}
</script>
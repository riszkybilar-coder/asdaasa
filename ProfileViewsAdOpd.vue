<template>
  <div class="container py-5">
    <div class="row">
      <!-- Sidebar Profil -->
      <div class="col-lg-4">
        <div class="card mb-4">
          <div class="card-body text-center">
            <img src="https://via.placeholder.com/150" alt="avatar" class="rounded-circle img-fluid" style="width: 150px;">
            <h5 class="my-3">{{ admin.nama }}</h5>
            <p class="text-muted mb-1">{{ admin.jabatan }}</p>
            <p class="text-muted mb-4">{{ admin.opd }}</p>
            <div class="d-flex justify-content-center mb-2">
              <button type="button" class="btn btn-primary">Edit Profil</button>
            </div>
          </div>
        </div>
        <div class="card mb-4">
          <div class="card-body">
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">Email</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ admin.email }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">Bergabung</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ admin.tanggalBergabung }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">No. Telepon</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ admin.telepon }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Konten Utama -->
      <div class="col-lg-8">
        <div class="card mb-4">
          <div class="card-body">
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">Nama Lengkap</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ admin.nama }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">Jabatan</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ admin.jabatan }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">Unit Kerja / OPD</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ admin.opd }}</p>
              </div>
            </div>
            <hr>
            <div class="row">
              <div class="col-sm-4">
                <p class="mb-0">Alamat Kantor</p>
              </div>
              <div class="col-sm-8">
                <p class="text-muted mb-0">{{ admin.alamatKantor }}</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Data Laporan & Diskusi -->
        <div class="row">
          <div class="col-md-6">
            <div class="card mb-4">
              <div class="card-header">
                <h5>Laporan OPD</h5>
              </div>
              <div class="card-body">
                <div class="list-group">
                  <a href="#" class="list-group-item list-group-item-action" 
                     v-for="laporan in admin.laporan" :key="laporan.id">
                    <div class="d-flex w-100 justify-content-between">
                      <h6 class="mb-1">{{ laporan.judul }}</h6>
                      <small>{{ laporan.tanggal }}</small>
                    </div>
                    <small class="text-muted">Status: {{ laporan.status }}</small>
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div class="col-md-6">
            <div class="card mb-4">
              <div class="card-header">
                <h5>Diskusi Internal</h5>
              </div>
              <div class="card-body">
                <div class="list-group">
                  <a href="#" class="list-group-item list-group-item-action" 
                     v-for="diskusi in admin.diskusi" :key="diskusi.id">
                    <div class="d-flex w-100 justify-content-between">
                      <h6 class="mb-1">{{ diskusi.judul }}</h6>
                      <small>{{ diskusi.tanggal }}</small>
                    </div>
                    <small class="text-muted">{{ diskusi.komentar }} komentar</small>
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
  name: 'AdminProfile',
  data() {
    return {
      admin: {
        nama: 'Budi Santoso',
        jabatan: 'Kepala Bidang Operasi',
        opd: 'Dinas Komunikasi dan Informatika',
        email: 'budi.santoso@kominfo.go.id',
        telepon: '0812-3456-7890',
        tanggalBergabung: '10 Januari 2021',
        alamatKantor: 'Jl. Merdeka No. 45, Jakarta Pusat',

        laporan: [
          { id: 1, judul: 'Evaluasi Infrastruktur IT', tanggal: '20 Sept 2025', status: 'Selesai' },
          { id: 2, judul: 'Laporan Keamanan Data', tanggal: '10 Sept 2025', status: 'Proses Verifikasi' },
          { id: 3, judul: 'Pengembangan Aplikasi E-Gov', tanggal: '1 Sept 2025', status: 'Dalam Progres' }
        ],

        diskusi: [
          { id: 1, judul: 'Strategi Transformasi Digital', tanggal: '2 hari yang lalu', komentar: 12 },
          { id: 2, judul: 'Anggaran Operasional 2025', tanggal: '1 minggu yang lalu', komentar: 8 }
        ]
      }
    }
  }
}
</script>

<script setup>
import { ref } from 'vue'
import api, { downloadFile } from '../../services/api'

const periodeMulai = ref('')
const periodeAkhir = ref('')
const format = ref('pdf')
const isLoading = ref(false)
const downloadUrl = ref('')
const errorMessage = ref('')
const successMessage = ref('')

// Fungsi generate laporan
const generateLaporan = async () => {
  if (!periodeMulai.value || !periodeAkhir.value) {
    errorMessage.value = 'Mohon isi periode mulai dan periode akhir.'
    return
  }

  isLoading.value = true
  errorMessage.value = ''
  successMessage.value = ''
  downloadUrl.value = ''

  try {
    const response = await api.get('/laporan', {
      params: {
        periode_mulai: periodeMulai.value,
        periode_akhir: periodeAkhir.value,
        format: format.value
      }
    })

    // Backend mengembalikan JSON berisi url_unduh
    if (response.data.status === 'success') {
      downloadUrl.value = response.data.data.url_unduh
      successMessage.value = 'Laporan berhasil dibuat! Silakan klik tombol unduh di bawah.'
    } else {
      errorMessage.value = response.data.message || 'Gagal membuat laporan.'
    }
  } catch (error) {
    console.error(error)
    // Tangkap pesan error dari backend (misal: tidak ada data)
    if (error.response && error.response.data && error.response.data.message) {
      errorMessage.value = error.response.data.message
    } else {
      errorMessage.value = 'Terjadi kesalahan saat menghubungi server.'
    }
  } finally {
    isLoading.value = false
  }
}

// Fungsi untuk men-download file (menggunakan helper dari api.js)
const handleDownload = () => {
  if (!downloadUrl.value) return
  
  // Ambil nama file dari URL
  const fileName = downloadUrl.value.split('/').pop()
  
  // Panggil helper download
  // Catatan: Karena url_unduh adalah absolute URL (http://...), kita perlu ekstrak path-nya
  // atau langsung gunakan window.open jika menggunakan storage public.
  // Namun agar aman dan konsisten, kita pakai window.open untuk file publik.
  window.open(downloadUrl.value, '_blank')
}
</script>

<template>
  <div class="laporan-container">
    <h1>Laporan Periodik</h1>
    <p class="subtitle">Buat dan unduh laporan stok opname mingguan atau bulanan.</p>

    <!-- Form Filter -->
    <div class="card">
      <div class="form-group">
        <label>Periode Mulai</label>
        <input type="date" v-model="periodeMulai" />
      </div>

      <div class="form-group">
        <label>Periode Akhir</label>
        <input type="date" v-model="periodeAkhir" />
      </div>

      <div class="form-group">
        <label>Format Laporan</label>
        <select v-model="format">
          <option value="pdf">PDF (.pdf)</option>
          <option value="excel">Excel (.xlsx)</option>
        </select>
      </div>

      <button @click="generateLaporan" :disabled="isLoading" class="btn-primary">
        {{ isLoading ? 'Memproses...' : 'Generate Laporan' }}
      </button>
    </div>

    <!-- Pesan Error -->
    <div v-if="errorMessage" class="alert alert-error">
      {{ errorMessage }}
    </div>

    <!-- Pesan Sukses & Tombol Download -->
    <div v-if="successMessage" class="alert alert-success">
      <p>{{ successMessage }}</p>
      <button @click="handleDownload" class="btn-download">
        ⬇Unduh Laporan ({{ format.toUpperCase() }})
      </button>
    </div>
  </div>
</template>

<style scoped>
.laporan-container {
  max-width: 600px;
  margin: 0 auto;
}

h1 {
  color: #333;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #666;
  margin-bottom: 2rem;
}

.card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1.2rem;
}

.form-group label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #444;
  font-size: 0.9rem;
}

.form-group input, .form-group select {
  width: 100%;
  padding: 0.6rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 0.95rem;
  box-sizing: border-box;
}

.btn-primary {
  width: 100%;
  background: #e67e22; /* Warna oranye khas Margin Escape */
  color: white;
  border: none;
  padding: 0.8rem;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s;
}

.btn-primary:hover:not(:disabled) {
  background: #d35400;
}

.btn-primary:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.alert {
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.alert-error {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.alert-success {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
  text-align: center;
}

.btn-download {
  background: #27ae60;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  font-size: 1rem;
  margin-top: 1rem;
  width: 100%;
  transition: background 0.2s;
}

.btn-download:hover {
  background: #219150;
}
</style>
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
})

// Otomatis nempelin token ke setiap request kalau user udah login
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Helper untuk download file (PDF/Excel)
export const downloadFile = async (url, filename) => {
  try {
    const response = await api.get(url, { responseType: 'blob' })
    
    // Buat URL objek dari blob
    const blobUrl = window.URL.createObjectURL(new Blob([response.data]))
    const link = document.createElement('a')
    link.href = blobUrl
    link.setAttribute('download', filename)
    document.body.appendChild(link)
    link.click()
    
    // Bersihkan
    link.parentNode.removeChild(link)
    window.URL.revokeObjectURL(blobUrl)
  } catch (error) {
    console.error("Gagal download file:", error)
    alert("Gagal mengunduh file. Pastikan Anda memiliki akses.")
  }
}

export default api
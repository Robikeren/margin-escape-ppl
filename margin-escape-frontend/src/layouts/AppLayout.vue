<script setup>
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import logo from '../assets/logo.png'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

// State untuk mengontrol buka/tutup sidebar di mobile
const isSidebarOpen = ref(false)

// Fungsi buka/tutup
const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}

// Tutup sidebar otomatis setiap kali pindah halaman (khusus mobile)
watch(() => route.path, () => {
  isSidebarOpen.value = false
})

function handleLogout() {
  authStore.logout().then(() => router.push('/login'))
}
</script>

<template>
  <div class="app-layout">
    <!-- Overlay (Latar gelap saat menu dibuka di HP) -->
    <div 
      v-if="isSidebarOpen" 
      class="overlay" 
      @click="isSidebarOpen = false"
    ></div>

    <!-- Sidebar -->
    <aside class="sidebar" :class="{ 'open': isSidebarOpen }">
      <div class="sidebar-header">
        <img :src="logo" alt="Margin Escape" class="logo" />
        <!-- Tombol Close (X) khusus tampilan mobile -->
        <button class="close-btn" @click="isSidebarOpen = false">✕</button>
      </div>

      <nav>
        <template v-if="authStore.isOwner">
          <router-link to="/dashboard">Dashboard</router-link>
          <router-link to="/forecasting">Forecasting</router-link>
          <router-link to="/riwayat">Riwayat Stok</router-link>
          <router-link to="/notifikasi">Notifikasi</router-link>
          <router-link to="/laporan">Laporan</router-link>
          <router-link to="/kelola-staff">Kelola Staff</router-link>
        </template>
        <template v-else>
          <router-link to="/input-stok">Input Stok</router-link>
          <router-link to="/riwayat">Riwayat Stok</router-link>
          <router-link to="/notifikasi">Notifikasi</router-link>
        </template>
      </nav>

      <div class="user-info">
        <span>{{ authStore.user?.nama }}</span>
        <button @click="handleLogout">Keluar</button>
      </div>
    </aside>

    <!-- Konten Utama -->
    <main class="content">
      <!-- Topbar untuk Mobile (Tombol Hamburger) -->
      <div class="mobile-topbar">
        <button class="hamburger" @click="toggleSidebar">☰</button>
        <span class="topbar-title">Margin Escape</span>
      </div>

      <div class="content-inner">
        <router-view />
      </div>
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
  position: relative;
  overflow: hidden; /* Mencegah scroll horizontal yang tidak diinginkan */
}

/* --- SIDEBAR STYLING --- */
.sidebar {
  width: 220px;
  flex-shrink: 0;
  background: var(--color-primary);
  color: white;
  display: flex;
  flex-direction: column;
  padding: 1.5rem 1rem;
  transition: transform 0.3s ease-in-out;
  z-index: 50;
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.logo {
  height: 40px;
}

/* Sembunyikan tombol close di desktop */
.close-btn {
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
}

nav a {
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9rem;
  padding: 0.65rem 0.75rem;
  border-radius: 6px;
}

nav a:hover {
  background: rgba(255, 255, 255, 0.1);
}

nav a.router-link-active {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  font-weight: 600;
}

.user-info {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 1rem;
  font-size: 0.85rem;
}

.user-info span {
  display: block;
  margin-bottom: 0.5rem;
}

.user-info button {
  width: 100%;
  background: rgba(255, 255, 255, 0.15);
  color: white;
  border: none;
  padding: 0.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-family: var(--font-base);
  font-weight: 500;
}

.user-info button:hover {
  background: rgba(255, 255, 255, 0.25);
}

/* --- KONTEN STYLING --- */
.content {
  flex: 1;
  background-image: url('../assets/staff-bg.jpg');
  background-size: cover;
  background-position: center;
  position: relative;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.content-inner {
  position: relative;
  z-index: 1;
  padding: 2rem;
  max-width: 900px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}

/* Topbar Mobile (Default disembunyikan di desktop) */
.mobile-topbar {
  display: none;
  background: var(--color-primary);
  color: white;
  padding: 1rem;
  align-items: center;
  gap: 1rem;
}

.hamburger {
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0;
}

.topbar-title {
  font-weight: bold;
}

.overlay {
  display: none;
}

/* --- MEDIA QUERY UNTUK MOBILE / TABLET KECIL (< 768px) --- */
@media (max-width: 768px) {
  .app-layout {
    flex-direction: column;
  }

  /* Ubah sidebar jadi off-canvas */
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    transform: translateX(-100%); /* Sembunyikan ke kiri luar layar */
    box-shadow: 2px 0 10px rgba(0, 0, 0, 0.2);
  }

  /* Munculkan sidebar saat class .open aktif */
  .sidebar.open {
    transform: translateX(0);
  }

  /* Tampilkan tombol close di mobile */
  .close-btn {
    display: block;
  }

  /* Tampilkan topbar mobile */
  .mobile-topbar {
    display: flex;
  }

  /* Tampilkan overlay gelap */
  .overlay {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.5);
    z-index: 40;
  }

  /* Sesuaikan padding konten agar tidak terlalu sempit */
  .content-inner {
    padding: 1rem;
  }
}
</style>
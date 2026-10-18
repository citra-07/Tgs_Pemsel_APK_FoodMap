<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar color="primary" class="custom-toolbar">
        <ion-title class="main-title">Riwayat & Aktivitas</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="history-content">
      <div class="main-container">
        
        <!-- Profile Header Card -->
        <div class="profile-card">
          <div class="avatar-wrapper">
            <ion-icon :icon="personCircleOutline" class="avatar-icon"></ion-icon>
          </div>
          <div class="profile-info">
            <div class="name-row">
              <h2 class="user-name">Buku Resepku</h2>
              <ion-icon :icon="createOutline" class="edit-icon"></ion-icon>
            </div>
            <span class="user-badge">Guest Explorer</span>
          </div>
        </div>

        <!-- Stats Grid (Favorit & Riwayat Cari) -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon-bg fav-bg">
              <ion-icon :icon="heart" class="stat-icon fav-icon"></ion-icon>
            </div>
            <div class="stat-data">
              <span class="stat-number">{{ favoriteCount }}</span>
              <span class="stat-label">Favorit Saved</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon-bg history-bg">
              <ion-icon :icon="timeOutline" class="stat-icon history-icon"></ion-icon>
            </div>
            <div class="stat-data">
              <span class="stat-number">{{ searchHistory.length }}</span>
              <span class="stat-label">Riwayat Cari</span>
            </div>
          </div>
        </div>

        <!-- Section Riwayat Pencarian -->
        <div class="section-card">
          <div class="section-header">
            <ion-icon :icon="timeOutline" class="section-icon"></ion-icon>
            <h3 class="section-title">Riwayat Pencarian</h3>
          </div>

          <div v-if="searchHistory.length > 0" class="history-tags">
            <span 
              v-for="(item, index) in searchHistory" 
              :key="index" 
              class="history-chip"
              @click="searchItem(item)"
            >
              {{ item }}
            </span>
          </div>
          <p v-else class="empty-text">Belum ada riwayat pencarian resep.</p>
        </div>

        <!-- Section Resep Favorit Terbaru -->
        <div class="section-card">
          <div class="section-header space-between">
            <div class="title-with-icon">
              <ion-icon :icon="heart" class="section-icon fav-color"></ion-icon>
              <h3 class="section-title">Resep Favorit Terbaru</h3>
            </div>
            <a @click="goToFavorites" class="link-all">LIHAT SEMUA</a>
          </div>

          <div v-if="recentFavorites.length > 0" class="favorites-list">
            <div 
              v-for="meal in recentFavorites" 
              :key="meal.idMeal" 
              class="favorite-item"
              @click="goToDetail(meal.idMeal)"
            >
              <img :src="meal.strMealThumb" :alt="meal.strMeal" class="meal-thumb" />
              <div class="meal-details">
                <h4 class="meal-name">{{ meal.strMeal }}</h4>
                <span class="meal-category">{{ meal.strCategory }}</span>
              </div>
              <ion-icon :icon="chevronForwardOutline" class="arrow-icon"></ion-icon>
            </div>
          </div>
          <p v-else class="empty-text">Belum ada resep favorit tersimpan.</p>
        </div>

      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonIcon 
} from '@ionic/vue';
import { 
  personCircleOutline, 
  createOutline, 
  heart, 
  timeOutline, 
  chevronForwardOutline 
} from 'ionicons/icons';

const router = useRouter();

const favoriteCount = ref(0);
const recentFavorites = ref<any[]>([]);
const searchHistory = ref<string[]>([]);

const loadData = () => {
  // Load Favorit
  const favSaved = localStorage.getItem('favorite_meals_data');
  if (favSaved) {
    const favorites = JSON.parse(favSaved);
    favoriteCount.value = favorites.length;
    recentFavorites.value = favorites.slice(0, 3); // Tampilkan 3 favorit terbaru
  } else {
    favoriteCount.value = 0;
    recentFavorites.value = [];
  }

  // Load Riwayat Pencarian
  const searchSaved = localStorage.getItem('search_history');
  if (searchSaved) {
    searchHistory.value = JSON.parse(searchSaved);
  } else {
    searchHistory.value = [];
  }
};

const goToDetail = (id: string) => {
  router.push(`/detail/${id}`);
};

const goToFavorites = () => {
  router.push('/tabs/favorites');
};

const searchItem = (keyword: string) => {
  router.push({ path: '/tabs/search', query: { q: keyword } });
};

onMounted(() => {
  loadData();
});
</script>

<style scoped>
/* Header Toolbar Oranye */
.custom-toolbar {
  --background: #ff5722;
  --color: #ffffff;
  padding-top: 4px;
  padding-bottom: 4px;
}

.main-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #ffffff;
}

/* Background Konten */
.history-content {
  --background: #f8fafc;
}

.main-container {
  max-width: 650px;
  margin: 0 auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Profile Card */
.profile-card {
  background: #ffffff;
  padding: 20px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
  border: 1px solid #f1f5f9;
}

.avatar-wrapper {
  margin-bottom: 8px;
}

.avatar-icon {
  font-size: 4rem;
  color: #ff5722;
}

.name-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.user-name {
  font-size: 1.25rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
}

.edit-icon {
  font-size: 1rem;
  color: #94a3b8;
  cursor: pointer;
}

.user-badge {
  display: inline-block;
  margin-top: 6px;
  background: #fff7ed;
  color: #ea580c;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid #ffedd5;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.stat-card {
  background: #ffffff;
  padding: 16px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
  border: 1px solid #f1f5f9;
}

.stat-icon-bg {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.fav-bg {
  background: #fff1f2;
}

.fav-icon {
  color: #e11d48;
}

.history-bg {
  background: #fff7ed;
}

.history-icon {
  color: #ea580c;
}

.stat-icon {
  font-size: 1.3rem;
}

.stat-data {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-size: 1.3rem;
  font-weight: 800;
  color: #0f172a;
  line-height: 1.2;
}

.stat-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #64748b;
}

/* Section Card General */
.section-card {
  background: #ffffff;
  padding: 18px;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
  border: 1px solid #f1f5f9;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.section-header.space-between {
  justify-content: space-between;
}

.title-with-icon {
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-icon {
  font-size: 1.1rem;
  color: #64748b;
}

.section-icon.fav-color {
  color: #e11d48;
}

.section-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.link-all {
  font-size: 0.75rem;
  font-weight: 800;
  color: #ea580c;
  cursor: pointer;
  letter-spacing: 0.5px;
}

.empty-text {
  font-size: 0.85rem;
  color: #94a3b8;
  margin: 0;
}

/* Chips Riwayat */
.history-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.history-chip {
  background: #f1f5f9;
  color: #334155;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.history-chip:hover {
  background: #e2e8f0;
}

/* List Favorit */
.favorites-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.favorite-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  background: #f8fafc;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s;
}

.favorite-item:active {
  background: #f1f5f9;
}

.meal-thumb {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  object-fit: cover;
}

.meal-details {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.meal-name {
  font-size: 0.88rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 2px 0;
  line-height: 1.3;
}

.meal-category {
  font-size: 0.75rem;
  color: #64748b;
  font-weight: 500;
}

.arrow-icon {
  font-size: 1.1rem;
  color: #94a3b8;
}
</style>
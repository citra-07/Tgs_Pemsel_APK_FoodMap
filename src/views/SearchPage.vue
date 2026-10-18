<template>
  <ion-page>
    <!-- Header Banner Oranye -->
    <div class="header-banner">
      <div class="header-content">
        <span class="header-icon">🔍</span>
        <h1 class="header-title">Cari Makanan</h1>
      </div>
    </div>

    <ion-content class="search-content">
      <!-- Input Search Box -->
      <div class="search-box-container">
        <div class="search-input-wrapper">
          <span class="search-icon">🔎</span>
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Cari nama resep atau makanan..." 
            class="search-input"
            @input="handleSearch"
          />
          <button v-if="searchQuery" class="clear-btn" @click="clearSearch">✕</button>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="loading-container">
        <ion-spinner name="crescent" color="primary"></ion-spinner>
      </div>

      <!-- Hasil Pencarian -->
      <div v-else-if="meals.length > 0" class="meals-grid">
        <div 
          v-for="meal in meals" 
          :key="meal.idMeal" 
          class="meal-card"
          @click="goToDetail(meal.idMeal)"
        >
          <div class="image-wrapper">
            <img :src="meal.strMealThumb" :alt="meal.strMeal" class="meal-img" />
          </div>
          <div class="meal-info">
            <h4 class="meal-name">{{ meal.strMeal }}</h4>
            <span class="meal-tag">🍲 {{ meal.strCategory || 'Resep' }}</span>
          </div>
        </div>
      </div>

      <!-- Empty State / Tidak Ditemukan -->
      <div v-else-if="searched && meals.length === 0" class="empty-state">
        <span class="empty-icon">🥣</span>
        <p>Tidak ada resep yang cocok dengan "<strong>{{ searchQuery }}</strong>"</p>
      </div>

      <!-- State Awal Sebelum Ketik -->
      <div v-else class="empty-state">
        <span class="empty-icon">🍳</span>
        <p>Ketik nama resep atau bahan makanan di atas untuk mencari.</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { IonPage, IonContent, IonSpinner } from '@ionic/vue';
import { FoodApi } from '@/services/api';

const router = useRouter();

const searchQuery = ref('');
const meals = ref<any[]>([]);
const loading = ref(false);
const searched = ref(false);
let searchTimeout: any = null;

// Fungsi Pencarian
const handleSearch = () => {
  if (searchTimeout) clearTimeout(searchTimeout);

  if (!searchQuery.value.trim()) {
    meals.value = [];
    searched.value = false;
    return;
  }

  // Debounce agar tidak menembak API terlalu sering saat mengetik
  searchTimeout = setTimeout(async () => {
    loading.value = true;
    searched.value = true;
    try {
      // Menggunakan fungsi searchMeals / getMealsByCategory
      const result = await FoodApi.searchMeals(searchQuery.value);
      if (result && result.length > 0) {
        meals.value = result;
      } else {
        meals.value = await FoodApi.getMealsByCategory(searchQuery.value);
      }
    } catch (err) {
      console.error('Error during search:', err);
      meals.value = [];
    } finally {
      loading.value = false;
    }
  }, 400);
};

const clearSearch = () => {
  searchQuery.value = '';
  meals.value = [];
  searched.value = false;
};

const goToDetail = (id: string) => {
  router.push(`/detail/${id}`);
};
</script>

<style scoped>
.search-content {
  --background: #f8fafc;
}

.header-banner {
  background: #ff5722;
  padding: 14px 20px;
  color: #ffffff;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-title {
  font-size: 1.3rem;
  font-weight: 800;
  margin: 0;
  color: #ffffff;
}

.header-icon {
  font-size: 1.2rem;
}

.search-box-container {
  padding: 16px;
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 10px 14px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
}

.search-icon {
  font-size: 1.1rem;
  margin-right: 10px;
}

.search-input {
  border: none;
  outline: none;
  width: 100%;
  font-size: 0.95rem;
  color: #1e293b;
  background: transparent;
}

.clear-btn {
  background: #e2e8f0;
  border: none;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  color: #64748b;
  cursor: pointer;
}

.meals-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  padding: 0 16px 24px 16px;
}

.meal-card {
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  transition: transform 0.2s ease;
}

.meal-card:active {
  transform: scale(0.98);
}

.image-wrapper {
  width: 100%;
  height: 120px;
  overflow: hidden;
}

.meal-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.meal-info {
  padding: 12px;
}

.meal-name {
  font-size: 0.88rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 6px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.3;
}

.meal-tag {
  font-size: 0.72rem;
  color: #64748b;
  font-weight: 500;
}

.loading-container {
  display: flex;
  justify-content: center;
  padding: 40px 0;
}

.empty-state {
  text-align: center;
  padding: 50px 20px;
  color: #94a3b8;
}

.empty-icon {
  font-size: 2.8rem;
  display: block;
  margin-bottom: 10px;
}
</style>
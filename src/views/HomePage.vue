<template>
  <ion-page>
    <!-- Header FoodMap -->
    <div class="header-banner">
      <div class="header-content">
        <span class="header-icon">🔍</span>
        <h1 class="header-title">FoodMap</h1>
      </div>
    </div>

    <ion-content class="home-content">
      <!-- Banner Promosi / Hero -->
      <div class="hero-card">
        <div class="hero-text">
          <h2>🍳 Temukan Resep Lezat</h2>
          <p>Jelajahi ribuan kuliner favoritmu hari ini</p>
        </div>
      </div>

      <!-- Kategori Populer -->
      <div class="section-container">
        <h3 class="section-title">🏷️ Kategori Populer</h3>
        <div class="horizontal-scroll">
          <button 
            class="chip-btn" 
            :class="{ active: selectedCategory === '' }"
            @click="selectCategory('')"
          >
            🍽️ Semua
          </button>
          <button 
            v-for="cat in categories" 
            :key="cat.strCategory"
            class="chip-btn" 
            :class="{ active: selectedCategory === cat.strCategory }"
            @click="selectCategory(cat.strCategory)"
          >
            {{ getCategoryIcon(cat.strCategory) }} {{ cat.strCategory }}
          </button>
        </div>
      </div>

      <!-- Rekomendasi Resep Header -->
      <div class="section-header">
        <h3 class="section-title">👨‍🍳 Rekomendasi Resep</h3>
        <span class="count-badge">{{ meals.length }} Menu</span>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="loading-container">
        <ion-spinner name="crescent" color="primary"></ion-spinner>
      </div>

      <!-- Grid Daftar Makanan -->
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
            <span class="meal-tag">🍲 Resep Pilihan</span>
          </div>
        </div>
      </div>

      <!-- Empty State / Tidak Ditemukan -->
      <div v-else class="empty-state">
        <span class="empty-icon">🍽️</span>
        <p>Resep tidak ditemukan untuk kategori ini.</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { IonPage, IonContent, IonSpinner } from '@ionic/vue';
import { FoodApi } from '@/services/api';

const router = useRouter();

const categories = ref<any[]>([]);
const meals = ref<any[]>([]);
const selectedCategory = ref('');
const loading = ref(false);

// Pemetaan Ikon untuk Setiap Kategori
const getCategoryIcon = (categoryName: string) => {
  const icons: Record<string, string> = {
    Beef: '🥩',
    Chicken: '🍗',
    Dessert: '🍰',
    Seafood: '🦐',
    Vegetarian: '🥗',
    Pasta: '🍝',
    Pork: '🥓',
    Side: '🍟',
    Starter: 'Soup',
    Vegan: '🌱',
    Breakfast: '🍳',
    Goat: '🐐',
    Lamb: '🍖',
    Miscellaneous: '🍲'
  };
  return icons[categoryName] || '🍔';
};

// Fungsi Memilih Kategori
const selectCategory = async (categoryName: string) => {
  selectedCategory.value = categoryName;
  await fetchMeals();
};

// Ambil Makanan dari API
const fetchMeals = async () => {
  loading.value = true;
  try {
    if (selectedCategory.value) {
      meals.value = await FoodApi.getMealsByCategory(selectedCategory.value);
    } else {
      meals.value = await FoodApi.getAllMeals();
    }
  } catch (err) {
    console.error('Error fetching meals:', err);
    meals.value = [];
  } finally {
    loading.value = false;
  }
};

// Memuat Kategori & Resep Awal Saat Halaman Dibuka
const initHome = async () => {
  loading.value = true;
  try {
    const catData = await FoodApi.getCategories();
    categories.value = catData;
    await fetchMeals(); // Memastikan resep utama langsung muncul
  } catch (err) {
    console.error('Error initializing Home:', err);
  } finally {
    loading.value = false;
  }
};

const goToDetail = (id: string) => {
  router.push(`/detail/${id}`);
};

onMounted(() => {
  initHome();
});
</script>

<style scoped>
.home-content {
  --background: #f8fafc;
}

/* Header Banner Oranye */
.header-banner {
  background: #ff5622;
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

/* Hero / Card Promosi */
.hero-card {
  background: linear-gradient(135deg, #6943ff 0%, #0e226a 100%);
  margin: 16px;
  padding: 24px 20px;
  border-radius: 20px;
  color: #ffffff;
  box-shadow: 0 8px 20px rgba(255, 87, 34, 0.25);
}

.hero-text h2 {
  margin: 0 0 6px 0;
  font-size: 1.35rem;
  font-weight: 800;
}

.hero-text p {
  margin: 0;
  font-size: 0.88rem;
  opacity: 0.95;
}

/* Section General */
.section-container {
  padding: 0 16px;
  margin-bottom: 12px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  margin-top: 20px;
  margin-bottom: 12px;
}

.section-title {
  font-size: 1rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
}

.count-badge {
  font-size: 0.8rem;
  font-weight: 700;
  color: #ff5722;
}

/* Scroll Horizontal Kategori */
.horizontal-scroll {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding: 8px 0;
  -webkit-overflow-scrolling: touch;
}

.horizontal-scroll::-webkit-scrollbar {
  display: none;
}

.chip-btn {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 8px 16px;
  font-weight: 600;
  font-size: 0.85rem;
  color: #475569;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.chip-btn.active {
  background: #ff5722;
  color: #ffffff;
  border-color: #ff5722;
  box-shadow: 0 4px 12px rgba(255, 87, 34, 0.3);
}

/* Grid Resep Makanan */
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

/* State Loading & Kosong */
.loading-container {
  display: flex;
  justify-content: center;
  padding: 40px 0;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #94a3b8;
}

.empty-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 8px;
}
</style>
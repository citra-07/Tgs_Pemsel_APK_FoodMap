<template>
  <ion-page>
    <ion-content class="detail-content" v-if="meal">
      <!-- Main Centered Container -->
      <div class="main-container">
        
        <!-- Header Bar (Navigasi & Favorit) -->
        <div class="detail-header-bar">
          <button class="nav-btn back-btn" @click="goBack">
            <span class="icon">←</span>
          </button>

          <button 
            class="nav-btn favorite-btn" 
            :class="{ active: isFavorite }" 
            @click="toggleFavorite"
          >
            <span class="heart-icon">{{ isFavorite ? '❤️' : '🤍' }}</span>
          </button>
        </div>

        <!-- Circle Image -->
        <div class="hero-image-container">
          <div class="image-frame">
            <img :src="meal.strMealThumb" :alt="meal.strMeal" class="detail-img" />
          </div>
        </div>

        <!-- Detail Info Resep -->
        <div class="meal-header-info">
          <h1 class="meal-title">{{ meal.strMeal }}</h1>
          <div class="badges-container">
            <span class="badge category">{{ meal.strCategory }}</span>
            <span class="badge area">{{ meal.strArea }}</span>
          </div>
        </div>

        <!-- Tombol Tutorial YouTube -->
        <div v-if="meal.strYoutube" class="action-container">
          <a :href="meal.strYoutube" target="_blank" class="yt-button">
            ▶ Tonton Tutorial di YouTube
          </a>
        </div>

        <!-- Section Bahan-Bahan -->
        <div class="ingredients-section">
          <h3 class="section-title">Bahan-Bahan</h3>
          <div class="ingredients-list">
            <div 
              v-for="(item, index) in ingredients" 
              :key="index" 
              class="ingredient-card"
            >
              <div class="ingredient-info">
                <span class="check-icon">✓</span>
                <span class="ingredient-name">{{ item.ingredient }}</span>
              </div>
              <span class="ingredient-measure">{{ item.measure }}</span>
            </div>
          </div>
        </div>

        <!-- Section Langkah Pembuatan -->
        <div v-if="formattedInstructions.length > 0" class="instructions-section">
          <h3 class="section-title">Langkah Pembuatan</h3>
          <div class="steps-container">
            <div 
              v-for="(step, index) in formattedInstructions" 
              :key="index" 
              class="step-card"
            >
              <div class="step-number">{{ index + 1 }}</div>
              <div class="step-text">{{ step }}</div>
            </div>
          </div>
        </div>

      </div>
    </ion-content>

    <!-- Loading State -->
    <div v-else class="loading-container">
      <ion-spinner name="crescent" color="primary"></ion-spinner>
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { IonPage, IonContent, IonSpinner } from '@ionic/vue';
import { FoodApi } from '@/services/api';

const route = useRoute();
const router = useRouter();

const meal = ref<any>(null);
const isFavorite = ref(false);

const getFavorites = (): any[] => {
  const saved = localStorage.getItem('favorite_meals_data');
  return saved ? JSON.parse(saved) : [];
};

const checkFavoriteStatus = (id: string) => {
  const favorites = getFavorites();
  isFavorite.value = favorites.some((item: any) => item.idMeal === id);
};

const toggleFavorite = () => {
  if (!meal.value) return;
  let favorites = getFavorites();

  if (isFavorite.value) {
    favorites = favorites.filter((item: any) => item.idMeal !== meal.value.idMeal);
    isFavorite.value = false;
  } else {
    favorites.push({
      idMeal: meal.value.idMeal,
      strMeal: meal.value.strMeal,
      strMealThumb: meal.value.strMealThumb,
      strCategory: meal.value.strCategory
    });
    isFavorite.value = true;
  }

  localStorage.setItem('favorite_meals_data', JSON.stringify(favorites));
};

const ingredients = computed(() => {
  if (!meal.value) return [];
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal.value[`strIngredient${i}`];
    const measure = meal.value[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== '') {
      list.push({ ingredient, measure });
    }
  }
  return list;
});

// Memproses teks instruksi dari API agar terpisah rapi untuk semua resep makanan
const formattedInstructions = computed(() => {
  if (!meal.value?.strInstructions) return [];
  
  const rawText = meal.value.strInstructions;

  // Pisahkan berdasarkan titik, baris baru, atau pola angka (cth: STEP 1, 1.)
  const lines = rawText
    .split(/(?:\r?\n)+|(?<=\.)\s+(?=[A-Z0-9])/)
    .map((s: string) => s.trim())
    .filter((s: string) => s.length > 2);

  return lines;
});

const goBack = () => {
  router.back();
};

onMounted(async () => {
  const mealId = route.params.id as string;
  if (mealId) {
    meal.value = await FoodApi.getMealById(mealId);
    checkFavoriteStatus(mealId);
  }
});
</script>

<style scoped>
/* Background Pink Asli */
.detail-content {
  --background: #fff0f0;
}

/* Container Terpusat */
.main-container {
  max-width: 650px;
  margin: 0 auto;
  padding-bottom: 40px;
}

/* Header Bar */
.detail-header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px 8px 20px;
}

.nav-btn {
  background: #ffffff;
  border: 1px solid #fecdd3;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.nav-btn:active {
  transform: scale(0.92);
}

.icon {
  font-size: 1.1rem;
  font-weight: bold;
  color: #1e293b;
}

.heart-icon {
  font-size: 1.2rem;
  line-height: 1;
}

.favorite-btn.active {
  background: #ffe4e6;
  border-color: #fda4af;
}

.hero-image-container {
  display: flex;
  justify-content: center;
  padding-top: 10px;
  padding-bottom: 10px;
}

.image-frame {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #ffffff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
}

.detail-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.meal-header-info {
  text-align: center;
  padding: 0 16px;
}

.meal-title {
  font-size: 1.5rem;
  font-weight: 800;
  margin: 10px 0;
  color: #0f172a;
}

.badges-container {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 16px;
}

.badge {
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #ffffff;
}

.badge.category {
  background: #c62828;
}

.badge.area {
  background: #e57373;
}

.action-container {
  padding: 0 16px;
  margin-bottom: 24px;
}

.yt-button {
  display: block;
  width: 100%;
  padding: 12px;
  background: #c62828;
  color: #ffffff;
  text-align: center;
  border-radius: 24px;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.88rem;
  box-shadow: 0 4px 10px rgba(198, 40, 40, 0.25);
}

/* Section Titles */
.ingredients-section, .instructions-section {
  padding: 0 16px 20px 16px;
}

.section-title {
  font-size: 1rem;
  font-weight: 800;
  color: #1e293b;
  margin-bottom: 14px;
  letter-spacing: -0.2px;
}

/* Desain Bahan-Bahan */
.ingredients-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ingredient-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
  border: 1px solid #f1f5f9;
}

.ingredient-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.check-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  background: #ffe4e6;
  color: #e11d48;
  border-radius: 50%;
  font-size: 0.75rem;
  font-weight: bold;
}

.ingredient-name {
  color: #334155;
  font-weight: 600;
  font-size: 0.9rem;
}

.ingredient-measure {
  color: #c62828;
  font-weight: 700;
  font-size: 0.85rem;
  background: #fff1f2;
  padding: 4px 10px;
  border-radius: 8px;
}

/* Desain Langkah Pembuatan */
.steps-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.step-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  background: #ffffff;
  padding: 16px;
  border-radius: 14px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
}

.step-number {
  min-width: 28px;
  height: 28px;
  background: #c62828;
  color: #ffffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  font-weight: 800;
  flex-shrink: 0;
  margin-top: 2px;
}

.step-text {
  font-size: 0.9rem;
  line-height: 1.6;
  color: #334155;
  font-weight: 500;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
</style>
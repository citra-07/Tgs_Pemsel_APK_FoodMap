<template>
  <ion-page>
    <!-- Header Banner Oranye (Sesuai Gambar Referensi Kamu) -->
    <div class="filter-header-banner">
      <div class="banner-title">
        <span class="icon">🎛️</span>
        <h1>Filter Spesifik</h1>
      </div>
    </div>

    <ion-content class="filter-content">
      <!-- Section Asal Kuliner (Negara) -->
      <div class="filter-group">
        <h3 class="group-title">🌍 Asal Kuliner (Negara)</h3>
        <div class="horizontal-scroll">
          <button 
            class="chip-btn" 
            :class="{ active: selectedArea === '' && selectedCategory === '' }"
            @click="selectArea('')"
          >
            Semua
          </button>

          <!-- Hanya Menampilkan Negara yang BENAR-BENAR Memiliki Makanan -->
          <button 
            v-for="area in validAreas" 
            :key="area.strArea"
            class="chip-btn" 
            :class="{ active: selectedArea === area.strArea }"
            @click="selectArea(area.strArea)"
          >
            {{ area.strArea }}
          </button>
        </div>
      </div>

      <!-- Section Jenis Makanan (Kategori) -->
      <div class="filter-group ion-margin-top">
        <h3 class="group-title">🥩 Jenis Makanan</h3>
        <div class="horizontal-scroll">
          <button 
            class="chip-btn" 
            :class="{ active: selectedCategory === '' && selectedArea === '' }"
            @click="selectCategory('')"
          >
            Semua
          </button>

          <button 
            v-for="cat in categories" 
            :key="cat.strCategory"
            class="chip-btn dark" 
            :class="{ active: selectedCategory === cat.strCategory }"
            @click="selectCategory(cat.strCategory)"
          >
            {{ cat.strCategory }}
          </button>
        </div>
      </div>

      <hr class="divider" />

      <!-- Keterangan Hasil Filter -->
      <div class="result-info">
        <p>Hasil untuk: <strong>{{ filterTitle }}</strong></p>
      </div>

      <!-- Loading Indicator -->
      <div v-if="loading" class="ion-text-center ion-padding">
        <ion-spinner name="crescent" color="primary"></ion-spinner>
      </div>

      <!-- Daftar Makanan Hasil Filter -->
      <div v-else-if="meals.length > 0" class="meals-grid">
        <div 
          v-for="meal in meals" 
          :key="meal.idMeal" 
          class="meal-card"
          @click="goToDetail(meal.idMeal)"
        >
          <img :src="meal.strMealThumb" :alt="meal.strMeal" class="meal-img" />
          <div class="meal-info">
            <h4 class="meal-name">{{ meal.strMeal }}</h4>
          </div>
        </div>
      </div>

      <div v-else class="ion-text-center ion-padding text-empty">
        <p>Tidak ada resep ditemukan untuk filter ini.</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { IonPage, IonContent, IonSpinner } from '@ionic/vue';
import { FoodApi } from '@/services/api';

const router = useRouter();

const validAreas = ref<any[]>([]); // Daftar negara yang ada resepnya saja
const categories = ref<any[]>([]);
const meals = ref<any[]>([]);

const selectedArea = ref('');
const selectedCategory = ref('');
const loading = ref(false);

const filterTitle = computed(() => {
  if (selectedArea.value) return `Kuliner ${selectedArea.value}`;
  if (selectedCategory.value) return `Kategori ${selectedCategory.value}`;
  return 'Semua Makanan';
});

const selectArea = async (areaName: string) => {
  selectedArea.value = areaName;
  selectedCategory.value = '';
  await fetchFilteredMeals();
};

const selectCategory = async (categoryName: string) => {
  selectedCategory.value = categoryName;
  selectedArea.value = '';
  await fetchFilteredMeals();
};

const fetchFilteredMeals = async () => {
  loading.value = true;
  try {
    if (selectedArea.value) {
      meals.value = await FoodApi.getMealsByArea(selectedArea.value);
    } else if (selectedCategory.value) {
      meals.value = await FoodApi.getMealsByCategory(selectedCategory.value);
    } else {
      meals.value = await FoodApi.getAllMeals();
    }
  } catch (err) {
    console.error('Error fetching meals:', err);
  } finally {
    loading.value = false;
  }
};

// Ambil dan saring daftar negara yang valid
const loadFilters = async () => {
  loading.value = true;
  try {
    const [areaData, catData] = await Promise.all([
      FoodApi.getAreas(),
      FoodApi.getCategories()
    ]);

    categories.value = catData;

    // Pengecekan: Hanya ambil negara yang mengembalikan setidaknya 1 resep
    const checkedAreas = await Promise.all(
      areaData.map(async (area: any) => {
        const areaMeals = await FoodApi.getMealsByArea(area.strArea);
        if (areaMeals && areaMeals.length > 0) {
          return area;
        }
        return null;
      })
    );

    // Filter keluar nilai null
    validAreas.value = checkedAreas.filter((item) => item !== null);

    await fetchFilteredMeals();
  } catch (err) {
    console.error('Error loading filters:', err);
  } finally {
    loading.value = false;
  }
};

const goToDetail = (id: string) => {
  router.push(`/detail/${id}`);
};

onMounted(() => {
  loadFilters();
});
</script>

<style scoped>
.filter-content {
  --background: #fdfdfd;
}

.filter-header-banner {
  background: #ff5722;
  padding: 16px 20px;
  color: #ffffff;
}

.banner-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.banner-title h1 {
  font-size: 1.25rem;
  font-weight: 800;
  margin: 0;
}

.banner-title .icon {
  font-size: 1.3rem;
}

.filter-group {
  padding: 12px 16px 0 16px;
}

.group-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 10px 0;
}

.horizontal-scroll {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
  -webkit-overflow-scrolling: touch;
}

.horizontal-scroll::-webkit-scrollbar {
  display: none;
}

.chip-btn {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 8px 18px;
  font-weight: 600;
  font-size: 0.85rem;
  color: #334155;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.chip-btn.active {
  background: #ff5722;
  color: #ffffff;
  border-color: #ff5722;
  box-shadow: 0 4px 10px rgba(255, 87, 34, 0.3);
}

.chip-btn.dark.active {
  background: #2b2e3a;
  color: #ffffff;
  border-color: #2b2e3a;
  box-shadow: 0 4px 10px rgba(43, 46, 58, 0.3);
}

.divider {
  border: none;
  border-top: 1px solid #f1f5f9;
  margin: 16px 0;
}

.result-info {
  padding: 0 16px;
  font-size: 0.9rem;
  color: #475569;
}

.meals-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 16px;
}

.meal-card {
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  cursor: pointer;
}

.meal-img {
  width: 100%;
  height: 120px;
  object-fit: cover;
}

.meal-info {
  padding: 10px;
}

.meal-name {
  font-size: 0.85rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.text-empty {
  color: #94a3b8;
  font-size: 0.88rem;
}
</style>
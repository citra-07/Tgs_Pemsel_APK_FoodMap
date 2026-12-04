<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar color="primary">
        <ion-title>Resep Favorit</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding background-light">
      <div v-if="favorites.length === 0" class="ion-text-center ion-padding empty-state">
        <ion-icon :icon="heartOutline" class="empty-icon"></ion-icon>
        <h3>Belum Ada Favorit</h3>
        <p>Simpan resep favoritmu dari halaman detail resep.</p>
      </div>

      <div v-else class="fav-grid">
        <div 
          v-for="item in favorites" 
          :key="item.idMeal" 
          class="fav-card"
          @click="openDetail(item.idMeal)"
        >
          <img :src="item.strMealThumb" :alt="item.strMeal" />
          <div class="fav-body">
            <h3>{{ item.strMeal }}</h3>
            <ion-button fill="clear" color="danger" size="small" @click.stop="removeFav(item.idMeal)">
              Hapus
            </ion-button>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { onIonViewWillEnter, onIonViewDidEnter } from '@ionic/vue';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
  IonButton, IonIcon 
} from '@ionic/vue';
import { heartOutline } from 'ionicons/icons';

const router = useRouter();
const favorites = ref<any[]>([]);

const loadFavorites = () => {
  try {
    let itemsFound: any[] = [];

    // 1. Pindai otomatis seluruh localStorage mencari kunci favorit yang dipakai halaman Riwayat/Detail
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.toLowerCase().includes('fav') || key.toLowerCase().includes('like'))) {
        const val = localStorage.getItem(key);
        if (val) {
          try {
            const parsed = JSON.parse(val);
            if (Array.isArray(parsed) && parsed.length > 0) {
              itemsFound = parsed;
              break;
            } else if (typeof parsed === 'object' && parsed !== null) {
              const vals = Object.values(parsed);
              if (vals.length > 0) {
                itemsFound = vals;
                break;
              }
            }
          } catch (e) {
            // Lanjut jika isi key bukan JSON
          }
        }
      }
    }

    // 2. Format ulang data agar pasti dapat dibaca oleh template
    favorites.value = itemsFound.map((item: any) => {
      if (typeof item === 'string' || typeof item === 'number') {
        return { idMeal: String(item), strMeal: 'Resep ' + item, strMealThumb: '' };
      }
      return {
        ...item,
        idMeal: item.idMeal || item.id || item.mealId || String(Math.random()),
        strMeal: item.strMeal || item.title || item.name || 'Resep Favorit',
        strMealThumb: item.strMealThumb || item.image || item.thumb || ''
      };
    });
  } catch (e) {
    favorites.value = [];
  }
};

onMounted(() => {
  loadFavorites();
});

onIonViewWillEnter(() => {
  loadFavorites();
});

onIonViewDidEnter(() => {
  loadFavorites();
});

const removeFav = (id: string) => {
  favorites.value = favorites.value.filter(item => item.idMeal !== id && item.id !== id);
  
  // Hapus item dari penyimpanan localStorage
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && (key.toLowerCase().includes('fav') || key.toLowerCase().includes('like'))) {
      const val = localStorage.getItem(key);
      if (val) {
        try {
          const parsed = JSON.parse(val);
          if (Array.isArray(parsed)) {
            const updated = parsed.filter((item: any) => (item.idMeal || item.id) !== id);
            localStorage.setItem(key, JSON.stringify(updated));
          } else if (typeof parsed === 'object') {
            delete parsed[id];
            localStorage.setItem(key, JSON.stringify(parsed));
          }
        } catch (e) {}
      }
    }
  }
};

const openDetail = (id: string) => {
  router.push(`/detail/${id}`);
};
</script>

<style scoped>
.empty-state {
  margin-top: 80px;
  color: #888;
}
.empty-icon {
  font-size: 4rem;
  color: #ccc;
}
.fav-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
.fav-card {
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}
.fav-card img {
  width: 100%;
  height: 110px;
  object-fit: cover;
}
.fav-body {
  padding: 8px 12px;
}
.fav-body h3 {
  font-size: 0.85rem;
  font-weight: 700;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
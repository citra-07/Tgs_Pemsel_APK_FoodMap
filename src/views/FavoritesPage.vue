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
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { onIonViewWillEnter } from '@ionic/vue';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
  IonButton, IonIcon 
} from '@ionic/vue';
import { heartOutline } from 'ionicons/icons';

const router = useRouter();
const favorites = ref<any[]>([]);

onIonViewWillEnter(() => {
  loadFavorites();
});

const loadFavorites = () => {
  favorites.value = JSON.parse(localStorage.getItem('foodmap_favorites') || '[]');
};

const removeFav = (id: string) => {
  favorites.value = favorites.value.filter(item => item.idMeal !== id);
  localStorage.setItem('foodmap_favorites', JSON.stringify(favorites.value));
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
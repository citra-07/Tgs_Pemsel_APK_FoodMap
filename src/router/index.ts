import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import TabsPage from '@/views/TabsPage.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/tabs/home'
  },
  {
    path: '/tabs/',
    component: TabsPage,
    children: [
      {
        path: '',
        redirect: '/tabs/home'
      },
      {
        path: 'home',
        component: () => import('@/views/HomePage.vue')
      },
      {
        path: 'favorites',
        component: () => import('@/views/FavoritesPage.vue')
      },
      {
        path: 'history',
        component: () => import('@/views/FoodHistoryPage.vue')
      },
      {
        path: 'search',
        component: () => import('@/views/SearchPage.vue')
      },
      {
        path: 'filter',
        component: () => import('@/views/FilterPage.vue')
      }
    ]
  },
  {
    path: '/detail/:id',
    component: () => import('@/views/DetailPage.vue')
  },
  {
    path: '/recipe/:id',
    component: () => import('@/views/DetailPage.vue')
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;
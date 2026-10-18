  export interface FoodItem {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
}

const FAVORITES_KEY = 'foodmap_favorites';
const HISTORY_KEY = 'foodmap_history';

// EKSPOR UTAMA YANG DICARI OLEH DetailPage.vue
export const StorageService = {
  // --- FAVORIT ---
  getFavorites(): FoodItem[] {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  },

  addFavorite(food: FoodItem): boolean {
    const favorites = this.getFavorites();
    const exists = favorites.some((item) => item.idMeal === food.idMeal);
    if (!exists) {
      favorites.push(food);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      return true;
    }
    return false;
  },

  removeFavorite(idMeal: string): void {
    let favorites = this.getFavorites();
    favorites = favorites.filter((item) => item.idMeal !== idMeal);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  },

  isFavorite(idMeal: string): boolean {
    const favorites = this.getFavorites();
    return favorites.some((item) => item.idMeal === idMeal);
  },

  // --- RIWAYAT PENCHARIAN ---
  getHistory(): string[] {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  },

  addHistory(query: string): void {
    if (!query.trim()) return;
    let history = this.getHistory();
    history = history.filter((q) => q.toLowerCase() !== query.toLowerCase());
    history.unshift(query);
    if (history.length > 10) history.pop();
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  },

  clearHistory(): void {
    localStorage.removeItem(HISTORY_KEY);
  }
};

// Ekspor default agar mendukung format import apa pun
export default StorageService;
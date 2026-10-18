const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const FoodApi = {
  // Ambil semua daftar Negara (Area)
  async getAreas() {
    try {
      const response = await fetch(`${BASE_URL}/list.php?a=list`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error fetching areas:', error);
      return [];
    }
  },

  // Ambil semua daftar Kategori
  async getCategories() {
    try {
      const response = await fetch(`${BASE_URL}/list.php?c=list`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  },

  // Ambil resep berdasarkan Negara
  async getMealsByArea(area: string) {
    try {
      const response = await fetch(`${BASE_URL}/filter.php?a=${encodeURIComponent(area)}`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error fetching meals by area:', error);
      return [];
    }
  },

  // Ambil resep berdasarkan Kategori
  async getMealsByCategory(category: string) {
    try {
      const response = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error fetching meals by category:', error);
      return [];
    }
  },

  // Alias untuk kompatibilitas pencarian
  async getFoodsByCategory(category: string) {
    return this.getMealsByCategory(category);
  },

  // Search resep berdasarkan nama/kata kunci
  async searchMeals(query: string) {
    try {
      const response = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(query)}`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error searching meals:', error);
      return [];
    }
  },

  // Ambil resep default
  async getAllMeals() {
    try {
      const response = await fetch(`${BASE_URL}/search.php?s=`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error fetching all meals:', error);
      return [];
    }
  },

  // Detail resep berdasarkan ID
  async getMealById(id: string) {
    try {
      const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
      const data = await response.json();
      return data.meals ? data.meals[0] : null;
    } catch (error) {
      console.error('Error fetching meal by id:', error);
      return null;
    }
  }
};
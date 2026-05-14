import { create } from 'zustand';

interface Store {
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
}

export const useStore = create<Store>(function(set, get) {
  const loadFavorites = function() {
    try {
      const saved = localStorage.getItem('favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  };

  const saveFavorites = function(favorites: string[]) {
    try {
      localStorage.setItem('favorites', JSON.stringify(favorites));
    } catch {
      console.error('Failed to save favorites');
    }
  };

  return {
    favorites: loadFavorites(),

    toggleFavorite: function(productId: string) {
      const currentFavorites = get().favorites;
      let newFavorites: string[];

      if (currentFavorites.includes(productId)) {
        newFavorites = currentFavorites.filter(function(id) {
          return id !== productId;
        });
      } else {
        newFavorites = [...currentFavorites, productId];
      }

      saveFavorites(newFavorites);
      set({ favorites: newFavorites });
    },

    isFavorite: function(productId: string) {
      return get().favorites.includes(productId);
    },
  };
});

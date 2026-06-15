import { create } from "zustand";

interface FavoritesState {
  favoriteIds: string[];
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteIds: [],
  toggleFavorite: (productId) => {
    set((state) => {
      if (state.favoriteIds.includes(productId)) {
        return { favoriteIds: state.favoriteIds.filter((id) => id !== productId) };
      } else {
        return { favoriteIds: [...state.favoriteIds, productId] };
      }
    });
  },
  isFavorite: (productId) => get().favoriteIds.includes(productId),
}));

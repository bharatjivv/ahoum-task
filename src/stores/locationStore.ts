import { create } from "zustand";

interface LocationState {
  zone: string;
  area: string;
  setLocation: (zone: string, area: string) => void;
}

export const useLocationStore = create<LocationState>((set) => ({
  zone: "Banoasree",
  area: "Dhaka",
  setLocation: (zone, area) => set({ zone, area }),
}));

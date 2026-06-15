import { create } from "zustand";
import { OrderStatus } from "../types";

interface OrderState {
  lastOrderStatus: OrderStatus | null;
  setOrderStatus: (status: OrderStatus | null) => void;
}

export const useOrderStore = create<OrderState>((set) => ({
  lastOrderStatus: null,
  setOrderStatus: (status) => set({ lastOrderStatus: status }),
}));

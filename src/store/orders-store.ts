import { create } from "zustand";
import { MyOrdersResponse, MyOrder } from "@/src/types/order";
import { getMyOrders } from "@/src/lib/api/orders";

interface OrdersState {
  orders: MyOrder[];
  count: number;
  next: string | null;
  previous: string | null;
  isLoading: boolean;
  error: string | null;

  loadOrders: () => Promise<void>;
  refresh: () => Promise<void>;
  getOrderById: (uuid: string) => MyOrder | undefined;
  setOrdersState: (payload: MyOrdersResponse) => void;
}

export const useOrdersStore = create<OrdersState>((set, get) => ({
  orders: [],
  count: 0,
  next: null,
  previous: null,
  isLoading: false,
  error: null,

  setOrdersState: (payload: MyOrdersResponse) => {
    set({
      orders: payload.results || [],
      count: payload.count || 0,
      next: payload.next || null,
      previous: payload.previous || null,
      error: null,
    });
  },

  loadOrders: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await getMyOrders();
      if (response) {
        set({
          orders: response.results || [],
          count: response.count || 0,
          next: response.next || null,
          previous: response.previous || null,
        });
      }
    } catch (err: unknown) {
      console.error("Error loading orders:", err);
      set({ error: (err as Error)?.message || "Failed to load orders" });
    } finally {
      set({ isLoading: false });
    }
  },

  refresh: async () => {
    await get().loadOrders();
  },

  getOrderById: (uuid: string) => {
    return get().orders.find((o) => o.uuid === uuid);
  },
}));

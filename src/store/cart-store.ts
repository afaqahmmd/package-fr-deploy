import { create } from "zustand";
import { persist } from "zustand/middleware";
import { updateCartQuantity, removeFromCart, getCart, addToCart } from "@/src/lib/api/cart";

export interface CartItem {
    id: string; // product UUID
    name: string;
    price: number;
    discounted_price: number;
    quantity: number;
    image?: string;
    stock?: number;
}

interface CartState {
    items: CartItem[];
    isLoading: boolean;
    error: string | null;
    lastSyncedAt: number | null;

    // Actions
    addItem: (item: Omit<CartItem, "quantity">, isAuthenticated: boolean) => Promise<void>;
    removeItem: (id: string, isAuthenticated: boolean) => Promise<void>;
    decrementItem: (id: string, isAuthenticated: boolean) => Promise<void>;
    updateQuantity: (id: string, quantity: number, isAuthenticated: boolean) => Promise<void>;
    clearCart: () => void;

    // Sync functions
    syncWithBackend: (isAuthenticated: boolean) => Promise<void>;
    fetchCartFromBackend: () => Promise<void>;

    // Getters
    getTotalItems: () => number;
    getTotalPrice: () => number;
    getItemQuantity: (id: string) => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            isLoading: false,
            error: null,
            lastSyncedAt: null,

            addItem: async (item, isAuthenticated) => {
                const state = get();
                const existingItem = state.items.find((i) => i.id === item.id);

                console.log("EXISTING ITEMS ::: ", existingItem)

                if (existingItem) {
                    // Increment quantity
                    const newQuantity = existingItem.quantity + 1;

                    // Update locally first (optimistic update)
                    set((state) => ({
                        items: state.items.map((i) =>
                            i.id === item.id ? { ...i, quantity: newQuantity } : i
                        ),
                    }));

                    // Sync with backend - use update for existing items
                    try {
                        await updateCartQuantity(item.id, newQuantity);
                    } catch (error) {
                        console.error("Failed to update quantity in backend:", error);
                        // Revert on error
                        set((state) => ({
                            items: state.items.map((i) =>
                                i.id === item.id ? { ...i, quantity: existingItem.quantity } : i
                            ),
                            error: "Failed to update cart",
                        }));
                    }
                } else {
                    // Add new item locally
                    const newItem = { ...item, quantity: 1 };
                    set((state) => ({
                        items: [...state.items, newItem],
                    }));

                    // Sync with backend - use addToCart for new items
                    try {
                        await addToCart(item.id, 1);
                    } catch (error) {
                        console.error("Failed to add item to backend:", error);
                        // Revert on error
                        set((state) => ({
                            items: state.items.filter((i) => i.id !== item.id),
                            error: "Failed to add item to cart",
                        }));
                    }
                }
            },

            removeItem: async (id, isAuthenticated) => {
                const state = get();
                const removedItem = state.items.find((i) => i.id === id);

                // Optimistic update
                set((state) => ({
                    items: state.items.filter((item) => item.id !== id),
                }));

                // Sync with backend (works for both authenticated and guest users)
                try {
                    await removeFromCart(id);
                } catch (error) {
                    console.error("Failed to remove item from backend:", error);
                    // Revert on error
                    if (removedItem) {
                        set((state) => ({
                            items: [...state.items, removedItem],
                            error: "Failed to remove item from cart",
                        }));
                    }
                }
            },

            decrementItem: async (id, isAuthenticated) => {
                console.log("decrement item called for id:", id);
                const existingItem = get().items.find((i) => i.id === id);
                if (!existingItem) return;

                if (existingItem.quantity <= 1) {
                    // Remove item if quantity is 1
                    await get().removeItem(id, isAuthenticated);
                } else {
                    // Decrease quantity
                    const newQuantity = existingItem.quantity - 1;

                    // Optimistic update
                    set((state) => ({
                        items: state.items.map((item) =>
                            item.id === id ? { ...item, quantity: newQuantity } : item
                        ),
                    }));

                    // Sync with backend (works for both authenticated and guest users)
                    try {
                        await updateCartQuantity(id, newQuantity);
                    } catch (error) {
                        console.error("Failed to decrement quantity in backend:", error);
                        // Revert on error
                        set((state) => ({
                            items: state.items.map((item) =>
                                item.id === id ? { ...item, quantity: existingItem.quantity } : item
                            ),
                            error: "Failed to update cart",
                        }));
                    }
                }
            },

            updateQuantity: async (id, quantity, isAuthenticated) => {
                const existingItem = get().items.find((i) => i.id === id);

                if (quantity <= 0) {
                    await get().removeItem(id, isAuthenticated);
                    return;
                }

                // Optimistic update
                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === id ? { ...item, quantity } : item
                    ),
                }));

                // Sync with backend (works for both authenticated and guest users)
                try {
                    await updateCartQuantity(id, quantity);
                } catch (error) {
                    console.error("Failed to update quantity in backend:", error);
                    // Revert on error
                    if (existingItem) {
                        set((state) => ({
                            items: state.items.map((item) =>
                                item.id === id ? { ...item, quantity: existingItem.quantity } : item
                            ),
                            error: "Failed to update cart",
                        }));
                    }
                }
            },

            clearCart: () => set({ items: [], error: null }),

            // Fetch cart from backend (for authenticated users)
            fetchCartFromBackend: async () => {
                set({ isLoading: true, error: null });

                try {
                    const response = await getCart();
                    console.log("fetch cart from backend", response);

                    if (response && response.items) {
                        // Transform backend data to match CartItem interface
                        const backendItems: CartItem[] = response.items.map((item) => {
                            const unitPrice = parseFloat(item.unit_price);
                            const compareAtPrice = parseFloat(item.compare_at_price);
                            
                            return {
                                id: item.product.uuid,
                                name: item.product.name,
                                price: compareAtPrice, // Original price
                                discounted_price: unitPrice, // Discounted price
                                quantity: item.quantity,
                                image: item.product.image || undefined,
                                stock: undefined, // Not provided in new API
                            };
                        });

                        set({
                            items: backendItems,
                            lastSyncedAt: Date.now(),
                        });
                    }
                } catch (error: any) {
                    console.error("Error fetching cart from backend:", error);
                    set({ error: error.message || "Failed to fetch cart" });
                } finally {
                    set({ isLoading: false });
                }
            },

            // Sync local cart with backend (fetch cart on login)
            // Note: Guest cart is automatically handled by backend via X-GUEST-TOKEN header
            // When user logs in, the guest cart persists and is accessible via their auth token
            syncWithBackend: async (isAuthenticated: boolean) => {
                if (!isAuthenticated) return;

                set({ isLoading: true, error: null });

                try {
                    // Simply fetch the cart from backend
                    // The backend will handle guest cart automatically
                    await get().fetchCartFromBackend();
                    set({ lastSyncedAt: Date.now() });
                } catch (error: any) {
                    console.error("Error syncing cart:", error);
                    set({ error: error.message || "Failed to sync cart" });
                } finally {
                    set({ isLoading: false });
                }
            },

            getTotalItems: () => {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },

            getTotalPrice: () => {
                return get().items.reduce(
                    (total, item) => total + (item.discounted_price || item.price) * item.quantity,
                    0
                );
            },

            getItemQuantity: (id) => {
                const item = get().items.find((i) => i.id === id);
                return item ? item.quantity : 0;
            },
        }),
        {
            name: "cart-storage",
        }
    )
);
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useAuthStore } from "@/src/store/auth-store";
import { addWishlists, deleteAllWishlists, deleteWishlistProduct } from "@/src/lib/api/wishlist-api";

export interface WishlistItem {
  uuid: string;
  name: string;
  price: number;
  image?: string;
  description?: string;
  discount_percentage?: number;
  badge?: string;
  discounted_price?: number;
  items_in_stock?: number;
  sold_count?: number;

}

interface WishlistState {
  items: WishlistItem[];
  addItem: (item: WishlistItem) => void;
  removeItem: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  clearWishlist: () => void;

  // NEW FIELD
  hasHydrated: boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      hasHydrated: false, // <-- NEW DEFAULT

      addItem: (item) =>
        set((state) => {
          const exists = state.items.find((i) => i.uuid === item.uuid);
          if (exists) {
            console.warn(
              `[Wishlist Store] Item "${item.name}" (UUID: ${item.uuid}) already in wishlist, skipping add`
            );
            return state;
          }
          const newItems = [...state.items, item];

          // Fire-and-forget: if user logged in, add to server
          const token = useAuthStore.getState().getToken?.();
          if (token) {
            console.log(`[Wishlist Store] Adding item "${item.name}" (UUID: ${item.uuid}) to local storage and syncing to server`);
            addWishlists([item.uuid], token).catch((err) => {
              console.error(`[Wishlist Store] Failed to sync add item "${item.name}" to server:`, {
                itemUuid: item.uuid,
                errorMessage: err instanceof Error ? err.message : String(err),
                errorStack: err instanceof Error ? err.stack : undefined,
                timestamp: new Date().toISOString(),
              });
            });
          } else {
            console.log(`[Wishlist Store] Adding item "${item.name}" (UUID: ${item.uuid}) to local storage only (user not logged in)`);
          }

          return { items: newItems };
        }),

      removeItem: (uuid) =>
        set((state) => {
          const itemToRemove = state.items.find((i) => i.uuid === uuid);
          const newItems = state.items.filter((item) => item.uuid !== uuid);

          const token = useAuthStore.getState().getToken?.();
          if (token) {
            console.log(`[Wishlist Store] Removing item (UUID: ${uuid}) from local storage and syncing to server`);
            deleteWishlistProduct(uuid, token).catch((err) => {
              console.error(`[Wishlist Store] Failed to sync remove item (UUID: ${uuid}) to server:`, {
                itemUuid: uuid,
                itemName: itemToRemove?.name,
                errorMessage: err instanceof Error ? err.message : String(err),
                errorStack: err instanceof Error ? err.stack : undefined,
                timestamp: new Date().toISOString(),
              });
            });
          } else {
            console.log(`[Wishlist Store] Removing item (UUID: ${uuid}) from local storage only (user not logged in)`);
          }

          return { items: newItems };
        }),

      isInWishlist: (uuid) => get().items.some((item) => item.uuid === uuid),

      clearWishlist: () => {
        const itemCount = get().items.length;
        set({ items: [] });

        const token = useAuthStore.getState().getToken?.();
        if (token) {
          console.log(`[Wishlist Store] Clearing ${itemCount} items from local storage and syncing to server`);
          deleteAllWishlists(token).catch((err) => {
            console.error(`[Wishlist Store] Failed to sync clear all to server:`, {
              itemsCleared: itemCount,
              errorMessage: err instanceof Error ? err.message : String(err),
              errorStack: err instanceof Error ? err.stack : undefined,
              timestamp: new Date().toISOString(),
            });
          });
        } else {
          console.log(`[Wishlist Store] Clearing ${itemCount} items from local storage only (user not logged in)`);
        }
      },
    }),
    {
      name: "wishlist-storage",

      onRehydrateStorage: () => (state) => {
        if (state) {
          state.hasHydrated = true;

          // If user has a token, try to sync local wishlist to server
          try {
            const token = useAuthStore.getState().getToken?.();
            if (token && state.items && state.items.length > 0) {
              console.log(
                `[Wishlist Store] Rehydrated from storage with ${state.items.length} items. Syncing to server...`
              );
              // best-effort: add all local product ids to server
              addWishlists(
                state.items.map((i) => i.uuid),
                token
              ).catch((err) => {
                console.error(`[Wishlist Store] Failed to sync ${state.items.length} items to server on rehydrate:`, {
                  itemCount: state.items.length,
                  itemUuids: state.items.map((i) => i.uuid),
                  errorMessage: err instanceof Error ? err.message : String(err),
                  errorStack: err instanceof Error ? err.stack : undefined,
                  timestamp: new Date().toISOString(),
                });
              });
            } else if (token) {
              console.log(`[Wishlist Store] Rehydrated from storage with 0 items. No sync needed.`);
            }
          } catch (err) {
            console.error(`[Wishlist Store] Error during rehydrate sync setup:`, {
              errorMessage: err instanceof Error ? err.message : String(err),
              errorStack: err instanceof Error ? err.stack : undefined,
              timestamp: new Date().toISOString(),
            });
          }
        }
      },
    }
  )
);

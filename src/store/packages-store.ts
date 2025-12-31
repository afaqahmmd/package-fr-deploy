import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Product {
  id: string | number;
  name: string;
  price: number;
  image?: string;
}

interface SavedPackage {
  id: string;
  name: string;
  items: PackageItem[];
  createdAt: string;
  isGuest?: boolean; // Track if package was created by guest user
}

export interface PackageItem {
  id: number | string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface PackageState {
  items: PackageItem[];
  draftPackageName: string;
  setDraftPackageName: (name: string) => void;

  savedPackages: SavedPackage[];
  guestPackages: SavedPackage[]; // Packages created before login
  saveCurrentPackage: (name: string, isGuest?: boolean) => void;
  deletePackage: (id: string | number) => void;
  resetDraftPackage: () => void;
  getGuestPackages: () => SavedPackage[];
  clearGuestPackages: () => void;
  markPackageAsSynced: (guestPackageId: string) => void;

  addItem: (item: Omit<PackageItem, "quantity">) => void;
  removeItem: (id: string) => void;
  decrementItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearPackage: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getItemQuantity: (id: string) => number;
  addItemToPackage: (packageId: string, product: Product) => void;
  removeItemFromPackage: (packageId: string, itemId: string) => void;
  updatePackageItemQuantity: (
    packageId: string,
    itemId: string,
    quantity: number
  ) => void;
}

export const usePackageStore = create<PackageState>()(
  persist(
    (set, get) => ({
      items: [],
      savedPackages: [],
      guestPackages: [],
      draftPackageName: "",

      setDraftPackageName: (name: string) => set({ draftPackageName: name }),
      resetDraftPackage: () => set({ items: [], draftPackageName: "" }),

      saveCurrentPackage: (name, isGuest = false) =>
        set((state) => {
          const newPackage = {
            id: Math.random().toString(36).substr(2, 9),
            name,
            items: state.items,
            createdAt: new Date().toLocaleDateString("en-GB"),
            isGuest,
          };

          if (isGuest) {
            return {
              guestPackages: [...state.guestPackages, newPackage],
            };
          }

          return {
            savedPackages: [...state.savedPackages, newPackage],
          };
        }),

      getGuestPackages: () => get().guestPackages,
      
      clearGuestPackages: () => set({ guestPackages: [] }),
      
      markPackageAsSynced: (guestPackageId: string) =>
        set((state) => ({
          guestPackages: state.guestPackages.filter((pkg) => pkg.id !== guestPackageId),
        })),

      addItemToPackage: (packageId, product) => {
        set((state) => ({
          savedPackages: state.savedPackages.map((pkg) => {
            if (pkg.id !== packageId) return pkg;

            // create a new items array immutably
            const existing = pkg.items.find((p) => p.id === product.id);

            if (existing) {
              const newItems = pkg.items.map((i) =>
                i.id === product.id
                  ? { ...i, quantity: (i.quantity || 1) + 1 }
                  : i
              );
              return { ...pkg, items: newItems };
            }

            return { ...pkg, items: [...pkg.items, { ...product, quantity: 1 }] };
          }),
        }));
      },

      updatePackageItemQuantity: (packageId, itemId, quantity) => {
        set((state) => ({
          savedPackages: state.savedPackages.map((p) => {
            if (p.id !== packageId) return p;
            return {
              ...p,
              items: p.items.map((i) =>
                i.id.toString() === itemId.toString() ? { ...i, quantity } : i
              ),
            };
          }),
        }));
      },

      removeItemFromPackage: (packageId, itemId) => {
        set((state) => ({
          savedPackages: state.savedPackages.map((p) => {
            if (p.id !== packageId) return p;
            return {
              ...p,
              items: p.items.filter(
                (i) => i.id.toString() !== itemId.toString()
              ),
            };
          }),
        }));
      },

      deletePackage: (id) =>
        set((state) => ({
          savedPackages: state.savedPackages.filter((pkg) => pkg.id !== id),
          guestPackages: state.guestPackages.filter((pkg) => pkg.id !== id),
        })),

      addItem: (item) =>
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id);
          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }
          return { items: [...state.items, { ...item, quantity: 1 }] };
        }),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      // New function: Decrement quantity or remove if quantity becomes 0
      decrementItem: (id) =>
        set((state) => {
          const existingItem = state.items.find((i) => i.id === id);
          if (!existingItem) return state;

          if (existingItem.quantity <= 1) {
            // Remove item if quantity is 1
            return {
              items: state.items.filter((item) => item.id !== id),
            };
          }

          // Decrease quantity
          return {
            items: state.items.map((item) =>
              item.id === id ? { ...item, quantity: item.quantity - 1 } : item
            ),
          };
        }),

      updateQuantity: (id, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((item) => item.id !== id),
            };
          }
          return {
            items: state.items.map((item) =>
              item.id === id ? { ...item, quantity } : item
            ),
          };
        }),

      clearPackage: () => set({ items: [] }),

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },

      // New function: Get quantity for a specific product
      getItemQuantity: (id) => {
        const item = get().items.find((i) => i.id === id);
        return item ? item.quantity : 0;
      },
    }),
    {
      name: "package-storage",
    }
  )
);

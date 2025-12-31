"use client"

import { create } from "zustand";
import { fetchHomepageCategories } from "../lib/api/home";
import { Category } from "../types/category";

interface CategoriesState {
    categories: Category[];
    loading: boolean;
    error: string | null;
    fetchCategories: () => Promise<void>;
}

export const useCategoriesStore = create<CategoriesState>((set, get) => ({
    categories: [],
    loading: false,
    error: null,
    fetchCategories: async () => {
        // Avoid refetching if already loaded
        if (get().categories.length > 0 || get().loading) return;

        try {
            set({ loading: true, error: null });

            const response = await fetchHomepageCategories();

            if (response?.data) {
                set({ categories: response.data });
            } else {
                set({ error: "Failed to load categories" });
            }
        } catch (e) {
            set({ error: "Failed to load categories" });
        } finally {
            set({ loading: false });
        }
    },
}));
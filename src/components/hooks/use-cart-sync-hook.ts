"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/src/store/auth-store";
import { useCartStore } from "@/src/store/cart-store";

/**
 * Custom hook to sync cart with backend when user logs in
 * Add this to your root layout or main app component
 */
export function CartSyncProvider() {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const syncWithBackend = useCartStore((state) => state.syncWithBackend);
    const cartItems = useCartStore((state) => state.items);

    useEffect(() => {
        // Only sync if user is authenticated and has items in cart
        if (isAuthenticated && cartItems.length > 0) {
            syncWithBackend(isAuthenticated);
        }
    }, [isAuthenticated]); // Only run when authentication status changes

    return null;
}
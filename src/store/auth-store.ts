import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Clear guest token from localStorage
 * Used when user logs in or logs out
 */
const clearGuestToken = () => {
    if (typeof window !== "undefined") {
        localStorage.removeItem("guest_token");
    }
};

/**
 * Clear cart when user logs out
 * Import dynamically to avoid circular dependency
 */
const clearCartOnLogout = () => {
    if (typeof window !== "undefined") {
        // Import cart store dynamically to clear cart
        import("./cart-store").then(({ useCartStore }) => {
            useCartStore.getState().clearCart();
        });
    }
};

interface User {
    id: number;
    uuid: string;
    full_name: string;
    first_name: string;
    email: string;
    is_verified: boolean;
    phone: string;
    is_admin: boolean;
    supplier: number | null;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    setAuth: (user: User, token: string) => void;
    logout: () => void;
    getToken: () => string | null;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            setAuth: (user, token) => {
                // Clear guest token when user logs in (guest → authenticated)
                clearGuestToken();
                
                set({
                    user,
                    token,
                    isAuthenticated: true
                });
            },

            logout: () => {
                // Clear cart when user logs out
                clearCartOnLogout();
                
                // DON'T clear guest token on logout
                // User becomes a guest again and should keep their guest cart/orders
                
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false
                });
            },

            getToken: () => get().token,
        }),
        {
            name: "auth-storage",
        }
    )
);
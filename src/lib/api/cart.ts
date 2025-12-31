import { fetchInstance } from "../api-client";
import { useAuthStore } from "@/src/store/auth-store";
import type {
    CartResponse,
    RemoveProductResponse,
} from "@/src/types/cart";

const cartEndpoint = "/carts/";

/**
 * Helper function to get guest token from localStorage
 * Returns null if not found
 */
const getGuestToken = (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('guest_token');
};

/**
 * Get all cart items for authenticated or guest user
 * @returns Promise with cart data
 */
export const getCart = async (): Promise<CartResponse | null> => {
    try {
        // Check if user is authenticated
        const isAuthenticated = !!useAuthStore.getState().getToken();
        const guestToken = !isAuthenticated ? getGuestToken() : null;

        const response = await fetchInstance<CartResponse>(
            `${cartEndpoint}show-all/`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
                ...(guestToken && { guestToken }),
            }
        );

        if (response.status === 200 && response.data) {
            return response.data;
        }

        return null;
    } catch (error) {
        console.error("Error fetching cart:", error);
        throw error;
    }
};

/**
 * Add product to cart for authenticated or guest user
 * @param product_uuid - Product UUID to add
 * @param quantity - Quantity to add (default: 1)
 * @returns Promise with updated cart data
 */
export const addToCart = async (
    product_uuid: string,
    quantity: number = 1
): Promise<CartResponse | null> => {
    try {
        // Check if user is authenticated
        const isAuthenticated = !!useAuthStore.getState().getToken();
        const guestToken = !isAuthenticated ? getGuestToken() : null;

        const response = await fetchInstance<CartResponse>(
            `${cartEndpoint}add-products/`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ product_uuid, quantity }),
                ...(guestToken && { guestToken }),
            }
        );

        if (response.status === 200 && response.data) {
            return response.data;
        }

        return null;
    } catch (error) {
        console.error("Error adding to cart:", error);
        throw error;
    }
};

/**
 * Update product quantity in cart for authenticated or guest user
 * @param product_uuid - Product UUID
 * @param quantity - New quantity
 * @returns Promise with updated cart data
 */
export const updateCartQuantity = async (
    product_uuid: string,
    quantity: number
): Promise<CartResponse | null> => {
    try {
        // Check if user is authenticated
        const isAuthenticated = !!useAuthStore.getState().getToken();
        const guestToken = !isAuthenticated ? getGuestToken() : null;

        const response = await fetchInstance<CartResponse>(
            `${cartEndpoint}update-product-quantity/`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ product_uuid, quantity }),
                ...(guestToken && { guestToken }),
            }
        );

        if (response.status === 200 && response.data) {
            return response.data;
        }

        return null;
    } catch (error) {
        console.error("Error updating cart quantity:", error);
        throw error;
    }
};

/**
 * Remove product from cart for authenticated or guest user
 * @param product_uuid - Product UUID to remove
 * @returns Promise with success status
 */
export const removeFromCart = async (
    product_uuid: string
): Promise<RemoveProductResponse | null> => {
    try {
        // Check if user is authenticated
        const isAuthenticated = !!useAuthStore.getState().getToken();
        const guestToken = !isAuthenticated ? getGuestToken() : null;

        const response = await fetchInstance<RemoveProductResponse>(
            `${cartEndpoint}remove-product/?product_uuid=${product_uuid}`,
            {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                ...(guestToken && { guestToken }),
            }
        );

        if (response.status === 200 && response.data) {
            return response.data;
        }

        return null;
    } catch (error) {
        console.error("Error removing from cart:", error);
        throw error;
    }
};
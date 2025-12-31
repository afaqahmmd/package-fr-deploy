import { CheckoutResponse, OrderDetails, PlaceOrderPayload, PlaceOrderResponse, MyOrdersResponse } from "@/src/types/order";
import { fetchInstance } from "../api-client";
import { useAuthStore } from "@/src/store/auth-store";
import { toast } from "react-toastify";

const orderEndpoint = "/orders/";

/**
 * Helper function to get guest token from localStorage
 * Returns null if not found
 */
const getGuestToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('guest_token');
};

/**
 * Create draft order for checkout
 * This endpoint creates a draft order from the user's cart
 * and returns the order UUID which will be used in the checkout page
 *
 * @returns Promise with checkout data including order UUID
 */
export const createDraftOrder = async (): Promise<CheckoutResponse | null> => {
  try {
    // Check if user is authenticated
    const isAuthenticated = !!useAuthStore.getState().getToken();
    const guestToken = !isAuthenticated ? getGuestToken() : null;
    console.log("Creating draft order. Guest token:", guestToken);

    const response = await fetchInstance<CheckoutResponse>(
      `${orderEndpoint}checkout/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        ...(guestToken && { guestToken }),
      }
    );

    // Log full response if status is not OK
    if (response.status < 200 || response.status >= 300) {
      console.error("❌ Draft Order Error: Non-success response", response);
      throw new Error(`Unexpected status code: ${response.status}`);
    }
    // Log missing data
    if (!response.data) {
      console.error("Draft Order Error: Response missing data", {
        response,
      });
      throw new Error("Response did not contain data field");
    }
    console.log("Draft order created successfully:", response.data);
    return response.data;
  } catch (error: unknown) {
    const err = error as Record<string, unknown>;
    // Detect Axios-like cases (if fetchInstance is axios-based)
    if (err?.response) {
      console.error("❌ API Error (Server responded with error):", {
        status: (err.response as Record<string, unknown>)?.status,
        data: (err.response as Record<string, unknown>)?.data,
        headers: (err.response as Record<string, unknown>)?.headers,
      });
    }

    // Network / timeout / DNS / CORS errors
    else if (err?.request) {
      console.error("❌ Network Error (Request made but no response):", {
        request: err.request,
      });
    }

    // Anything else (coding errors, exceptions, thrown strings, etc.)
    else {
      console.error("❌ Unexpected Error:", error);
    }

    throw error; // rethrow so React Query or caller can handle it
  }
};

/**
 * Get order details by order ID
 * Fetches the full order details including items, shipping/billing addresses, and payment info
 *
 * @param orderId - The UUID of the order
 * @returns Promise with order details
 */
export const getOrderDetails = async (
  orderId: string
): Promise<OrderDetails | null> => {
  try {
    // Check if user is authenticated
    const isAuthenticated = !!useAuthStore.getState().getToken();
    const guestToken = !isAuthenticated ? getGuestToken() : null;
    console.log("Fetching order details. Guest token:", guestToken);

    const response = await fetchInstance<{
      status: boolean;
      message: string;
      data: OrderDetails;
    }>(`${orderEndpoint}${orderId}/`, {
      method: "GET",
      headers: {
        accept: "application/json",
      },
      ...(guestToken && { guestToken }),
    });

    if (response.status < 200 || response.status >= 300) {
      console.error("❌ Get Order Details Error: Non-success response", {
        status: response.status,
        data: response.data,
      });
      throw new Error(`Unexpected status code: ${response.status}`);
    }

    if (!response.data?.data) {
      console.error(
        "❌ Get Order Details Error: Response missing order data",
        {
          response,
        }
      );
      throw new Error("Response did not contain order data");
    }

    console.log("✅ Order details fetched successfully:", response.data.data);
    return response.data.data;
  } catch (error: unknown) {
    const err = error as Record<string, unknown>;
    if (err?.response) {
      console.error("❌ API Error (Get Order Details):", {
        status: (err.response as Record<string, unknown>)?.status,
        data: (err.response as Record<string, unknown>)?.data,
        headers: (err.response as Record<string, unknown>)?.headers,
      });
    } else if (err?.request) {
      console.error("❌ Network Error (Get Order Details):", {
        request: err.request,
      });
    } else {
      console.error("❌ Unexpected Error (Get Order Details):", err);
    }

    throw error;
  }
};

/**
 * Place an order confirmation
 * Submits the order with shipping address and payment method
 *
 * @param payload - Order placement payload with order UUID, shipping address, and payment method
 * @returns Promise with order confirmation details including redirect URL for payment if applicable
 */
export const placeOrder = async (
  payload: PlaceOrderPayload
): Promise<PlaceOrderResponse | null> => {
  console.log("Placing order with payload:", payload);
  try {
    // Check if user is authenticated
    const isAuthenticated = !!useAuthStore.getState().getToken();
    const guestToken = !isAuthenticated ? getGuestToken() : null;

    const response = await fetchInstance<PlaceOrderResponse>(
      `${orderEndpoint}place/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        ...(guestToken && { guestToken }),
      }
    );

    if (response.status < 200 || response.status >= 300) {
      console.error("❌ Place Order Error: Non-success response", {
        status: response.status,
        data: response.data,
      });

      // Handle 400 Bad Request errors
      if (response.status === 400) {
        const errorMessage = (response.data as any)?.message || 
                           (response.data as any)?.detail || 
                           "Invalid order details. Please check your information and try again.";
        toast.error(errorMessage);
      } else {
        toast.error(`Order placement failed. Please try again. (Error: ${response.status})`);
      }

      const error: any = new Error(
        response.status === 400 
          ? (response.data as any)?.message || (response.data as any)?.detail || "Invalid order details"
          : `Unexpected status code: ${response.status}`
      );
      error.status = response.status;
      error.data = response.data;
      throw error;
    }

    if (!response.data) {
      console.error(
        "❌ Place Order Error: Response missing order data",
        {
          response,
        }
      );
      toast.error("Order placement failed: Invalid response from server.");
      throw new Error("Response did not contain order data");
    }

    console.log("✅ Order placed successfully:", response);
    toast.success("Order placed successfully! 🎉");
    
    // Return the full response which may contain redirect_to, telr_ref, order_uuid
    return response.data;
  } catch (error: unknown) {
    const err = error as Record<string, unknown>;
    if (err?.response) {
      console.error("❌ API Error (Place Order):", {
        status: (err.response as Record<string, unknown>)?.status,
        data: (err.response as Record<string, unknown>)?.data,
        headers: (err.response as Record<string, unknown>)?.headers,
      });
      toast.error("Failed to place order. Please try again.");
    } else if (err?.request) {
      console.error("❌ Network Error (Place Order):", {
        request: err.request,
      });
      toast.error("Network error. Please check your connection and try again.");
    } else {
      console.error("❌ Unexpected Error (Place Order):", err);
      toast.error("An unexpected error occurred. Please try again.");
    }

    throw error;
  }
};

/**
 * Get user's orders list
 * Fetches all orders placed by the authenticated user with pagination support
 *
 * @returns Promise with user's orders list
 */
export const getMyOrders = async (): Promise<MyOrdersResponse | null> => {
  try {
    const response = await fetchInstance<MyOrdersResponse>(
      `${orderEndpoint}my-orders/`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
        },
      }
    );

    if (response.status < 200 || response.status >= 300) {
      console.error("❌ Get My Orders Error: Non-success response", {
        status: response.status,
        data: response.data,
      });
      throw new Error(`Unexpected status code: ${response.status}`);
    }

    if (!response.data) {
      console.error(
        "❌ Get My Orders Error: Response missing data",
        {
          response,
        }
      );
      throw new Error("Response did not contain orders data");
    }

    console.log("✅ My orders fetched successfully:", response.data);
    return response.data;
  } catch (error: unknown) {
    const err = error as Record<string, unknown>;
    if (err?.response) {
      console.error("❌ API Error (Get My Orders):", {
        status: (err.response as Record<string, unknown>)?.status,
        data: (err.response as Record<string, unknown>)?.data,
        headers: (err.response as Record<string, unknown>)?.headers,
      });
    } else if (err?.request) {
      console.error("❌ Network Error (Get My Orders):", {
        request: err.request,
      });
    } else {
      console.error("❌ Unexpected Error (Get My Orders):", err);
    }

    throw error;
  }
};

/**
 * Get tracking details for an order
 *
 * @param orderId - The UUID of the order to track
 * @returns Promise with order tracking details (OrderDetails)
 */
export const getOrderTracking = async (
  orderId: string
): Promise<OrderDetails | null> => {
  try {
    const response = await fetchInstance<{
      status: boolean;
      data: OrderDetails;
    }>(`${orderEndpoint}track/${orderId}/`, {
      method: "GET",
      headers: {
        accept: "application/json",
      },
    });

    if (response.status < 200 || response.status >= 300) {
      console.error("❌ Get Order Tracking Error: Non-success response", {
        status: response.status,
        data: response.data,
      });
      throw new Error(`Unexpected status code: ${response.status}`);
    }

    if (!response.data?.data) {
      console.error("❌ Get Order Tracking Error: Response missing data", {
        response,
      });
      throw new Error("Response did not contain tracking data");
    }

    console.log("✅ Order tracking fetched successfully:", response.data.data);
    return response.data.data;
  } catch (error: unknown) {
    const err = error as Record<string, unknown>;
    if (err?.response) {
      console.error("❌ API Error (Get Order Tracking):", {
        status: (err.response as Record<string, unknown>)?.status,
        data: (err.response as Record<string, unknown>)?.data,
        headers: (err.response as Record<string, unknown>)?.headers,
      });
    } else if (err?.request) {
      console.error("❌ Network Error (Get Order Tracking):", {
        request: err.request,
      });
    } else {
      console.error("❌ Unexpected Error (Get Order Tracking):", err);
    }

    throw error;
  }
};

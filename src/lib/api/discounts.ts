import { fetchInstance } from "../api-client";
import { toast } from "react-toastify";

const discountEndpoint = "/discounts/";

export interface ApplyDiscountPayload {
  order_uuid: string;
  code_name: string;
}

export interface ApplyDiscountResponse {
  status: boolean;
  message: string;
  discount_code: string;
  discount_amount: number;
  final_amount: number;
  order_uuid: string;
}

export interface RemoveDiscountResponse {
  status: boolean;
  message: string;
  final_amount: number;
}

/**
 * Apply a discount code to an order
 * 
 * @param payload - Contains order UUID and discount code name
 * @returns Promise with discount details and final amount
 */
export const applyDiscount = async (
  payload: ApplyDiscountPayload
): Promise<ApplyDiscountResponse | null> => {
  try {
    console.log("Applying discount with payload:", payload);

    const response = await fetchInstance<ApplyDiscountResponse>(
      `${discountEndpoint}apply/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    if (response.status < 200 || response.status >= 300) {
      console.error("❌ Apply Discount Error: Non-success response", {
        status: response.status,
        data: response.data,
      });

      // Handle specific error cases
      if (response.status === 400) {
        const errorMessage = (response.data as any)?.message || 
                           "Failed to apply discount code";
        toast.error(errorMessage);
      } else {
        toast.error(`Failed to apply discount. Please try again. (Error: ${response.status})`);
      }

      throw new Error(
        (response.data as any)?.message || `Unexpected status code: ${response.status}`
      );
    }

    if (!response.data) {
      console.error("❌ Apply Discount Error: Response missing data", {
        response,
      });
      toast.error("Invalid response from server");
      throw new Error("Response did not contain discount data");
    }

    console.log("✅ Discount applied successfully:", response.data);
    toast.success(`Discount applied! You saved $${response.data.discount_amount}`);
    return response.data;
  } catch (error: unknown) {
    const err = error as Record<string, unknown>;
    if (err?.response) {
      console.error("❌ API Error (Apply Discount):", {
        status: (err.response as Record<string, unknown>)?.status,
        data: (err.response as Record<string, unknown>)?.data,
      });
    } else if (err?.request) {
      console.error("❌ Network Error (Apply Discount):", {
        request: err.request,
      });
      toast.error("Network error. Please check your connection.");
    } else {
      console.error("❌ Unexpected Error (Apply Discount):", err);
    }

    throw error;
  }
};

/**
 * Remove a discount code from an order
 * 
 * @param orderUuid - The UUID of the order
 * @returns Promise with final amount after removing discount
 */
export const removeDiscount = async (
  orderUuid: string
): Promise<RemoveDiscountResponse | null> => {
  try {
    console.log("Removing discount from order:", orderUuid);

    const response = await fetchInstance<RemoveDiscountResponse>(
      `${discountEndpoint}remove/${orderUuid}/`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response.status < 200 || response.status >= 300) {
      console.error("❌ Remove Discount Error: Non-success response", {
        status: response.status,
        data: response.data,
      });

      // Handle specific error cases
      if (response.status === 400) {
        const errorMessage = (response.data as any)?.message || 
                           "Failed to remove discount";
        toast.error(errorMessage);
      } else {
        toast.error(`Failed to remove discount. Please try again. (Error: ${response.status})`);
      }

      throw new Error(
        (response.data as any)?.message || `Unexpected status code: ${response.status}`
      );
    }

    if (!response.data) {
      console.error("❌ Remove Discount Error: Response missing data", {
        response,
      });
      toast.error("Invalid response from server");
      throw new Error("Response did not contain discount data");
    }

    console.log("✅ Discount removed successfully:", response.data);
    toast.success("Discount code removed");
    return response.data;
  } catch (error: unknown) {
    const err = error as Record<string, unknown>;
    if (err?.response) {
      console.error("❌ API Error (Remove Discount):", {
        status: (err.response as Record<string, unknown>)?.status,
        data: (err.response as Record<string, unknown>)?.data,
      });
    } else if (err?.request) {
      console.error("❌ Network Error (Remove Discount):", {
        request: err.request,
      });
      toast.error("Network error. Please check your connection.");
    } else {
      console.error("❌ Unexpected Error (Remove Discount):", err);
    }

    throw error;
  }
};

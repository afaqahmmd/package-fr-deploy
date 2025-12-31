import { 
    PackagesApiResponse, 
    CreatePackageRequest, 
    AddProductToPackageRequest,
    ApiResponse,
    PackageItem,
    PackageCheckoutResponse,
    PackagePlaceOrderPayload,
    PackagePlaceOrderResponse
} from "@/src/types/packages";
import { fetchInstance } from "../api-client";
import { toast } from "react-toastify";
import { useAuthStore } from "@/src/store/auth-store";

const packageEndpoint = "/packages";

/**
 * Helper function to get guest token from localStorage
 * Returns null if not found
 */
const getGuestToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('guest_token');
};

/**
 * Fetch all packages
 * GET /api/packages
 */
export const fetchPackages = async (): Promise<PackageItem[] | null> => {
    try {
        const response = await fetchInstance<PackageItem[]>(
            `${packageEndpoint}/`,
            {
                method: "GET",
                headers: {
                    accept: "application/json",
                },
            }
        );

         if (response.status === 200 && response.data) {
            console.log("✅ Packages fetched successfully:", response.data);
            return response.data; // This is already an array
        }

        return null;
    } catch (error: unknown) {
        const err = error as Record<string, unknown>;
        console.error("❌ Error fetching packages:", err);
        throw error;
    }
};

/**
 * Fetch a single package by UUID
 * GET /api/packages/{package_uuid}/
 * Works for both authenticated and guest users (using guest token)
 */
export const fetchPackageById = async (packageUuid: string): Promise<PackageItem | null> => {
    try {
        // Check if user is authenticated
        const isAuthenticated = !!useAuthStore.getState().getToken();
        const guestToken = !isAuthenticated ? getGuestToken() : null;

        const response = await fetchInstance<PackageItem>(
            `${packageEndpoint}/${packageUuid}/`,
            {
                method: "GET",
                headers: {
                    accept: "application/json",
                },
                ...(guestToken && { guestToken }),
            }
        );

        if (response.status === 200 && response.data) {
            console.log("✅ Package details fetched successfully:", response.data);
            return response.data;
        }

        return null;
    } catch (error: unknown) {
        const err = error as Record<string, unknown>;
        console.error("❌ Error fetching package details:", err);
        throw error;
    }
};

/**
 * Create a new custom package
 * POST /api/packages/create
 * Works for both authenticated and guest users (using guest token)
 */
export const createPackage = async (
    packageData: CreatePackageRequest
): Promise<PackageItem | null> => {
    try {
        // Check if user is authenticated
        const isAuthenticated = !!useAuthStore.getState().getToken();
        const guestToken = !isAuthenticated ? getGuestToken() : null;

        const response = await fetchInstance<ApiResponse<PackageItem>>(
            `${packageEndpoint}/create/`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    accept: "application/json",
                },
                body: JSON.stringify(packageData),
                ...(guestToken && { guestToken }),
            }
        );

        if (response.status >= 200 && response.status < 300) {
            // Handle both wrapped response (data.data) and direct response
            const packageData = response.data?.data || response.data;
            console.log("✅ Package created successfully:", packageData);
            return packageData as PackageItem;
        }

        console.error("❌ Create Package Error: Non-success response", {
            status: response.status,
            data: response.data,
        });
        return null;
    } catch (error: unknown) {
        const err = error as Record<string, unknown>;
        if (err?.response) {
            console.error("❌ API Error (Create Package):", {
                status: (err.response as Record<string, unknown>)?.status,
                data: (err.response as Record<string, unknown>)?.data,
            });
        } else {
            console.error("❌ Unexpected Error (Create Package):", err);
        }
        throw error;
    }
};

/**
 * Add a product to an existing package
 * POST /api/packages/{package_uuid}/add-product/
 * Works for both authenticated and guest users (using guest token)
 */
export const addProductToPackage = async (
    packageUuid: string,
    productData: AddProductToPackageRequest
): Promise<boolean> => {
    console.log("Adding product to package:", packageUuid, productData);
    try {
        // Check if user is authenticated
        const isAuthenticated = !!useAuthStore.getState().getToken();
        const guestToken = !isAuthenticated ? getGuestToken() : null;

        const response = await fetchInstance<ApiResponse>(
            `${packageEndpoint}/${packageUuid}/items/add/`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    accept: "application/json",
                },
                body: JSON.stringify(productData),
                ...(guestToken && { guestToken }),
            }
        );

        if (response.status >= 200 && response.status < 300) {
            console.log("✅ Product added to package successfully");
            return true;
        }

        console.error("❌ Add Product Error: Non-success response", {
            status: response.status,
            data: response.data,
        });
        return false;
    } catch (error: unknown) {
        const err = error as Record<string, unknown>;
        if (err?.response) {
            console.error("❌ API Error (Add Product to Package):", {
                status: (err.response as Record<string, unknown>)?.status,
                data: (err.response as Record<string, unknown>)?.data,
            });
        } else {
            console.error("❌ Unexpected Error (Add Product to Package):", err);
        }
        throw error;
    }
};

/**
 * Remove a product from a package
 * DELETE /api/packages/{package_uuid}/item/{item_uuid}/remove
 */
export const removeProductFromPackage = async (
    packageUuid: string,
    itemUuid: string
): Promise<boolean> => {
    try {
        const response = await fetchInstance<ApiResponse>(
            `${packageEndpoint}/${packageUuid}/items/${itemUuid}/remove/`,
            {
                method: "DELETE",
                headers: {
                    accept: "application/json",
                },
            }
        );

        if (response.status >= 200 && response.status < 300) {
            console.log("✅ Product removed from package successfully");
            return true;
        }

        console.error("❌ Remove Product Error: Non-success response", {
            status: response.status,
            data: response.data,
        });
        return false;
    } catch (error: unknown) {
        const err = error as Record<string, unknown>;
        if (err?.response) {
            console.error("❌ API Error (Remove Product from Package):", {
                status: (err.response as Record<string, unknown>)?.status,
                data: (err.response as Record<string, unknown>)?.data,
            });
        } else {
            console.error("❌ Unexpected Error (Remove Product from Package):", err);
        }
        throw error;
    }
};

/**
 * Delete a package
 * DELETE /api/packages/{uuid}/delete
 */
export const deletePackage = async (packageUuid: string): Promise<boolean> => {
    try {
        const response = await fetchInstance<ApiResponse>(
            `${packageEndpoint}/${packageUuid}/delete/`,
            {
                method: "DELETE",
                headers: {
                    accept: "application/json",
                },
            }
        );

        if (response.status >= 200 && response.status < 300) {
            console.log("✅ Package deleted successfully");
            return true;
        }

        console.error("❌ Delete Package Error: Non-success response", {
            status: response.status,
            data: response.data,
        });
        return false;
    } catch (error: unknown) {
        const err = error as Record<string, unknown>;
        if (err?.response) {
            console.error("❌ API Error (Delete Package):", {
                status: (err.response as Record<string, unknown>)?.status,
                data: (err.response as Record<string, unknown>)?.data,
            });
        } else {
            console.error("❌ Unexpected Error (Delete Package):", err);
        }
        throw error;
    }
};

/**
 * Create draft package order (checkout)
 * POST /api/packages/{uuid}/checkout
 * Works for both authenticated and guest users (using guest token)
 */
export const createPackageCheckout = async (packageUuid: string): Promise<PackageCheckoutResponse | null> => {
    try {
        // Check if user is authenticated
        const isAuthenticated = !!useAuthStore.getState().getToken();
        const guestToken = !isAuthenticated ? getGuestToken() : null;

        const response = await fetchInstance<PackageCheckoutResponse>(
            `${packageEndpoint}/${packageUuid}/checkout/`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                ...(guestToken && { guestToken }),
            }
        );

        if (response.status >= 200 && response.status < 300 && response.data) {
            console.log("✅ Package checkout created successfully:", response.data);
            return response.data;
        }

        console.error("❌ Package Checkout Error: Non-success response", {
            status: response.status,
            data: response.data,
        });
        toast.error("Failed to create package checkout. Please try again.");
        throw new Error(`Unexpected status code: ${response.status}`);
    } catch (error: unknown) {
        const err = error as Record<string, unknown>;
        if (err?.response) {
            console.error("❌ API Error (Package Checkout):", {
                status: (err.response as Record<string, unknown>)?.status,
                data: (err.response as Record<string, unknown>)?.data,
            });
        } else {
            console.error("❌ Unexpected Error (Package Checkout):", err);
        }
        throw error;
    }
};

/**
 * Place package order
 * POST /api/packages/place-order/
 * Works for both authenticated and guest users (using guest token)
 */
export const placePackageOrder = async (
    payload: PackagePlaceOrderPayload
): Promise<PackagePlaceOrderResponse | null> => {
    console.log("Placing package order with payload:", payload);
    try {
        // Check if user is authenticated
        const isAuthenticated = !!useAuthStore.getState().getToken();
        const guestToken = !isAuthenticated ? getGuestToken() : null;

        const response = await fetchInstance<PackagePlaceOrderResponse>(
            `${packageEndpoint}/place-order/`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
                ...(guestToken && { guestToken }),
            }
        );

        console.log("Place Package Order Response:", response);

        if (response.status >= 200 && response.status < 300) {
            if (!response.data) {
                console.error("❌ Place Order Error: Response missing data", { response });
                toast.error("Order placement failed: Invalid response from server.");
                throw new Error("Response did not contain order data");
            }

            console.log("✅ Package order placed successfully:", response.data);
            toast.success("Package order placed successfully! 🎉");
            return response.data;
        }

        console.error("❌ Place Package Order Error: Non-success response", {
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
    } catch (error: unknown) {
        const err = error as Record<string, unknown>;
        if (err?.response) {
            console.error("❌ API Error (Place Package Order):", {
                status: (err.response as Record<string, unknown>)?.status,
                data: (err.response as Record<string, unknown>)?.data,
            });
            toast.error("Failed to place package order. Please try again.");
        } else if (err?.request) {
            console.error("❌ Network Error (Place Package Order):", {
                request: err.request,
            });
            toast.error("Network error. Please check your connection and try again.");
        } else {
            console.error("❌ Unexpected Error (Place Package Order):", err);
            toast.error("An unexpected error occurred. Please try again.");
        }
        throw error;
    }
};
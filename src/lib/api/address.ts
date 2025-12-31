import { fetchInstance } from "../api-client";
import type {
    AddressesResponse,
    AddressResponse,
    RemoveAddressResponse,
    AddAddressPayload,
    UpdateAddressPayload,
} from "@/src/types/address";

const addressEndpoint = "/users/";

/**
 * Get all addresses for authenticated user
 * @returns Promise with addresses data
 */
export const getAddresses = async (): Promise<AddressesResponse | null> => {
    try {
        const response = await fetchInstance<AddressesResponse>(
            `${addressEndpoint}addresses/show-all/`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        if (response.status === 200 && response.data) {
            return response.data;
        }

        return null;
    } catch (error) {
        console.error("Error fetching addresses:", error);
        throw error;
    }
};

/**
 * Add a new address
 * @param payload - Address data
 * @returns Promise with created address data
 */
export const addAddress = async (
    payload: AddAddressPayload
): Promise<AddressResponse | null> => {
    try {
        const response = await fetchInstance<AddressResponse>(
            `${addressEndpoint}add-address/`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            }
        );

        if (response.status === 201 || response.status === 200) {
            return response.data;
        }

        return null;
    } catch (error) {
        console.error("Error adding address:", error);
        throw error;
    }
};

/**
 * Update an existing address
 * @param uuid - Address UUID
 * @param payload - Updated address data
 * @returns Promise with updated address data
 */
export const updateAddress = async (
    uuid: string,
    payload: UpdateAddressPayload
): Promise<AddressResponse | null> => {
    try {
        const response = await fetchInstance<AddressResponse>(
            `${addressEndpoint}update-address/?uuid=${uuid}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            }
        );

        if (response.status === 200 && response.data) {
            return response.data;
        }

        return null;
    } catch (error) {
        console.error("Error updating address:", error);
        throw error;
    }
};

/**
 * Remove an address
 * @param uuid - Address UUID to remove
 * @returns Promise with success status
 */
export const removeAddress = async (
    uuid: string
): Promise<RemoveAddressResponse | null> => {
    try {
        const response = await fetchInstance<RemoveAddressResponse>(
            `${addressEndpoint}remove-address/?uuid=${uuid}`,
            {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        if (response.status === 200 && response.data) {
            return response.data;
        }

        return null;
    } catch (error) {
        console.error("Error removing address:", error);
        throw error;
    }
};
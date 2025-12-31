import { ProfileApiResponse, UpdateProfilePayload } from "@/src/types/profile";
import { fetchInstance } from "../api-client";

const authEndpoint = "/users/";

export const login = async (email: string, password: string): Promise<any> => {
    const response = (await fetchInstance(`${authEndpoint}login/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
        cache: "force-cache",
    })) as { data: any; status: number };
    return response;
};

// Register API
export const register = async (
    full_name: string,
    email: string,
    password: string
): Promise<any> => {
    const response = await fetchInstance(`${authEndpoint}register/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ full_name, email, password }),
    });
    return response;
};

// Verify Email API
export const verifyEmail = async (
    email: string,
    otp: string
): Promise<any> => {
    const response = await fetchInstance(`${authEndpoint}verify-email/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp }),
    });
    return response;
};

// Resend OTP API
export const resendOTP = async (email: string): Promise<any> => {
    const response = await fetchInstance(`${authEndpoint}resend-otp/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
    });
    return response;
};

// Forgot Password API
export const forgotPassword = async (email: string): Promise<any> => {
    const response = await fetchInstance(`${authEndpoint}forgot-password/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
    });
    return response;
};

// Verify Reset OTP API
export const verifyResetOTP = async (
    email: string,
    otp: string
): Promise<any> => {
    const response = await fetchInstance(`${authEndpoint}verify-reset-otp/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp }),
    });
    return response;
};

// Reset Password API
export const resetPassword = async (
    email: string,
    new_password: string
): Promise<any> => {
    const response = await fetchInstance(`${authEndpoint}reset-password/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, new_password }),
    });
    return response;
};

export const fetchProfile = async (
): Promise<ProfileApiResponse | null> => {

    try {

        const response = await fetchInstance(
            `${authEndpoint}profile`,
            {
                method: "GET",
                headers: {
                    accept: "application/json",
                },
            }
        );

        if (response.status === 200 && response.data) {
            return response.data as ProfileApiResponse;
        }

        return null;
    } catch (error) {
        console.error("Error fetching best seller products:", error);
        throw error;
    }
};

export const updateProfile = async (
    payload: UpdateProfilePayload
): Promise<ProfileApiResponse | null> => {
    try {
        const response = await fetchInstance<ProfileApiResponse>(
            `${authEndpoint}profile/`,
            {
                method: "PUT",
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

export interface ChangePasswordPayload {
    current_password: string;
    new_password: string;
}

export interface ChangePasswordResponse {
    status: boolean;
    message: string;
}

export const changePassword = async (
    payload: ChangePasswordPayload
): Promise<ChangePasswordResponse | null> => {
    try {
        const response = await fetchInstance<ChangePasswordResponse>(
            `${authEndpoint}profile/change-password/`,
            {
                method: "POST",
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
        console.error("Error changing password:", error);
        throw error;
    }
};

export interface DeleteAccountResponse {
    status: boolean;
    message: string;
}

export const deleteAccount = async (): Promise<DeleteAccountResponse | null> => {
    try {
        const response = await fetchInstance<DeleteAccountResponse>(
            `${authEndpoint}profile/delete-account/`,
            {
                method: "DELETE",
                headers: {
                    accept: "application/json",
                },
            }
        );

        if (response.status === 200 && response.data) {
            return response.data;
        }

        return null;
    } catch (error) {
        console.error("Error deleting account:", error);
        throw error;
    }
};
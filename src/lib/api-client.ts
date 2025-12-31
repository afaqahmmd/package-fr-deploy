import { useAuthStore } from "@/src/store/auth-store";

const API_BASE_URL = "https://package-backend-production.up.railway.app/api";
// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

interface FetchOptions extends RequestInit {
    token?: string;
    guestToken?: string;
    responseType?: "json" | "blob";
}

export async function fetchInstance<T>(
    url: string,
    options: FetchOptions = {}
): Promise<{ status: number; data: T | null }> {
    const headers = new Headers(options.headers);

    // Get token from zustand store
    const token = options.token || useAuthStore.getState().getToken();
    // headers.set("ngrok-skip-browser-warning", "true");

    // Handle authentication: either user token or guest token
    if (token) {
        headers.set("Authorization", `Token ${token}`);
    } else if (options.guestToken) {
        // If no user token but guest token is provided, use X-GUEST-TOKEN header
        headers.set("X-GUEST-TOKEN", options.guestToken);
    }

    try {
        const response = await fetch(`${API_BASE_URL}${url}`, {
            ...options,
            headers,
        });

        // Handle 401 Unauthorized - clear auth and redirect to login
        if (response.status === 401) {
            useAuthStore.getState().logout();
            // Best fix: use router instead
            if (typeof window !== "undefined") {
                window.history.pushState({}, "", "/login");
            }
        }


        // Handle 204 No Content
        if (response.status === 204) {
            return {
                status: response.status,
                data: null,
            };
        }

        const responseType = options.responseType || "json";

        const data =
            responseType === "blob"
                ? ((await response.blob()) as T)
                : ((await response.json()) as T);

        return {
            status: response.status,
            data,
        };
    } catch (error) {
        console.error("API request failed:", error);
        throw error;
    }
}
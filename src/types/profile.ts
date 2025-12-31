// Root response type
export interface ProfileApiResponse {
    status: boolean;
    data: UserProfile;
}

// User profile object
export interface UserProfile {
    id: number;
    uuid: string;
    first_name: string;
    last_name: string;
    email: string;
    is_verified: boolean;
    phone: string | null;
    is_admin: boolean;
    supplier: number | null;
    gender?: string;
    language?: string;
}


export type UpdateProfilePayload = Partial<UserProfile>;
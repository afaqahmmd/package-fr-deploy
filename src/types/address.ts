// Address Types

export interface Address {
    id: number;
    uuid: string;
    address_name: string;
    address_line_1: string;
    address_line_2: string;
    building_name: string;
    apartment_name: string;
    floor: string;
    city: string;
    area: string;
    zip: string;
    state: string;
    phone: string;
    is_default: boolean;
    created_at: string;
    updated_at: string;
    user: number;
}

export interface AddressesResponse {
    status: boolean;
    data: Address[];
}

export interface AddressResponse {
    status: boolean;
    message: string;
    data: Address;
}

export interface RemoveAddressResponse {
    status: boolean;
    message: string;
}

export interface AddAddressPayload {
    address_name: string;
    address_line_1: string;
    address_line_2: string;
    building_name: string;
    apartment_name: string;
    floor: string;
    city: string;
    area: string;
    zip: string;
    state: string;
    phone: string;
    is_default: boolean;
}

export type UpdateAddressPayload = Partial<AddAddressPayload>;

// Frontend display type
export interface AddressDisplay {
    id: string;
    uuid: string;
    name: string;
    recipientName: string;
    address: string;
    phoneNumber: string;
    isDefault: boolean;
    status: "Default" | "Verify";
    fullName: string;
    country: string;
    apartment: string;
    city: string;
    state: string;
    zipCode: string;
    floor?: string;
    buildingName?: string;
    addressLine1: string;
    addressLine2: string;
    area: string;
}
// Root API response
export interface PackagesApiResponse {
    status: boolean;
    data: PackageItem[];
}

// A single package item
export interface PackageItem {
    uuid: string;
    name: string;
    description: string;
    customizable: boolean;
    is_active: boolean;
    category_name: string;
    supplier_name: string;
    items: PackageProductItem[];
    created_at: string;
    media_files?: MediaFile[];
    total_items: number;
}

// Media file object
export interface MediaFile {
    id: number;
    uuid: string;
    file: string;
    file_url: string;
    type: string; // "image", "video", etc.
    product: number | null;
    category: number | null;
    is_deleted: boolean;
    created_at: string;
    updated_at: string;
}

// Item inside the "items" array
export interface PackageProductItem {
    uuid: string;
    product_uuid: string;
    product_name: string;
    qty: number;
    price: number;
    supplier_name: string;
    images: string[];
}

// Create package request
export interface CreatePackageRequest {
    name: string;
    description: string;
    category: number;
    customizable: boolean;
    is_active: boolean;
}

// Add product to package request
export interface AddProductToPackageRequest {
    product_uuid: string;
    qty: number;
}

// Standard API response
export interface ApiResponse<T = any> {
    status: boolean;
    message?: string;
    data?: T;
}

// Package checkout response
export interface PackageCheckoutResponse {
    status: boolean;
    message: string;
    data: {
        uuid: string;
        subtotal: string;
        delivery_charge: string;
        vat_percent: string;
        vat_amount: string;
        total_amount: string;
        status: string;
        created_at: string;
        items: PackageCheckoutItem[];
    };
}

export interface PackageCheckoutItem {
    uuid: string;
    product: {
        uuid: string;
        name: string;
        price: number;
        quantity: number;
        image: string;
        is_organic: boolean;
        percentage_off: number;
    };
    unit_price: string;
    quantity: number;
    total_price: string;
}

// Package order address
export interface PackageOrderAddress {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    address_line_1: string;
    address_line_2?: string;
    apartment?: string;
    city: string;
    state: string;
    country: string;
    area: string;
    zip_code: string;
}

// Package place order request
export interface PackagePlaceOrderPayload {
    order_uuid: string;
    payment_method: "COD" | "ONLINE";
    same_as_shipping: boolean;
    shipping_address: PackageOrderAddress;
    billing_address: PackageOrderAddress;
}

// Package place order response
export interface PackagePlaceOrderResponse {
    status: boolean;
    message?: string;
    redirect_to?: string;
    telr_ref?: string;
    order_uuid?: string;
    data?: any;
}

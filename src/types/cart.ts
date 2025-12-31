// Cart Types

// Product category in cart items
export interface CartProductCategory {
    id: number;
    uuid: string;
    name: string;
}

// Product details in cart items
export interface CartProduct {
    id: number;
    uuid: string;
    name: string;
    category: CartProductCategory;
    status: string;
    image: string;
    visibility: string;
    package_type: string;
    is_organic: boolean;
    created_at: string;
}

// Cart item from API
export interface CartItemApi {
    uuid: string; // cart item uuid
    product: CartProduct;
    quantity: number;
    unit_price: string;
    compare_at_price: string;
    discount_percent: string;
    line_total: string;
}

// Cart response from API
export interface CartResponse {
    uuid: string; // cart uuid
    items: CartItemApi[];
    subtotal: string;
    delivery_charges: string;
    vat: string;
    total: string;
}

export interface UpdateQuantityPayload {
    product_uuid: string;
    quantity: number;
}

export interface RemoveProductResponse {
    status: boolean;
    message: string;
}
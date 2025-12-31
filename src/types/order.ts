// Types for checkout
export interface CheckoutProduct {
    uuid: string;
    title: string;
    image: string | null;
    actual_price: number;
    discounted_price: number;
    percentage_off: number;
    qty: number;
    is_organic: boolean;
}

export interface CheckoutItem {
    uuid: string;
    product: CheckoutProduct;
    unit_price: number;
    quantity: number;
    total_price: number;
}

export interface CheckoutData {
    uuid: string;
    subtotal: number;
    delivery_charge: number;
    vat_percent: number;
    vat_amount: number;
    total_amount: number;
    status: string;
    created_at: string;
    items: CheckoutItem[];
}

export interface CheckoutResponse {
    status: boolean;
    message: string;
    order_uuid?: string;
    data: CheckoutData;
}

// Types for order details
export interface OrderAddress {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    address_line_1: string;
    address_line_2: string;
    apartment: string;
    city: string;
    state: string;
    country: string;
    area: string;
    zip_code: string;
}

export interface OrderDetails {
    uuid: string;
    subtotal: number;
    delivery_charge: number;
    vat_percent: number;
    vat_amount: number;
    total_amount: number;
    final_amount: number;
    discount: number | null;
    status: string;
    payment_method: string;
    payment_status: string;
    fulfillment_status: string;
    delivery_status: string | null;
    delivery_method: string | null;
    shipping_address: OrderAddress | null;
    billing_address: OrderAddress | null;
    created_at: string;
    items: CheckoutItem[];
}

// Types for placing order
export interface PlaceOrderPayload {
    order_uuid: string;
    payment_method: "COD" | "ONLINE";
    same_as_shipping: boolean;
    shipping_address: OrderAddress;
    billing_address: OrderAddress;
}

export interface PlaceOrderResponse {
    status: boolean;
    message?: string;
    data?: OrderDetails;
    redirect_to?: string;
    telr_ref?: string;
    order_uuid?: string;
}

// Types for my orders list
export interface MyOrder {
    uuid: string;
    subtotal: number | null;
    delivery_charge: number | null;
    vat_percent: number | null;
    vat_amount: number | null;
    total_amount: number;
    final_amount: number;
    status: "PENDING" | "CONFIRMED" | "DELIVERED" | "CANCELLED";
    payment_method: "COD" | "ONLINE";
    payment_status: string;
    fulfillment_status: string;
    created_at: string;
    items: CheckoutItem[];
}

export interface MyOrdersResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: MyOrder[];
}
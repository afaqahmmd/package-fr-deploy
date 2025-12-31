import { useMemo } from 'react';

/**
 * Type definitions for the order details mapping
 */
interface MappedOrderItem {
  id: string;
  image: string;
  name: string;
  price: number;
  discount: number;
  quantity: number;
  weight: string;
}

interface BillingAddress {
  fullName: string;
  country: string;
  apartment: string;
  city: string;
  state: string;
  zipCode: string;
}

interface MappedOrderDetails {
  orderId: string;
  datePlaced: string;
  deliveryStatus: string;
  items: MappedOrderItem[];
  subtotal: number;
  deliveryCharges: number;
  vat: number;
  total: number;
  paymentMethod: string;
  email: string;
  billingAddress: BillingAddress;
}

/**
 * Safely extracts a numeric value from an object with fallback keys
 * @param obj - Source object
 * @param keys - Array of possible property keys to check
 * @param defaultValue - Default value if none found
 * @returns Extracted number or default
 */
const getNumericValue = (
  obj: Record<string, unknown>,
  keys: string[],
  defaultValue: number = 0
): number => {
  for (const key of keys) {
    if (typeof obj[key] === 'number') {
      return obj[key] as number;
    }
  }
  return defaultValue;
};

/**
 * Safely extracts a string value from an object with fallback keys
 * @param obj - Source object (can be null/undefined)
 * @param keys - Array of possible property keys to check
 * @param defaultValue - Default value if none found
 * @returns Extracted string or default
 */
const getStringValue = (
  obj: Record<string, unknown> | null | undefined,
  keys: string[],
  defaultValue: string = ''
): string => {
  if (!obj) return defaultValue;

  for (const key of keys) {
    if (typeof obj[key] === 'string') {
      return obj[key] as string;
    }
  }
  return defaultValue;
};

/**
 * Maps a raw order item to a structured format
 * @param item - Raw order item data
 * @returns Mapped order item with standardized structure
 */
const mapOrderItem = (item: Record<string, unknown>): MappedOrderItem => {
  const product = item.product as Record<string, unknown> | undefined;

  // Extract price with fallback keys
  const unitPrice = getNumericValue(item, ['unit_price', 'price'], 0);
  const quantity = getNumericValue(item, ['quantity'], 1);

  return {
    id: getStringValue(item, ['uuid', 'id']),
    image: (product && getStringValue(product, ['image'])) || '/logo.png',
    name: (product && getStringValue(product, ['title', 'name'])) || 'Product',
    price: unitPrice,
    discount: product ? getNumericValue(product, ['percentage_off'], 0) : 0,
    quantity,
    weight: '',
  };
};

/**
 * Maps billing address from shipping address data
 * @param shippingAddress - Raw shipping address object
 * @returns Structured billing address
 */
const mapBillingAddress = (
  shippingAddress: Record<string, unknown> | null | undefined
): BillingAddress => {
  return {
    fullName: getStringValue(shippingAddress, ['full_name', 'address_name']),
    country: getStringValue(shippingAddress, ['country']),
    apartment: getStringValue(shippingAddress, ['apartment_name']),
    city: getStringValue(shippingAddress, ['city']),
    state: getStringValue(shippingAddress, ['state']),
    zipCode: getStringValue(shippingAddress, ['zip']),
  };
};

/**
 * Custom hook to transform raw order API data into a structured, typed format
 * Handles multiple API response formats and provides fallback values
 * 
 * @param orderDetailsApi - Raw order details from API (any format)
 * @returns Mapped order details with consistent structure, or null if no data
 * 
 * @example
 * const orderDetails = useOrderDetailsMapper(apiResponse);
 * if (orderDetails) {
 *   console.log(orderDetails.orderId, orderDetails.items);
 * }
 */
export const useOrderDetailsMapper = (
  orderDetailsApi: unknown
): MappedOrderDetails | null => {
  return useMemo(() => {
    // Early return if no data provided
    if (!orderDetailsApi) return null;

    // Cast to generic object for flexible property access
    const od = orderDetailsApi as Record<string, unknown>;

    // Extract and map order items
    const itemsArray = (od.items as Array<Record<string, unknown>>) || [];
    const mappedItems = itemsArray.map(mapOrderItem);

    // Calculate subtotal with fallback to manual calculation
    const subtotal = getNumericValue(
      od,
      ['sub_total', 'subtotal'],
      mappedItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
    );

    // Extract related objects
    const shippingAddress = od.shipping_address as Record<string, unknown> | null | undefined;
    const payment = od.payment as Record<string, unknown> | undefined;
    const user = od.user as Record<string, unknown> | undefined;

    // Determine payment method from multiple possible sources
    const paymentMethod = getStringValue(od, ['payment_method']) ||
      (payment && getStringValue(payment, ['method'])) ||
      '';

    // Extract user email from multiple possible sources
    const email = getStringValue(shippingAddress, ['email', 'email_address']) ||
      (user && getStringValue(user, ['email'])) ||
      '';

    // Generate order ID from UUID
    const rawUuid = od.uuid as string;
    const orderId = rawUuid
      ? `#${rawUuid.slice(0, 12).toUpperCase()}`
      : '#UNKNOWN';

    // Format date if available
    const datePlaced = od.created_at
      ? new Date(od.created_at as string).toLocaleDateString()
      : '-';

    return {
      orderId,
      datePlaced,
      deliveryStatus: getStringValue(od, ['delivery_status', 'status'], 'Unknown'),
      items: mappedItems,
      subtotal,
      deliveryCharges: getNumericValue(od, ['delivery_cost', 'delivery_charges', 'delivery_charge']),
      vat: getNumericValue(od, ['vat']),
      total: getNumericValue(od, ['total', 'grand_total', 'final_total']),
      paymentMethod,
      email,
      billingAddress: mapBillingAddress(shippingAddress),
    };
  }, [orderDetailsApi]);
};
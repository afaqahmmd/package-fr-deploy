"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { OrderConfirmation } from "@/src/components/checkout/order-confirmation-section";
import { OrderSummary } from "@/src/components/checkout/order-summary";
import { ContactSection } from "@/src/components/checkout/contact-section";
import { ShippingAddressSection } from "@/src/components/checkout/shipping-address-section";
import { PaymentSection } from "@/src/components/checkout/payment-section";
import { DiscountCodeSection } from "@/src/components/checkout/discount-code-section";
import { BillingAddressSection } from "@/src/components/checkout/billing-address-section";
import { useCartStore } from "@/src/store/cart-store";
import { useAuthStore } from "@/src/store/auth-store";
import { useQuery } from "@tanstack/react-query";
import { getAddresses } from "@/src/lib/api/address";
import { getOrderDetails, placeOrder } from "@/src/lib/api/orders";
import { applyDiscount, removeDiscount } from "@/src/lib/api/discounts";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";

// Mock data
const MOCK_CART_ITEMS = [
  {
    id: "1",
    name: "Kiwi - Fresh & Juicy",
    image: "/italian-pasta-2.jpg",
    price: 14,
    discount: 18,
    quantity: 2,
    weight: "480 g",
  },
  {
    id: "2",
    name: "Kiwi - Fresh & Juicy",
    image: "/italian-pasta-2.jpg",
    price: 14,
    discount: 18,
    quantity: 2,
    weight: "480 g",
  },
];

const MOCK_USER = {
  email: "username@gmail.com",
  isLoggedIn: false,
};

export type FormData = {
  // Contact fields
  email?: string;
  emailNews?: boolean;
  // Shipping address fields
  firstName?: string;
  lastName?: string;
  phone?: string;
  country?: string;
  addressLine1?: string;
  addressLine2?: string;
  apartment?: string;
  city?: string;
  state?: string;
  area?: string;
  zipCode?: string;
  // Payment and billing
  paymentMethod?: string;
  discountCode?: string;
  sameAsShipping?: boolean;
  // Billing address fields
  billingFirstName?: string;
  billingLastName?: string;
  billingEmail?: string;
  billingPhone?: string;
  billingCountry?: string;
  billingAddressLine1?: string;
  billingAddressLine2?: string;
  billingApartment?: string;
  billingCity?: string;
  billingState?: string;
  billingArea?: string;
  billingZipCode?: string;
};

export default function CheckoutPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(MOCK_USER.isLoggedIn);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [appliedDiscountCode, setAppliedDiscountCode] = useState<string | null>(null);
  const [isApplyingDiscount, setIsApplyingDiscount] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("order_id");

  const { items, clearCart } = useCartStore();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const handleTrackOrder = () => {
    // Navigate to profile orders page with tracking view for this order
    if (orderId) {
      router.push(`/profile?tab=orders&view=tracking&orderId=${orderId}`);
    }
  };

  const handleApplyDiscount = async (code: string) => {
    if (!code || !orderId) {
      toast.error("Please enter a valid discount code");
      return;
    }

    if (appliedDiscountCode) {
      toast.error("A discount code is already applied. Please remove it first.");
      return;
    }

    setIsApplyingDiscount(true);
    try {
      const response = await applyDiscount({
        order_uuid: orderId,
        code_name: code,
      });

      if (response) {
        setAppliedDiscount(response.discount_amount);
        setAppliedDiscountCode(code);
      }
    } catch (error) {
      console.error("Error applying discount:", error);
    } finally {
      setIsApplyingDiscount(false);
    }
  };

  const handleRemoveDiscount = async () => {
    if (!orderId) return;

    setIsApplyingDiscount(true);
    try {
      await removeDiscount(orderId);
      setAppliedDiscount(0);
      setAppliedDiscountCode(null);
    } catch (error) {
      console.error("Error removing discount:", error);
    } finally {
      setIsApplyingDiscount(false);
    }
  };
 //(only for authenticated users)
  const {
    data: orderData,
    isLoading: orderLoading,
    isError: orderError,
  } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrderDetails(orderId!),
    enabled: !!orderId && isAuthenticated, // Only fetch if orderId exists and user is authenticated
  });

  // Fetch addresses only for authenticated users
  const {
    data: addressesList,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["addresses"],
    queryFn: getAddresses,
    enabled: isAuthenticated, // Only fetch if user is authenticated
  });

  const defaultAddress = addressesList?.data.find(
    (address) => address.is_default
  );

  console.log("items in checkout to order:", items);
  console.log("order data from API:", orderData);

  const { control, handleSubmit, watch } = useForm<FormData>({
    defaultValues: {
      email: MOCK_USER.email,
      firstName: "",
      lastName: "",
      phone: defaultAddress?.phone || "",
      addressLine1: defaultAddress?.address_line_1 || "",
      addressLine2: defaultAddress?.address_line_2 || "",
      apartment: defaultAddress?.apartment_name || "",
      city: defaultAddress?.city || "",
      state: defaultAddress?.state || "",
      area: defaultAddress?.area || "",
      zipCode: defaultAddress?.zip || "",
      country: "United States",
      paymentMethod: "credit-card",
      sameAsShipping: true,
    },
  });

  const onSubmit = async (data: FormData) => {
    if (!orderId) {
      console.error("Missing orderId");
      return;
    }

    setIsSubmitting(true);
    try {
      // Determine payment method based on user selection
      const paymentMethod =
        data.paymentMethod === "credit-card" ? "ONLINE" : "COD";

      // Construct shipping address
      const shippingAddress = {
        first_name: data.firstName || "",
        last_name: data.lastName || "",
        email: data.email || "",
        phone: data.phone || "",
        address_line_1: data.addressLine1 || "",
        address_line_2: data.addressLine2 || "",
        apartment: data.apartment || "",
        city: data.city || "",
        state: data.state || "",
        country: data.country || "",
        area: data.area || "",
        zip_code: data.zipCode || "",
      };

      // Construct billing address (use shipping if same_as_shipping is true)
      const billingAddress = data.sameAsShipping
        ? shippingAddress
        : {
            first_name: data.billingFirstName || "",
            last_name: data.billingLastName || "",
            email: data.billingEmail || data.email || "",
            phone: data.billingPhone || "",
            address_line_1: data.billingAddressLine1 || "",
            address_line_2: data.billingAddressLine2 || "",
            apartment: data.billingApartment || "",
            city: data.billingCity || "",
            state: data.billingState || "",
            country: data.billingCountry || "",
            area: data.billingArea || "",
            zip_code: data.billingZipCode || "",
          };

      // Call placeOrder API with the required payload
      const placeOrderResponse = await placeOrder({
        order_uuid: orderId,
        payment_method: paymentMethod,
        same_as_shipping: data.sameAsShipping || true,
        shipping_address: shippingAddress,
        billing_address: billingAddress,
      });

      console.log("Order placed successfully", placeOrderResponse);
      
      // If there's a redirect URL (payment gateway), redirect user
      if (placeOrderResponse?.redirect_to) {
        console.log("Redirecting to payment gateway:", placeOrderResponse.redirect_to);
        // Redirect to payment gateway
        if (typeof window !== "undefined") {
          window.location.href = placeOrderResponse.redirect_to;
        }
        return; // Don't set order submitted state, let the redirect handle it
      }
      
      // Otherwise show order confirmation
      setSubmittedData(data);
      setOrderSubmitted(true);
      clearCart(); // Empty the cart after successful order placement
    } catch (error) {
      console.error("Error placing order:", error);
      // Handle error (show toast notification, etc.)
    } finally {
      setIsSubmitting(false);
    }
  };

  // Use order data if available, otherwise use hardcoded values
  const subTotal = orderData?.subtotal || 400;
  const deliveryCharges = orderData?.delivery_charge || 0;
  const vat = orderData?.vat_amount || 0;
  const discount = orderData?.discount || appliedDiscount;

  if (isLoading || orderLoading) return <p>Loading...</p>;
  if (isError || orderError) return <p>Error loading data</p>;

  if (orderSubmitted && submittedData) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto w-[85vw] py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <OrderConfirmation
                orderID={orderId || ""}
                items={items}
                contactEmail={submittedData.email || MOCK_USER.email}
                shippingAddress={{
                  fullName: `${submittedData.firstName || ""} ${submittedData.lastName || ""}`.trim() || "Customer",
                  street: submittedData.addressLine1 || "N/A",
                  city: submittedData.city || "N/A",
                  state: submittedData.state || "N/A",
                  country: submittedData.country || "N/A",
                  zipCode: submittedData.zipCode || "N/A",
                }}
                billingAddress={
                  !submittedData.sameAsShipping
                    ? {
                        fullName: `${submittedData.billingFirstName || ""} ${submittedData.billingLastName || ""}`.trim() || "Customer",
                        street: submittedData.billingAddressLine1 || "N/A",
                        city: submittedData.billingCity || "N/A",
                        state: submittedData.billingState || "N/A",
                        country: submittedData.billingCountry || "N/A",
                        zipCode: submittedData.billingZipCode || "N/A",
                      }
                    : undefined
                }
                paymentMethod={submittedData.paymentMethod || "credit-card"}
                onContinueShopping={() => {
                  setOrderSubmitted(false);
                  setSubmittedData(null);
                }}
                onTrackOrder={handleTrackOrder}
              />
            </div>
            <div>
              <OrderSummary
                items={items}
                subTotal={subTotal}
                deliveryCharges={deliveryCharges}
                vat={vat}
                discount={discount}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto w-[85vw] py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Contact Section */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <ContactSection
                  control={control}
                  isLoggedIn={isLoggedIn}
                  userEmail={MOCK_USER.email}
                  onLogout={() => setIsLoggedIn(false)}
                />
              </div>

              {/* Shipping Address Section */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <ShippingAddressSection control={control} />
              </div>

              {/* Payment Section */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <PaymentSection control={control} />
              </div>

              {/* Discount Code Section */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <DiscountCodeSection
                  control={control}
                  onApply={handleApplyDiscount}
                  onRemove={handleRemoveDiscount}
                  appliedCode={appliedDiscountCode}
                  isApplying={isApplyingDiscount}
                />
              </div>

              {/* Billing Address Section */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <BillingAddressSection control={control} watch={watch} />
              </div>

              {/* Submit Button */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-teal-500 hover:bg-teal-600 text-white h-12 disabled:opacity-50"
                >
                  {isSubmitting ? "Placing Order..." : "Confirm Order →"}
                </Button>
              </div>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <OrderSummary
              items={items}
              subTotal={subTotal}
              deliveryCharges={deliveryCharges}
              vat={vat}
              discount={appliedDiscount}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

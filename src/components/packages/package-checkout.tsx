"use client";

import { useState,useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/src/store/auth-store";
import { createPackageCheckout, placePackageOrder } from "@/src/lib/api/packages";
import { useQuery } from "@tanstack/react-query";
import { getAddresses } from "@/src/lib/api/address";
import { applyDiscount, removeDiscount } from "@/src/lib/api/discounts";
import { toast } from "react-toastify";
import { ShippingAddressSection } from "@/src/components/checkout/shipping-address-section";
import { BillingAddressSection } from "@/src/components/checkout/billing-address-section";
import { PaymentSection } from "@/src/components/checkout/payment-section";
import { ContactSection } from "@/src/components/checkout/contact-section";
import { DiscountCodeSection } from "@/src/components/checkout/discount-code-section";
import { PackageCheckoutResponse, PackageOrderAddress } from "@/src/types/packages";

export type PackageFormData = {
  email?: string;
  emailNews?: boolean;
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
  paymentMethod?: string;
  sameAsShipping?: boolean;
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

const MOCK_USER = {
  email: "username@gmail.com",
  isLoggedIn: false,
};

export default function PackageCheckout({ packageId }: { packageId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const packageName = searchParams.get("name") || "Package";

  const { isAuthenticated } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [appliedDiscountCode, setAppliedDiscountCode] = useState<string | null>(null);
  const [isApplyingDiscount, setIsApplyingDiscount] = useState(false);
  const [orderData, setOrderData] = useState<PackageCheckoutResponse | null>(null);
  const [submittedData, setSubmittedData] = useState<PackageFormData | null>(null);

  // Fetch order data on load
  const {
    data: addressesList,
    isLoading: addressesLoading,
  } = useQuery({
    queryKey: ["addresses"],
    queryFn: getAddresses,
    enabled: isAuthenticated,
  });

  const defaultAddress = addressesList?.data.find(
    (address) => address.is_default
  );

  const { control, handleSubmit, watch } = useForm<PackageFormData>({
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

  // Load checkout data
  const loadCheckoutData = async () => {
    setIsLoading(true);
    try {
      const data = await createPackageCheckout(packageId);
      setOrderData(data);
      console.log("Checkout data loaded:", data);
    } catch (error) {
      console.error("Error loading checkout data:", error);
      toast.error("Failed to load package details. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Load checkout data on component mount
 useEffect(() => {
    loadCheckoutData();
  }, [packageId]);

  const handleApplyDiscount = async (code: string) => {
    if (!code || !orderData?.data?.uuid) {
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
        order_uuid: orderData.data.uuid,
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
    if (!orderData?.data?.uuid) return;

    setIsApplyingDiscount(true);
    try {
      await removeDiscount(orderData.data.uuid);
      setAppliedDiscount(0);
      setAppliedDiscountCode(null);
    } catch (error) {
      console.error("Error removing discount:", error);
    } finally {
      setIsApplyingDiscount(false);
    }
  };

  const onSubmit = async (data: PackageFormData) => {
    if (!orderData?.data?.uuid) {
      toast.error("Missing order ID. Please try again.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Determine payment method
      const paymentMethod =
        data.paymentMethod === "credit-card" ? "ONLINE" : "COD";

      // Construct shipping address
      const shippingAddress: PackageOrderAddress = {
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

      // Construct billing address
      const billingAddress: PackageOrderAddress = data.sameAsShipping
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

      // Place order
      const placeOrderResponse = await placePackageOrder({
        order_uuid: orderData.data.uuid,
        payment_method: paymentMethod,
        same_as_shipping: data.sameAsShipping || true,
        shipping_address: shippingAddress,
        billing_address: billingAddress,
      });

      // Handle redirect if payment gateway URL is present
      if (placeOrderResponse?.redirect_to) {
        console.log("Redirecting to payment gateway:", placeOrderResponse.redirect_to);
        if (typeof window !== "undefined") {
          window.location.href = placeOrderResponse.redirect_to;
        }
        return;
      }

      // Show confirmation
      setSubmittedData(data);
      toast.success("Package order placed successfully!");
    } catch (error) {
      console.error("Error placing order:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading || addressesLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading checkout...</p>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <h2 className="text-2xl font-bold mb-2">Error</h2>
        <p className="text-muted-foreground mb-6">
          Failed to load package checkout details
        </p>
        <Button onClick={() => router.back()}>Go Back</Button>
      </div>
    );
  }

  const { data: checkoutData } = orderData;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto w-[90vw] py-6 sm:py-8">
        <h1 className="text-3xl font-bold mb-6">{packageName} - Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Contact Section */}
              {/* <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <ContactSection
                  control={control}
                  isLoggedIn={true}
                  userEmail={MOCK_USER.email}
                  onLogout={() => {}}
                />
              </div> */}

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

          {/* Order Summary */}
          <aside className="bg-white border rounded-lg p-4 sm:p-6 h-fit sticky top-20">
            <h3 className="text-lg font-semibold mb-4">Order Summary</h3>

            {/* Package Items */}
            <div className="mb-4 pb-4 border-b">
              <h4 className="font-medium mb-3">Items</h4>
              {checkoutData.items.map((item) => (
                <div key={item.uuid} className="flex justify-between mb-2 text-sm">
                  <span>
                    {item.product.name} x{item.quantity}
                  </span>
                  <span className="font-medium">${item.total_price}</span>
                </div>
              ))}
            </div>

            {/* Pricing */}
            <div className="space-y-2 mb-4 pb-4 border-b">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span>${checkoutData.subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Delivery</span>
                <span>${checkoutData.delivery_charge}</span>
              </div>
              {parseFloat(checkoutData.vat_amount) > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">VAT</span>
                  <span>${checkoutData.vat_amount}</span>
                </div>
              )}
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-sm text-destructive">
                  <span>Discount</span>
                  <span>-${appliedDiscount}</span>
                </div>
              )}
            </div>

            {/* Total */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold">Total</span>
              <span className="text-xl font-bold">
                ${(parseFloat(checkoutData.total_amount) - appliedDiscount).toFixed(2)}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

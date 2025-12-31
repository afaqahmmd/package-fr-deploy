"use client";

import { useAuthStore } from "@/src/store/auth-store";
import { useCartStore } from "@/src/store/cart-store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createDraftOrder } from "@/src/lib/api/orders";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import DirhamSybmol from "../shared/dirham-symbol";

const DELIVERY_CHARGES = 10;
const VAT_PERCENTAGE = 0.1;

export function OrderSummary() {
  const { items, getTotalPrice, syncWithBackend } = useCartStore();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = getTotalPrice();
  const vat = subtotal * VAT_PERCENTAGE;
  const total = subtotal + DELIVERY_CHARGES + vat;

  const handleProceedToCheckout = async () => {
    // Check if cart is empty
    if (items.length === 0) {
      alert("Your cart is empty. Please add items before checkout.");
      return;
    }

    setIsProcessing(true);
    console.log("items to checkout", items);

    try {
      // If user is authenticated, sync cart with backend before checkout
      if (isAuthenticated) {
        console.log("Syncing cart with backend before checkout...");
        await syncWithBackend(isAuthenticated);
      }

      // Step 2: Create draft order (this calls /api/orders/checkout/)
      console.log("Creating draft order...");
      const checkoutResponse = await createDraftOrder();
      console.log("Draft checkout order response:", checkoutResponse);

      const orderUuid = checkoutResponse?.order_uuid || checkoutResponse?.data.uuid || "";
      console.log("Order UUID:", orderUuid);

      // Navigate to checkout page
      router.push(`/checkout?order_id=${orderUuid}`);
      setTimeout(() => {
        setIsProcessing(false);
      }, 400);
    } catch (error) {
      console.error("Error during checkout preparation:", error);
      alert("Failed to prepare checkout. Please try again.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 h-fit sticky top-4">
      <h3 className="text-lg font-semibold mb-3 text-gray-900">
        Order Summery
      </h3>
      <div className="border-t border-gray-200 mb-4"></div>

      <div className="space-y-3 mb-6 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">
            Sub Total ({items.reduce((sum, item) => sum + item.quantity, 0)}{" "}
            items)
          </span>
          <span className="font-semibold text-gray-800">
            {subtotal.toFixed(2)}{" "}
            <DirhamSybmol width={12} height={12} className="inline-block" />
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Delivery Charges</span>
          <span className="font-semibold text-gray-800 flex gap-1 items-center">
            {DELIVERY_CHARGES}{" "}
            <DirhamSybmol width={12} height={12} className="inline-block" />
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">VAT</span>
          <span className="font-semibold text-gray-800 flex gap-1 items-center">
            {vat.toFixed(2)}{" "}
            <DirhamSybmol width={12} height={12} className="inline-block" />
          </span>
        </div>

        <div className="border-t border-gray-200" />

        <div className="flex justify-between items-center pt-1">
          <span className="font-bold text-lg text-gray-900">
            Total (VAT included )
          </span>
          <span className="font-bold text-lg text-gray-900 flex gap-1 items-center">
            {total.toFixed(2)}{" "}
            <DirhamSybmol width={12} height={12} className="inline-block" />
            {/* <Image
              src="/dirham.png"
              alt="AED"
              width={14}
              height={14}
              className="object-contain"
            /> */}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <Button
          variant="gradient"
          onClick={handleProceedToCheckout}
          disabled={isProcessing || items.length === 0}
          className="w-full text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 shadow-sm"
        >
          {isProcessing ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Preparing checkout...</span>
            </>
          ) : (
            "Proceed To Checkout"
          )}
        </Button>

        <Link
          href="/"
          className="block w-full text-center border border-teal-500 text-teal-600 hover:bg-teal-50 font-medium py-1.5 rounded-lg transition"
        >
          Continue Shopping →
        </Link>
      </div>

      {!isAuthenticated && items.length > 0 && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
          💡 You can checkout as a guest or{" "}
          <Link href="/login" className="underline font-medium">
            login
          </Link>{" "}
          to save your cart.
        </div>
      )}
    </div>
  );
}

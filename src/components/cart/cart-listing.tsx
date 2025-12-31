"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/src/store/cart-store";
import { useAuthStore } from "@/src/store/auth-store";
import { useRouter } from "next/navigation";
import { createDraftOrder } from "@/src/lib/api/orders";

type CartItem = {
  id: string;
  title: string;
  price: number;
  qty: number;
  image?: string;
};

// Simple mock; replace with props or fetch/store
const mockItems: CartItem[] = [
  { id: "p1", title: "Espresso Beans", price: 12.99, qty: 2 },
  { id: "p2", title: "Coffee Mug", price: 8.5, qty: 1 },
];

export function CartList() {
  const { items, getTotalPrice, syncWithBackend } = useCartStore();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = getTotalPrice();
  const shippingCost = 0; // Free shipping
  const total = subtotal + shippingCost;

  const handleProceedToCheckout = async () => {
    // Check if cart is empty
    if (items.length === 0) {
      alert("Your cart is empty. Please add items before checkout.");
      return;
    }

    setIsProcessing(true);

    try {
      // If user is authenticated, sync cart with backend before checkout
      if (isAuthenticated) {
        console.log("Syncing cart with backend before checkout...");
        await syncWithBackend(isAuthenticated);
      }

      // Create draft order to get order_id
      console.log("Creating draft order...");
      const draftOrderResponse = await createDraftOrder();
      
      if (!draftOrderResponse || !draftOrderResponse.data?.uuid) {
        throw new Error("Failed to create draft order");
      }

      const orderId = draftOrderResponse.data.uuid;
      console.log("Draft order created with ID:", orderId);

      // Navigate to checkout page with order_id
      router.push(`/checkout?order_id=${orderId}`);
    } catch (error) {
      console.error("Error during checkout preparation:", error);
      alert("Failed to prepare checkout. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  // Show empty state if no items
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6">
          Add items to your cart to get started
        </p>
        <Button onClick={() => router.push("/")}>Continue Shopping</Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Items column */}
      <div className="col-span-2 space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-card border rounded-lg p-4"
          >
            <div className="h-16 w-16 bg-gray-100 rounded flex items-center justify-center text-sm overflow-hidden">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-gray-400">No image</span>
              )}
            </div>

            <div className="flex-1">
              <h3 className="font-medium">{item.name}</h3>
              <p className="text-sm text-muted-foreground">
                ${(item.discounted_price || item.price).toFixed(2)}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Input
                value={String(item.quantity)}
                readOnly
                className="w-16 text-center"
              />
              <div className="text-right">
                <p className="font-semibold">
                  $
                  {(
                    (item.discounted_price || item.price) * item.quantity
                  ).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary column */}
      <aside className="bg-card border rounded-lg p-4">
        <h4 className="text-lg font-semibold mb-2">Order Summary</h4>
        <div className="flex justify-between mb-1">
          <span className="text-sm text-muted-foreground">Subtotal</span>
          <span className="font-medium">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-4">
          <span className="text-sm text-muted-foreground">Shipping</span>
          <span className="font-medium">
            {shippingCost === 0
              ? "Free"
              : `$${Number(shippingCost).toFixed(2)}`}
          </span>
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm">Total</span>
            <span className="text-lg font-semibold">${total.toFixed(2)}</span>
          </div>
          <Button
            className="w-full"
            variant={"gradient"}
            onClick={handleProceedToCheckout}
            disabled={isProcessing || items.length === 0}
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              "Proceed to Checkout"
            )}
          </Button>
          {/* User Status Message */}
          {!isAuthenticated && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-800">
                💡 Checkout as guest or login to save your cart
              </p>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

"use client";

// import { useEffect } from "react";
import { CartItem } from "@/src/components/cart/cart-items";
import { EmptyCart } from "@/src/components/cart/empty-cart";
import { OrderSummary } from "@/src/components/cart/order-summary";
import { useCartStore } from "@/src/store/cart-store";
// import { useAuthStore } from "@/src/store/auth-store";

export default function CartPage() {
  const { items, isLoading, fetchCartFromBackend } = useCartStore();
  console.log("Cart items:", items);
  // const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // Fetch cart from backend on mount if user is authenticated
  // useEffect(() => {
  //   if (isAuthenticated) {
  //     fetchCartFromBackend();
  //   }
  // }, [isAuthenticated, fetchCartFromBackend]);

  if (isLoading) {
    return (
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-600">Loading your cart...</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 container mx-auto w-[85vw] ">
      {items.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 ">
          {/* Cart Items */}
          <div className="lg:col-span-2 bg-white p-6  rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold mb-2 border-b border-gray-300">
              Your Cart{" "}
              <span className="text-gray-400 font-normal text-xs">
                ({items.length} {items.length === 1 ? "item" : "items"})
              </span>
            </h2>

            {items.map((item) => (
              <CartItem
                key={item.id}
                id={item.id}
                image={item.image}
                name={item.name}
                stock={item.stock}
                weight="480 g"
                price={item.discounted_price || item.price}
                originalPrice={
                  item.price !== item.discounted_price ? item.price : undefined
                }
                quantity={item.quantity}
                discount={
                  item.price !== item.discounted_price
                    ? Math.round(
                        ((item.price - item.discounted_price) / item.price) *
                          100
                      )
                    : 0
                }
              />
            ))}
          </div>

          {/* Order Summary */}
          <OrderSummary />
        </div>
      )}
    </main>
  );
}

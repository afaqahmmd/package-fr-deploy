"use client";

import { useWishlistStore } from "@/src/store/wishlist-store";
import { useCartStore } from "@/src/store/cart-store";
import { EmptyWishlist } from "./empty-wishlist";
import { WishlistItemCard } from "./wishlist-item-card";
import { useAuthStore } from "@/src/store/auth-store";
import { Button } from "@/components/ui/button";
import Trash from "../icons/utility/trash";

export function WishlistSection() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const wishlistItems = useWishlistStore((state) => state.items);
  const clearWishlist = useWishlistStore((state) => state.clearWishlist);
  const addToCart = useCartStore((state) => state.addItem);

  const handleMoveAllToCart = () => {
    wishlistItems.forEach((item) => {
      addToCart(
        {
          id: item.uuid,
          name: item.name,
          price: item.price,
          discounted_price: item.price,
          image: "/logo.png",
        },
        isAuthenticated
      );
    });
    clearWishlist();
  };

  const handleDeleteAll = () => {
    clearWishlist();
  };

  if (wishlistItems.length === 0) {
    return <EmptyWishlist />;
  }

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex justify-between items-center gap-4">
        <h1 className="text-2xl font-semibold text-gray-900">Wishlist</h1>
        <div className="flex gap-3">
          <Button
            onClick={handleDeleteAll}
            className="px-6 border h-11 border-red-500 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer font-normal text-sm transition-colors"
          >
            <Trash className="inline-block mr-2" />
            Delete All
          </Button>
          <Button
            variant={"gradient"}
            onClick={handleMoveAllToCart}
            className="px-6 h-11 bg-teal-500 hover:bg-teal-600 text-white rounded-lg cursor-pointer font-semibold text-sm transition-colors"
          >
            Move All To Cart
          </Button>
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {wishlistItems.map((item) => (
          <WishlistItemCard
            key={item.uuid}
            id={item.uuid}
            name={item.name}
            image={item.image || "/logo.png"}
            price={item.price}
            description={item.description}
            badge={item.badge}
            discount={item.discount_percentage || 0}
            sold_count={item.sold_count}
          />
        ))}
      </div>
    </div>
  );
}

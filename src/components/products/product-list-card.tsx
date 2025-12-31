"use client";

import { Heart, Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useProductStore } from "@/src/hooks/useProductStore";
import { useWishlistStore } from "@/src/store/wishlist-store";
import { usePackageStore } from "@/src/store/packages-store";

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  originalPrice?: number;
  badge?: {
    text: string;
    color: "teal" | "orange";
  };
  rating: number;
  inStock: boolean;
  discount?: number;
  totalSold?: number;
}
import { BestSellerProduct } from "@/src/types/products";
import { useCartStore } from "@/src/store/cart-store";
import { useAuthStore } from "@/src/store/auth-store";

interface ProductListCardProps {
  product: BestSellerProduct;
  onAddToCart?: (product: BestSellerProduct) => void;
  onAddToWishlist?: (product: BestSellerProduct) => void;
  isInWishlist?: boolean;
  mode?: "cart" | "package" | "edit-package";
}

export function ProductListCard({
  product,
  onAddToCart,
  onAddToWishlist,
  mode = "cart",
}: ProductListCardProps) {
  const addWishlist = useWishlistStore((s) => s.addItem);
  const removeWishlist = useWishlistStore((s) => s.removeItem);
  const checkInWishlist = useWishlistStore((s) => s.isInWishlist);
  const hasHydrated = useWishlistStore((s) => s.hasHydrated);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isFavorite = hasHydrated ? checkInWishlist(product.uuid) : false;

  const store = useProductStore(mode);
  const packageStore = usePackageStore();
  const cartStore = useCartStore();

  // Get current quantity for this product
  const quantity =
    store.items.find((i) => i.id === product.uuid)?.quantity ?? 0;

  // product.badge?.color === "orange"
  //   ? "bg-yellow-400 text-black"
  //   : "bg-teal-500 text-white";

  const defaultSupplier = product.suppliers?.[0];
  const price = defaultSupplier ? parseFloat(defaultSupplier.price) : 0;
  const comparePrice = defaultSupplier ? parseFloat(defaultSupplier.compare_at_price) : 0;
  const discountPercent = comparePrice > 0 ? Math.round(((comparePrice - price) / comparePrice) * 100) : 0;

  const handleWishlist = () => {
    if (isFavorite) {
      removeWishlist(product.uuid);
    } else {
      addWishlist({
        uuid: product.uuid,
        name: product.name,
        price: price,
        description: product.description || "",
        discount_percentage: discountPercent,
        badge: product.tags?.[0] || product.category?.name || "Product",
        discounted_price: price,
        items_in_stock: defaultSupplier?.quantity || 0,
        sold_count: defaultSupplier?.quantity || 0,
      });
    }

    // still call callback if parent wants it
    onAddToWishlist?.(product);
  };

  const handleIncrease = async (e: React.MouseEvent) => {
    // Prevent event bubbling to parent Link
    e.preventDefault();
    e.stopPropagation();

    if ((defaultSupplier?.quantity ?? 0) <= 0) return;

    if (mode === "edit-package") {
      // Call the callback for edit-package mode
      onAddToCart?.(product);
    } else if (mode === "package") {
      // Add to package store
      packageStore.addItem({
        id: product.uuid,
        name: product.name,
        price: price,
        image: product.images?.[0]?.image_url || "/logo.png",
      });
    } else {
      // Default: Add to cart
      await cartStore.addItem(
        {
          id: product.uuid.toString(),
          name: product.name,
          price: comparePrice,
          discounted_price: price,
          image: product.images?.[0]?.image_url || "/logo.png",
          stock: defaultSupplier?.quantity,
        },
        isAuthenticated
      );
    }
  };

  const handleDecrease = async (e: React.MouseEvent) => {
    // Prevent event bubbling to parent Link
    e.preventDefault();
    e.stopPropagation();

    if (mode === "edit-package") {
      // Don't allow decrease in edit mode
      return;
    } else if (mode === "package") {
      // Decrease in package store
      packageStore.decrementItem(product.uuid);
    } else {
      // Default: Decrease in cart
      console.log("DECREASE : ", product);
      await cartStore.decrementItem(product.uuid.toString(), isAuthenticated);
    }
  };

  return (
    <div className="flex gap-4 bg-white rounded-lg p-4 border border-gray-100 hover:shadow-md transition-shadow">
      {/* Image Section */}
      <div className="relative w-32 h-32 shrink-0 bg-gray-50 rounded-lg overflow-hidden">
        <Image
          src={product.images?.[0]?.image_url || "/logo.png"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* {product.badge && (
          <div
            className={`absolute top-2 left-2 ${badgeColor} px-2 py-0.5 rounded text-[10px] font-semibold`}
          >
            {product.badge.text}
          </div>
        )} */}
      </div>

      {/* Content Section */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-medium text-base text-gray-900 mb-1">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2 mb-2">
            {product.description}
          </p>

          {/* <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={
                    i < Math.floor(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
            <span className="text-xs text-gray-600">{product.rating}</span>
          </div> */}

          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg font-semibold text-black">
              {price.toFixed(2)} ₿
            </span>
            {comparePrice > 0 && (
              <>
                <span className="text-sm text-gray-400 line-through">
                  {comparePrice.toFixed(2)} ₿
                </span>
                {discountPercent > 0 && (
                  <span className="text-sm font-medium text-teal-600">
                    {discountPercent}% Off
                  </span>
                )}
              </>
            )}
          </div>

          {/* {product.totalSold && (
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <ShoppingCart className="text-orange-500" size={12} />+
              {product.totalSold} units sold recently
            </p>
          )} */}
        </div>
      </div>

      {/* Actions Section */}

      <div className="flex flex-col gap-2 justify-center items-end">
        <Button
          onClick={handleWishlist}
          variant="ghost"
          size="icon"
          className="h-8 w-8 bg-white/90 hover:bg-white"
        >
          <Heart
            size={16}
            className={
              isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"
            }
          />
        </Button>
        <div className="relative">
          <Button
            onClick={(e) => handleIncrease(e)}
            disabled={(defaultSupplier?.quantity ?? 0) <= 0}
            className="bg-teal-600 hover:bg-teal-700 text-white"
          >
            {quantity == 0 ? (
              <>
                <ShoppingCart size={16} className="mr-2" />
                Add To Cart
              </>
            ) : (
              <>
                <Plus size={16} className="mr-2" />
                Add More
              </>
            )}
          </Button>

          {/* Quantity Badge */}
          {quantity > 0 && (
            <span
              className="absolute -top-1 -right-1 bg-orange-500 text-white 
      text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center "
            >
              {quantity}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

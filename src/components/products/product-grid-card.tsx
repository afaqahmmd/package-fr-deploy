"use client";

import { useState } from "react";
import { ShoppingCart, Plus, Trash2, Minus, Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useProductStore } from "@/src/hooks/useProductStore";
import { usePackageStore } from "@/src/store/packages-store";
import { BestSellerProduct } from "@/src/types/products";
import Link from "next/link";
import DirhamSybmol from "../shared/dirham-symbol";
import { useWishlistStore } from "@/src/store/wishlist-store";
import HeartIcon from "../icons/heart";
import HeartIconFilled from "../icons/heart-filled";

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

interface ProductGridCardProps {
  product: BestSellerProduct;
  onAddToCart?: (product: BestSellerProduct) => void;
  onAddToWishlist?: (product: BestSellerProduct) => void;
  isInWishlist?: boolean;
  mode?: "cart" | "package" | "edit-package";
}

export function ProductGridCard({
  product,
  onAddToCart,
  onAddToWishlist,
  mode = "cart",
}: ProductGridCardProps) {
  const addWishlist = useWishlistStore((s) => s.addItem);
  const removeWishlist = useWishlistStore((s) => s.removeItem);
  const checkInWishlist = useWishlistStore((s) => s.isInWishlist);
  const hasHydrated = useWishlistStore((s) => s.hasHydrated);
  const [isHovering, setIsHovering] = useState(false);

  const isFavorite = hasHydrated ? checkInWishlist(product.uuid) : false;

  const [showAddButton, setShowAddButton] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Use correct store (cart or package)
  const store = useProductStore(mode);
  const packageStore = usePackageStore();

  const quantity =
    store.items.find((i) => i.id === product.uuid)?.quantity ?? 0;

  const defaultSupplier = product.suppliers?.[0];
  const price = defaultSupplier ? parseFloat(defaultSupplier.price) : 0;
  const comparePrice = defaultSupplier
    ? parseFloat(defaultSupplier.compare_at_price)
    : 0;
  const discountPercent =
    comparePrice > 0
      ? Math.round(((comparePrice - price) / comparePrice) * 100)
      : 0;

  const badgeColor = "bg-yellow-400 text-black";
  // product.badge?.color === "orange"
  //   ? "bg-yellow-400 text-black"
  //   : "bg-teal-500 text-white";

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
        image: product.images?.[0]?.image_url || "/logo.png",
      });
    }

    // still call callback if parent wants it
    onAddToWishlist?.(product);
  };

  const handleIncrease = () => {
    console.log("Increasing quantity for product:", product.uuid);
    if (mode === "package") {
      // Package store only needs product data
      packageStore.addItem({
        id: product.uuid,
        name: product.name,
        price: price,
        image: product.images?.[0]?.image_url || "/logo.png",
      });
    } else {
      // Cart store needs product data and isAuthenticated flag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (store as any).addItem(
        {
          id: product.uuid,
          name: product.name,
          price: comparePrice,
          discounted_price: price,
          image: product.images?.[0]?.image_url || "/logo.png",
          stock: defaultSupplier?.quantity,
        },
        false
      );
    }
  };

  const handleDecrease = () => {
    if (mode === "edit-package") {
      // In edit mode, don't allow quantity changes via this UI
      return;
    }
    if (mode === "package") {
      // Package store only needs product id
      packageStore.decrementItem(product.uuid);
    } else {
      // Cart store needs id and isAuthenticated flag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (store as any).decrementItem(product.uuid, false);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image Section */}
      {isHovering && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 pointer-events-none">
          <Image
            src={product.images?.[0]?.image_url || "/logo.png"}
            // src={"/logo.png"}
            alt={product.name}
            className="max-h-[80vh] max-w-[80vw] rounded-lg shadow-xl transition-transform scale-100"
            width={500}
            height={500}
          />
        </div>
      )}
      <div
        className="relative w-full aspect-square bg-gray-50 overflow-hidden group"
        onMouseEnter={() => setShowAddButton(true)}
        onMouseLeave={() => setShowAddButton(false)}
      >
        <Image
          src={product.images?.[0]?.image_url || "/logo.png"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Badge */}
        {/* {product.badge && (
          <div
            className={`absolute top-2 left-2 ${badgeColor} px-2 py-1 rounded text-[10px] font-semibold`}
          >
            {product.badge.text}
          </div>
        )} */}

        {/* Wishlist button */}
        <Button
          onClick={handleWishlist}
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 bg-white/90 hover:bg-white cursor-pointer "
        >
          {/* <Heart
            size={16}
            className={
              isFavorite ? "fill-red-500 text-red-500" : "text-gray-400 "
            }
          /> */}
          {isFavorite ? (
            <HeartIconFilled className="w-4 h-4 fill-red-500 text-red-500" />
          ) : (
            <HeartIcon className="w-4 h-4 text-gray-400 bg-transparent" />
          )}
        </Button>

        <Link
          className="absolute bottom-2 left-2 bg-white/90 p-2 rounded-full hover:bg-white shadow-md"
          href={"/logo.png"}
          target="_blank"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <Eye size={16} className="text-gray-400 hover:text-gray-600" />
        </Link>

        {/* Floating Cart Icon / Quantity Controller */}
        <div
          className="absolute bottom-2 right-2"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence initial={false} mode="wait">
            {quantity === 0 && !isHovered ? (
              <motion.div
                key="cart"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  // onClick={handleIncrease}
                  onClick={() => {
                    console.log("mode for add to cart:", mode);
                    if (mode === "edit-package" || mode === "package") {
                      onAddToCart?.(product);
                    } else {
                      handleIncrease();
                    }
                  }}
                  size="icon"
                  className=" rounded-full shadow-md"
                  variant={"gradient"}
                >
                  <ShoppingCart className="text-white" size={16} />
                </Button>
              </motion.div>
            ) : quantity > 0 && !isHovered ? (
              <motion.div
                key="cart-with-badge"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <Button
                  onClick={() => {
                    console.log("mode for add to cart:", mode);

                    if (mode === "edit-package" || mode === "package") {
                      onAddToCart?.(product);
                    } else {
                      handleIncrease();
                    }
                  }}
                  size="icon"
                  className=" rounded-full shadow-md"
                  variant={"gradient"}
                >
                  <ShoppingCart className="text-white" size={16} />
                </Button>
                <div className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-md">
                  {quantity}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="quantity"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="flex items-center gap-2 bg-teal-600 text-white rounded-full px-2 py-1 shadow-md"
              >
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-white hover:bg-teal-700 h-7 w-7 rounded-full"
                  onClick={handleDecrease}
                >
                  {quantity === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
                </Button>
                <span className="text-sm font-medium w-6 text-center">
                  {quantity}
                </span>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-white hover:bg-teal-700 h-7 w-7 rounded-full"
                  // onClick={(e) => {
                  //   if (
                  //     product?.supplier &&
                  //     product?.supplier?.stock > quantity
                  //   ) {
                  //     handleIncrease(e);
                  //   }
                  onClick={() => {
                    if (mode === "edit-package") {
                      onAddToCart?.(product);
                      return;
                    }
                    const stock = product?.suppliers?.[0]?.quantity;

                    if (typeof stock === "number" && stock > quantity) {
                      handleIncrease();
                    }
                  }}
                >
                  <Plus size={14} />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4">
        <h3 className="font-medium text-xs sm:text-sm text-gray-900 mb-1 line-clamp-1">
          {product.name}
        </h3>

        <p className="text-xs text-gray-500 line-clamp-2 mb-2">
          {product.description}
        </p>

        {/* Rating */}
        {/* <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={
                  i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">({product.rating})</span>
        </div> */}

        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span className="text-sm sm:text-base items-center flex font-semibold gap-0.5 text-black">
            {price.toFixed(2)}{" "}
            <DirhamSybmol width={12} height={12} className="inline-block" />
          </span>
          {comparePrice > 0 && (
            <>
              <span className="text-xs text-gray-400 flex items-center gap-0.5 line-through">
                {comparePrice.toFixed(2)}{" "}
                <DirhamSybmol
                  width={10}
                  height={10}
                  className="inline-block"
                  fill="#A9A9A9"
                />
              </span>
              {discountPercent > 0 && (
                <span className="text-xs font-medium text-teal-600">
                  {discountPercent}% Off
                </span>
              )}
            </>
          )}
        </div>

        {/* Units Sold */}
        {/* {product.totalSold && (
          <p className="text-xs text-gray-400 flex items-center gap-1">
            <ShoppingCart size={12} className="text-orange-500" />+
            {product.totalSold} units sold recently
          </p>
        )} */}
      </div>
    </div>
  );
}

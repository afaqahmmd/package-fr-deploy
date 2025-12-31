"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import HeartIcon from "../icons/heart";
import HeartIconFilled from "../icons/heart-filled";
import { useCartStore } from "@/src/store/cart-store";
import { useWishlistStore } from "@/src/store/wishlist-store";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { BestSellerProduct } from "@/src/types/products";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/src/store/auth-store";

export interface Product {
  id: string;
  uuid: string;
  name: string;
  description: string;
  image: string;
  price: number;
  originalPrice?: number;
  badge?: {
    text: string;
    color: "teal" | "orange";
  };
  weight?: string;
  inStock: boolean;
  discount?: number;
  totalSold?: number;
}

interface ProductCardProps {
  product: BestSellerProduct;
  onViewProduct?: (product: BestSellerProduct) => void;
  badgeText?: string;
  badgeColor?: string;
}

export function ProductCard({
  product,
  onViewProduct,
  badgeText,
  badgeColor,
}: ProductCardProps) {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  const wishlistItems = useWishlistStore((state) => state.items);
  const addWishlist = useWishlistStore((state) => state.addItem);
  const removeWishlist = useWishlistStore((state) => state.removeItem);
  const checkInWishlist = useWishlistStore((s) => s.isInWishlist);
  const hasHydrated = useWishlistStore((s) => s.hasHydrated);

  const isFavorite = hasHydrated
    ? wishlistItems.some((item) => item.uuid === product.uuid?.toString())
    : false;

  // Get store functions
  const addItem = useCartStore((state) => state.addItem);
  const decrementItem = useCartStore((state) => state.decrementItem);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // Get current quantity directly from items array to ensure reactivity
  const quantity = useCartStore((state) => {
    const item = state.items.find((i) => i.id === product.uuid);
    return item ? item.quantity : 0;
  });

  // toggle wishlisht function for product
  const handleToggleWishlist = () => {
    const productUuid = product.uuid?.toString() || "";
    if (isFavorite) {
      removeWishlist(productUuid);
    } else {
      const defaultSupplier = product.suppliers?.[0];
      const price = defaultSupplier ? parseFloat(defaultSupplier.price) : 0;
      const comparePrice = defaultSupplier
        ? parseFloat(defaultSupplier.compare_at_price)
        : 0;
      const percentageOff =
        comparePrice > 0
          ? Math.round(((comparePrice - price) / comparePrice) * 100)
          : 0;

      addWishlist({
        uuid: productUuid,
        name: product.name,
        price: price,
        description: product.description || "",
        discount_percentage: percentageOff,
        badge: product.tags?.[0] || product.category?.name || "Product",
        discounted_price: price,
        items_in_stock: defaultSupplier?.quantity || 0,
        sold_count: defaultSupplier?.quantity || 0,
        image: product.images?.[0]?.image_url || "/logo.png",
      });
    }
  };

  const badgeColorString = badgeColor ?? "bg-teal-500 text-white";

  const defaultSupplier = product.suppliers?.[0];
  const price = defaultSupplier ? parseFloat(defaultSupplier.price) : 0;
  const comparePrice = defaultSupplier
    ? parseFloat(defaultSupplier.compare_at_price)
    : 0;
  const discountPercent =
    comparePrice > 0
      ? Math.round(((comparePrice - price) / comparePrice) * 100)
      : 0;

  // Check if product is in stock
  const inStock = (defaultSupplier?.quantity ?? 0) > 0;

  const handleIncrease = async (e: React.MouseEvent) => {
    console.log("product to cart:", product);
    // Prevent event bubbling to parent Link
    e.preventDefault();
    e.stopPropagation();

    if (!inStock) return;

    await addItem(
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
  };

  const handleDecrease = async (e: React.MouseEvent) => {
    // Prevent event bubbling to parent Link
    e.preventDefault();
    e.stopPropagation();

    await decrementItem(product.uuid.toString(), isAuthenticated);
  };

  const handleCardClick = () => {
    // Navigate to product details with product name
    router.push(`/products/${product.uuid}?name=${encodeURIComponent(product.name)}`);
  };

  return (
    <div className="shrink-0 w-[220px] sm:w-60 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col">
      {/* Image Section */}
      {/* <Link href={`/products/${product.id}`}> */}
      <div
        className="relative h-40 sm:h-44 bg-gray-50 rounded-t-lg overflow-hidden group"
        onClick={handleCardClick}
      >
        <Image
          src={product.images?.[0]?.image_url || "/logo.png"}
          // src={"/logo.png"}
          alt={product.name}
          fill
          className="object-contain group-hover:scale-105 transition-transform duration-300 cursor-pointer"
          // onClick={() => onViewProduct?.(product)}
          onClick={handleCardClick}
        />

        {/* Badge */}
        {/* {product?.collections?.length > 0 && ( */}
        {badgeText && (
          <div
            className={`absolute top-2 left-2 ${badgeColorString} px-2 py-2 rounded text-[12px] font-normal`}
          >
            {/* {product.collections[0]} */}
            {badgeText}
          </div>
        )}

        {/* Wishlist */}
        <Button
          onClick={(e) => {
            e.stopPropagation();
            handleToggleWishlist();
          }}
          className="absolute top-2 right-2 bg-white rounded-full py-1.5 px-2.5 hover:bg-gray-100 transition-colors"
        >
          {/* <Heart
            size={16}
            className={
              isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"
            }
          /> */}
          {isFavorite ? (
            <HeartIconFilled className="w-4 h-4 fill-red-500 text-red-500" />
          ) : (
            <HeartIcon className="w-4 h-4 text-gray-400 bg-transparent" />
          )}
        </Button>

        {/* Floating Cart Icon / Quantity Controller */}
        <div
          className="absolute bottom-2 right-2"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={(e) => e.stopPropagation()} // Prevent card click
        >
          <AnimatePresence initial={false} mode="wait">
            {quantity === 0 && !isHovered ? (
              // Show cart icon when quantity is 0 and not hovered
              <motion.div
                key="cart"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  onClick={handleIncrease}
                  disabled={!inStock}
                  size="icon"
                  className="bg-teal-600 hover:bg-teal-700 rounded-full shadow-md"
                >
                  <ShoppingCart className="text-white" size={16} />
                </Button>
              </motion.div>
            ) : quantity > 0 && !isHovered ? (
              // Show cart icon with quantity badge when not hovered but has items
              <motion.div
                key="cart-with-badge"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <Button
                  onClick={handleIncrease}
                  // disabled={product?.store_info[0]?.stock == 0 ? false : true}
                  size="icon"
                  className="bg-teal-600 hover:bg-teal-700 rounded-full shadow-md"
                >
                  <ShoppingCart className="text-white" size={16} />
                </Button>
                {/* Quantity Badge */}
                <div className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-md">
                  {quantity}
                </div>
              </motion.div>
            ) : (
              // Show quantity controller when hovering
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
                  onClick={(e) => {
                    if (
                      defaultSupplier &&
                      (defaultSupplier.quantity as number) > quantity
                    ) {
                      handleIncrease(e);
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
      {/* </Link> */}

      {/* Content Section */}
      <div className="flex flex-col flex-1 p-3 sm:p-4">
        <h3 className="font-medium text-[13px] text-gray-900 line-clamp-2 mb-1 leading-tight">
          {product.name}
        </h3>
        <p className="text-[11px] text-gray-500 line-clamp-2 mb-2 leading-snug">
          {product.description}
        </p>

        <div className="flex items-center gap-1 mb-2 flex-wrap">
          <span className="text-[14px] font-semibold text-black">
            {price.toFixed(2)}
          </span>
          <Image
            src="/dirham.png"
            alt="AED"
            width={10}
            height={10}
            className="object-contain"
          />
          {comparePrice > 0 && (
            <>
              <span className="text-[11px] text-gray-400 line-through">
                {comparePrice.toFixed(2)}
              </span>
              {discountPercent > 0 && (
                <span className="text-[11px] font-medium text-teal-600">
                  {discountPercent}% Off
                </span>
              )}
            </>
          )}
        </div>
        {defaultSupplier && (defaultSupplier.quantity as number) > 0 && (
          <>
            <p className="text-[11px] text-gray-400 flex items-center gap-1">
              <ShoppingCart className="text-orange-500" size={14} />
              {defaultSupplier.quantity} units in stock
            </p>
          </>
        )}

        {/* <span
            className={`text-[11px] font-medium ${
              product.inStock ? "text-teal-600" : "text-red-600"
            }`}
          >
            {product.inStock ? "In Stock" : "Out of Stock"}
          </span> */}
      </div>
    </div>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Heart, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useCartStore } from "@/src/store/cart-store";
import { ProductGallery } from "@/src/components/product-details/product-gallery";
import { ProductHighlights } from "@/src/components/product-details/product-highlights";
import { StoreInfo } from "@/src/components/product-details/store-info";
import { BestSellerProduct } from "@/src/types/products";
import { useAuthStore } from "@/src/store/auth-store";
import { useWishlistStore } from "@/src/store/wishlist-store";
import { toast } from "react-toastify";
import { useState } from "react";

interface ProductDetailProps {
  product: BestSellerProduct;
}

export default function ProductDetailPage({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  //   const product = PRODUCTS_DATA[params.id];
  //   const detailData = PRODUCT_DETAIL_DATA[params.id];
  const addWishlist = useWishlistStore((s) => s.addItem);
  const removeWishlist = useWishlistStore((s) => s.removeItem);
  const checkInWishlist = useWishlistStore((s) => s.isInWishlist);
  const hasHydrated = useWishlistStore((s) => s.hasHydrated);
  const wishlistItems = useWishlistStore((s) => s.items);

  const isFavorite =
    hasHydrated && wishlistItems.some((item) => item.uuid === product.uuid);

  const addItem = useCartStore((state) => state.addItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getItemQuantity = useCartStore((state) => state.getItemQuantity);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // Calculate price from suppliers
  const defaultSupplier = product.suppliers?.[0];
  const price = defaultSupplier ? parseFloat(defaultSupplier.price) : 0;
  const comparePrice = defaultSupplier
    ? parseFloat(defaultSupplier.compare_at_price)
    : 0;
  const percentageOff =
    comparePrice > 0
      ? Math.round(((comparePrice - price) / comparePrice) * 100)
      : 0;

  const currentCartQuantity = getItemQuantity(product.uuid.toString());
  const inStock = (defaultSupplier?.quantity ?? 0) > 0;
  const stockAvailable = defaultSupplier?.quantity || 0;

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= stockAvailable) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    if (!inStock) {
      toast.error("Product is out of stock");
      return;
    }

    if (currentCartQuantity + quantity > stockAvailable) {
      toast.error(`Only ${stockAvailable} units available in stock`);
      return;
    }

    try {
      // Add items one by one to reach the desired quantity
      for (let i = 0; i < quantity; i++) {
        await addItem(
          {
            id: product.uuid.toString(),
            name: product.name,
            price: comparePrice,
            discounted_price: price,
            image: product.images?.[0]?.image_url || "/logo.png",
            stock: stockAvailable,
          },
          isAuthenticated
        );
      }

      toast.success(`Added ${quantity} item(s) to cart`);
      setQuantity(1); // Reset quantity after adding
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add item to cart");
    }
  };

  const handleWishlist = () => {
    if (isFavorite) {
      removeWishlist(product.uuid);
    } else {
      addWishlist({
        uuid: product.uuid,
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

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl w-[85vw] mx-auto  py-8">
        {/* Product Detail Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Image Gallery */}
          <div>
            <ProductGallery
              mainImage={product.images?.[0]?.image_url || "/logo.png"}
              thumbnails={
                product.images?.map((image) => image.image_url) || ["/logo.png"]
              }
              productName={product.name}
            />
          </div>

          {/* Right Column - Product Info */}
          <div className="space-y-6">
            {/* Product Header */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>

              {/* Price Section */}
              <div className="flex items-center gap-3 mt-4">
                <span className="text-3xl font-bold text-gray-900">
                  Dhs. {price.toFixed(2)}
                </span>
                {comparePrice > 0 && (
                  <>
                    <span className="text-lg text-gray-400 line-through">
                      Dhs. {comparePrice.toFixed(2)}
                    </span>
                    <span className="text-sm font-semibold text-teal-600">
                      {percentageOff}% Off
                    </span>
                  </>
                )}
              </div>

              {/* Including VAT */}
              <p className="text-sm text-gray-600 mt-2">Including VAT</p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-4">
              {/* Delete Icon / Quantity Controller */}
              <AnimatePresence initial={false} mode="wait">
                {quantity === 0 ? (
                  <motion.button
                    key="delete"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setQuantity(0)}
                    disabled={!inStock}
                    className="p-3 border-2 border-gray-300 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-colors disabled:opacity-50"
                  >
                    <Trash2 size={20} className="text-gray-600" />
                  </motion.button>
                ) : (
                  <motion.div
                    key="quantity"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center border-2 border-gray-300 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      className="p-2 hover:bg-gray-100 transition-colors"
                    >
                      {quantity === 1 ? (
                        <Trash2 size={20} className="text-gray-600" />
                      ) : (
                        <Minus size={20} className="text-gray-600" />
                      )}
                    </button>
                    <span className="w-12 text-center font-semibold text-gray-900">
                      {quantity}
                    </span>
                    <button
                      title="plus"
                      onClick={() => handleQuantityChange(1)}
                      className="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Plus size={20} className="text-gray-600" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Add to Cart Button */}
              <button
                onClick={() => handleAddToCart()}
                disabled={!inStock || quantity <= 0}
                className="flex-1 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:cursor-not-allowed"
              >
                <ShoppingCart size={20} />
                Add To Cart
              </button>

              {/* Wishlist Button */}
              <button
                title="Heart"
                onClick={handleWishlist}
                className="p-3 border-2 border-gray-300 rounded-lg hover:border-teal-500 transition-colors"
              >
                <Heart
                  size={24}
                  className={
                    isFavorite ? "fill-red-500 text-red-500" : "text-gray-400 "
                  }
                />
              </button>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200"></div>

            {/* Description */}
            {product.description && (
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900">Description</h3>
                <p className="text-gray-600">{product.description}</p>
              </div>
            )}

            {/* Divider */}
            <div className="border-t border-gray-200"></div>

            {/* Store Info */}
            <StoreInfo type="Product" stock={stockAvailable} />
          </div>
        </div>
      </div>
    </main>
  );
}

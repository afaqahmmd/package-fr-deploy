"use client";

import { Eye, Heart, Plus, ShoppingCart, Trash2 } from "lucide-react";
import HeartIcon from "../icons/heart-filled";
import Image from "next/image";
import { useCartStore } from "@/src/store/cart-store";
import { useWishlistStore } from "@/src/store/wishlist-store";
import { useAuthStore } from "@/src/store/auth-store";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";

interface WishlistItemCardProps {
  id: string;
  name: string;
  image: string;
  price: number;
  description?: string;
  discount?: number;
  badge?: string;
  discount_percentage?: number;
  discounted_price?: number;
  items_in_stock?: number;
  sold_count?: number;
}

export function WishlistItemCard({
  id,
  name,
  image,
  price,
  description,
  discount = 0,
  badge,
  discount_percentage,
  discounted_price,
  items_in_stock,
  sold_count,
}: WishlistItemCardProps) {
  const addToCart = useCartStore((state) => state.addItem);
  const removeFromWishlist = useWishlistStore((state) => state.removeItem);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [isHovering, setIsHovering] = useState(false);

  const handleAddToCart = () => {
    addToCart(
      {
        id: id,
        name: name,
        price: price,
        discounted_price: discount,
        // product.media_files?.[0]?.file_url ||
        image: "/logo.png",
        // stock: ,
      },
      isAuthenticated
    );
  };

  const handleRemove = () => {
    removeFromWishlist(id);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
      {/* Image Section */}
      {/* Image Section */}
      {isHovering && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 pointer-events-none">
          <Image
            src={image || "/logo.png"}
            // src={"/logo.png"}
            alt={name}
            className="max-h-[80vh] max-w-[80vw] rounded-lg shadow-xl transition-transform scale-100 bg-amber-50"
            width={500}
            height={500}
          />
        </div>
      )}
      <div className="relative h-40 bg-gray-50 overflow-hidden group">
        <Image
          src={image || "/logo.png"}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {badge && (
          <div className="absolute top-2 left-2 bg-teal-500 text-white px-2 py-1 rounded text-xs font-semibold">
            {badge}
          </div>
        )}
        <button
          onClick={handleRemove}
          className="absolute top-2 right-2 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
        >
          {/* <Heart size={18} className="fill-red-500 text-red-500" /> */}
          <HeartIcon className="w-4! h-4! fill-red-500 text-red-500" />
        </button>
        <Link
          className="absolute bottom-2 left-2 bg-white/90 p-2 rounded-full hover:bg-white shadow-md"
          href={"/logo.png"}
          target="_blank"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <Eye size={16} className="text-gray-400 hover:text-gray-600" />
        </Link>
      </div>

      {/* Content Section */}
      <div className="p-4">
        <h3 className="font-medium text-sm text-gray-900 line-clamp-1 mb-1">
          {name}
        </h3>
        <p className="text-xs text-gray-500 line-clamp-2 mb-1">{description}</p>

        {/* Price Section */}
        <div className="flex items-center gap-2  mb-1">
          <span className="text-base font-bold text-gray-900">{price}$</span>
          {discount > 0 && (
            <span className="text-xs font-medium text-teal-600">
              {discount}% Off
            </span>
          )}
        </div>
        {/* Units Sold */}
        {Number(sold_count) > 0 && (
          <p className="text-xs text-gray-400 flex items-center gap-1  mb-4">
            <ShoppingCart size={12} className="text-orange-500" />+{sold_count}{" "}
            units sold recently
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            onClick={handleAddToCart}
            variant={"gradient"}
            className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-2 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus size={16} />
            Add
          </Button>
          <Button
            onClick={handleRemove}
            className="px-3 py-2 border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer hover:bg-gray-100"
          >
            <Trash2 size={16} className="text-gray-500" />
          </Button>
        </div>
      </div>
    </div>
  );
}

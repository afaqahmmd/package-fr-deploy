"use client";

import { useCartStore } from "@/src/store/cart-store";
import { useAuthStore } from "@/src/store/auth-store";
import Trash from "../icons/utility/trash";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import DirhamSybmol from "../shared/dirham-symbol";

interface CartItemProps {
  id: string;
  image?: string;
  name: string;
  weight: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  discount?: number;
  stock?: number;
}

export function CartItem({
  id,
  image,
  name,
  weight,
  price,
  originalPrice,
  quantity,
  discount = 0,
  stock,
}: CartItemProps) {
  const { removeItem, updateQuantity } = useCartStore();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [showQuantityDropdown, setShowQuantityDropdown] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [localQuantity, setLocalQuantity] = useState(quantity);

  // Sync when global quantity changes (e.g., from store)
  useEffect(() => {
    setLocalQuantity(quantity);
  }, [quantity]);

  const handleRemove = async () => {
    setIsUpdating(true);
    try {
      await removeItem(id, isAuthenticated);
    } catch (error) {
      console.error("Failed to remove item:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleQuantityChange = async (newQuantity: number) => {
    setIsUpdating(true);
    try {
      await updateQuantity(id, newQuantity, isAuthenticated);
      setShowQuantityDropdown(false);
    } catch (error) {
      console.error("Failed to update quantity:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="flex flex-row items-start gap-4 p-4 bg-white rounded-xl rounded-b-none border-b border-gray-300">
      {/* Product Image */}
      <div className="w-20 h-20 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
        {image ? (
          <Image
            src={image}
            alt={name}
            width={80}
            height={80}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200">
            <span className="text-gray-400">No image</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-normal text-gray-800 text-[14px] leading-tight">
            {name}
          </h3>
          <p className="text-xs text-gray-500 mt-1">{weight}</p>
          {/* Remove Button */}
          <button
            onClick={handleRemove}
            className="flex items-center gap-1 mt-3 text-xs text-[#596773] border border-gray-300 px-3 py-2.5 rounded-lg hover:bg-gray-100 transition cursor-pointer"
          >
            <Trash size={14} className="text-[#596773]" />
            Remove
          </button>
        </div>
      </div>

      <div className="flex flex-col">
        {/* Price */}
        <div className="flex flex-col items-end gap-2">
          <span className="text-[18px] font-bold flex gap-1 items-center text-gray-900">
            {price}
            <DirhamSybmol
              width={14}
              height={14}
              className="inline-block"
              fill="#808080"
            />
          </span>

          <div className="flex flex-row gap-2">
            {originalPrice && (
              <span className="text-xs text-gray-400 flex gap-1 items-center line-through">
                {originalPrice}{" "}
                <DirhamSybmol
                  width={10}
                  height={10}
                  className="inline-block"
                  fill="#A9A9A9"
                />
              </span>
            )}

            {discount > 0 && (
              <span className="text-xs text-[#00C48A] font-medium">
                {discount}% Off
              </span>
            )}
          </div>
        </div>
        {/* Quantity Selector */}
        <div className="flex flex-row items-center gap-2 mt-4 justify-between h-full">
          <span className="text-sm text-gray-600">Qty</span>

          <div className="relative">
            {/* <button
              onClick={() => setShowQuantityDropdown(!showQuantityDropdown)}
              className="flex items-center justify-between w-[48px] px-2 py-1.5 border border-gray-300 rounded-lg bg-white text-gray-700 text-sm hover:bg-gray-50"
            >
              {quantity}
              <ChevronDown size={14} />
            </button> */}

            <div className="flex items-center space-x-2">
              {/* Minus */}
              <button
                onClick={() => {
                  if (localQuantity > 1) {
                    const updated = localQuantity - 1;
                    setLocalQuantity(updated);
                    handleQuantityChange(updated);
                  }
                }}
                className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100"
              >
                -
              </button>

              {/* INPUT */}
              <Input
                type="number"
                min={1}
                max={stock || undefined}
                className="w-16 h-8 text-center border border-gray-300 rounded-md focus-visible:ring-1 focus-visible:ring-teal-500"
                value={localQuantity}
                onChange={(e) => {
                  const value = Number(e.target.value);

                  // Allow typing freely
                  if (!stock || value <= stock) {
                    setLocalQuantity(value);
                  }
                }}
                // Commit change only when leaving the field
                onBlur={() => {
                  if (localQuantity !== quantity) {
                    handleQuantityChange(localQuantity);
                  }
                }}
              />

              {/* Plus */}
              <button
                onClick={() => {
                  if (!stock || localQuantity < stock) {
                    const updated = localQuantity + 1;
                    setLocalQuantity(updated);
                    handleQuantityChange(updated);
                  }
                }}
                className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

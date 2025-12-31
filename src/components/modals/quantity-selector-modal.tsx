"use client";

import React, { useState } from "react";
import { X, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuantitySelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (quantity: number) => void;
  productName: string;
  productImage: string;
  maxStock?: number;
}

export function QuantitySelectorModal({
  isOpen,
  onClose,
  onConfirm,
  productName,
  productImage,
  maxStock = 100,
}: QuantitySelectorModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!isOpen) return null;

  const handleIncrease = () => {
    if (quantity < maxStock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleConfirm = () => {
    onConfirm(quantity);
    setQuantity(1);
    onClose();
  };

  const handleClose = () => {
    setQuantity(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={handleClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Select Quantity
          </h3>
          <Button
            onClick={handleClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Product Info */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={productImage}
                alt={productName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 line-clamp-2">
                {productName}
              </p>
              {maxStock < 100 && (
                <p className="text-sm text-gray-500 mt-1">
                  {maxStock} available in stock
                </p>
              )}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="bg-gray-50 rounded-xl p-4">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Quantity
            </label>
            <div className="flex items-center justify-center gap-4">
              <Button
                onClick={handleDecrease}
                disabled={quantity <= 1}
                size="icon"
                variant="outline"
                className="h-12 w-12 rounded-full border-2 border-gray-300 hover:border-teal-500 hover:bg-teal-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Minus size={20} className="text-gray-700" />
              </Button>

              <div className="bg-white rounded-xl px-8 py-3 min-w-[100px] text-center border-2 border-gray-200">
                <span className="text-2xl font-bold text-gray-900">
                  {quantity}
                </span>
              </div>

              <Button
                onClick={handleIncrease}
                disabled={quantity >= maxStock}
                size="icon"
                variant="outline"
                className="h-12 w-12 rounded-full border-2 border-gray-300 hover:border-teal-500 hover:bg-teal-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus size={20} className="text-gray-700" />
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 flex gap-3">
          <Button
            onClick={handleClose}
            variant="outline"
            className="flex-1 py-6 text-base font-medium rounded-xl"
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            className="flex-1 py-6 text-base font-medium rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white"
          >
            Add to Package
          </Button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Star, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DynamicModal } from "../modals/dynamic-modal";
import { Textarea } from "@/components/ui/textarea";

interface ProductReviewData {
  id: string;
  image: string;
  name: string;
  quantity: number;
  orderId: string;
}

interface ReviewProductScreenProps {
  product: ProductReviewData;
  onSubmitReview?: (rating: number, reviewText: string) => void;
  onClose?: () => void;
}

export function ReviewProductScreen({
  product,
  onSubmitReview,
  onClose,
}: ReviewProductScreenProps) {
  const [rating, setRating] = useState<number>(0);
  const [reviewText, setReviewText] = useState<string>("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = () => {
    if (rating > 0 && reviewText.trim()) {
      onSubmitReview?.(rating, reviewText);
      setShowSuccessModal(true);
      // Reset form
      setRating(0);
      setReviewText("");
    }
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    onClose?.();
  };

  return (
    <>
      <div className="bg-white rounded-lg p-8 max-w-md mx-auto">
        {/* Product Info */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <img
              src={product.image || "/logo.png"}
              alt={product.name}
              className="w-16 h-16 object-cover rounded"
            />
            <div className="flex-1">
              <h3 className="font-medium text-foreground">{product.name}</h3>
              <p className="text-sm text-gray-500">{product.quantity} Items</p>
              <p className="text-xs text-gray-400">
                Order ID: {product.orderId}
              </p>
            </div>
          </div>
        </div>

        {/* Rating Section */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-foreground mb-3">
            Rate the Product
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="transition-colors"
              >
                <Star
                  size={24}
                  className={`${
                    star <= rating
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Review Text Area */}
        <div className="mb-6">
          <Textarea
            placeholder="Add your review"
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            className="min-h-24 resize-none"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={rating === 0 || !reviewText.trim()}
            className="flex-1 bg-teal-600 hover:bg-teal-700"
          >
            Submit
          </Button>
        </div>
      </div>

      {/* Success Modal */}
      <DynamicModal
        isOpen={showSuccessModal}
        onClose={handleSuccessClose}
        type="success"
        title="Thanks for Your Review"
        description="Your review has been added successfully"
        icon={
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
            <Check className="w-6 h-6 text-teal-600" />
          </div>
        }
        confirmText="Thanks for using Package"
        onConfirm={handleSuccessClose}
      />
    </>
  );
}

"use client";

import { AlertCircle } from "lucide-react";
import Link from "next/link";

export function CancelledPayment() {
  return (
       <div className="flex items-center justify-center min-h-screen -mt-24">

      <div className="text-center space-y-6 px-4">
        <div className="flex justify-center">
          <AlertCircle className="w-20 h-20 text-orange-500" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Payment Cancelled</h1>
          <p className="text-lg text-gray-600">
            You have cancelled your payment transaction.
          </p>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <p className="text-orange-800">
            Your order has not been placed. You can return to cart and try again anytime.
          </p>
        </div>
        <div className="flex gap-4 justify-center">
          <Link
            href="/cart"
            className="px-6 py-3 bg-teal-500 text-white rounded-lg font-semibold hover:bg-teal-600 transition-colors"
          >
            Return to Cart
          </Link>
          <Link
            href="/"
            className="px-6 py-3 border border-gray-300 text-gray-900 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

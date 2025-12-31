"use client";

import { CheckCircle } from "lucide-react";
import Link from "next/link";

export function SuccessPayment() {
  return (
    <div className="flex items-center justify-center min-h-screen -mt-24">
      <div className="text-center space-y-6 px-4">
        <div className="flex justify-center">
          <CheckCircle className="w-20 h-20 text-green-500 animate-bounce" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Payment Successful</h1>
          <p className="text-lg text-gray-600">
            Your payment has been processed successfully.
          </p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-800">
            Thank you for your order. You will receive a confirmation email shortly.
          </p>
        </div>
        <div className="flex gap-4 justify-center">
          <Link
            href="/profile?tab=orders"
            className="px-6 py-3 bg-teal-500 text-white rounded-lg font-semibold hover:bg-teal-600 transition-colors"
          >
            View Orders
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

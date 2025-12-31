"use client";

import { XCircle } from "lucide-react";
import Link from "next/link";

export function FailedPayment() {
  return (
       <div className="flex items-center justify-center min-h-screen -mt-24">

      <div className="text-center space-y-6 px-4">
        <div className="flex justify-center">
          <XCircle className="w-20 h-20 text-red-500 animate-pulse" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Payment Failed</h1>
          <p className="text-lg text-gray-600">
            Unfortunately, your payment could not be processed.
          </p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">
            Please check your payment details and try again. If the problem persists, contact support.
          </p>
        </div>
        <div className="flex gap-4 justify-center">
         
          <Link
            href="/cart"
            className="px-6 py-3 border border-gray-300 text-gray-900 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

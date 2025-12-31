"use client";

import Image from "next/image";
import Link from "next/link";

export function EmptyWishlist() {
  return (
    <div className="flex flex-col items-center justify-center  px-4">
      <div className="mb-6">
        <Image
          src="/empty-wishlist.png"
          alt="Empty Cart Logo"
          width={250}
          height={200}
          // className="h-10 md:h-12 w-auto object-contain"
        />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Don't Have Any Orders
      </h2>
      <p className="text-gray-500 text-center mb-8">
        Go to shopping and add products
      </p>
      <Link
        href="/"
        className="px-8 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-full font-semibold transition-colors inline-flex items-center gap-2 bg-linear-to-r from-[#03B4AB] to-[#07A4CD] hover:opacity-90"
      >
        Continue Shopping →
      </Link>
    </div>
  );
}

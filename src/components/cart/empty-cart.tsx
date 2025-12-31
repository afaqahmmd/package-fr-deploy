import Link from "next/link";
import Image from "next/image";

export function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] rounded-lg px-8">
      {/* Empty Cart Illustration */}
      <div className="mb-8 flex justify-center">
        <div className="relative ">
          <Image
            src="/empty-cart.png"
            alt="Empty Cart Logo"
            width={250}
            height={150}
            // className="h-10 md:h-12 w-auto object-contain"
          />
        </div>
      </div>

      {/* Empty State Content */}
      <h2 className="text-3xl font-bold text-center mb-2">
        Don't Have Any Products
      </h2>
      <p className="text-gray-500 text-center mb-8">
        Go to shopping and add products
      </p>

      {/* Continue Shopping Button */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-[#03B4AB] to-[#07A4CD] hover:opacity-90 text-white rounded-lg font-semibold transition-colors"
      >
        Continue Shopping
        <span>→</span>
      </Link>
    </div>
  );
}

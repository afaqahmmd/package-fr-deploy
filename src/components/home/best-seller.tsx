"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "../shared/product-card";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import AutoPlay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { BestSellerProduct } from "@/src/types/products";
import { useRouter } from "next/navigation";
import { EmptyProductCard } from "./EmptyProductCard";

export function BestSellerProducts({
  products,
}: {
  products: BestSellerProduct[];
}) {
  const router = useRouter();
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      skipSnaps: false,
    },
    [AutoPlay({ delay: 4000, stopOnInteraction: true })]
  );
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setCanScrollLeft(emblaApi.canScrollPrev());
      setCanScrollRight(emblaApi.canScrollNext());
    };

    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);

  const scroll = (direction: "left" | "right") => {
    if (direction === "left") {
      emblaApi?.scrollPrev();
    } else {
      emblaApi?.scrollNext();
    }
  };

  const handleViewProduct = () => {
    // Navigate to product details or products page
    router.push(`/products`);
    // window.location.href = `/products?category=best-sellers`;
  };

  return (
    <section className="py-8  sm:py-12 md:py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 sm:mb-8 ">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
          Best Seller Products
        </h2>
        <Link
          href="/products?category=best-sellers"
          className="text-teal-600 hover:text-teal-700 font-semibold text-sm sm:text-sm flex items-center gap-1"
        >
          View All <ChevronRight size={12} />
        </Link>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Embla Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4 sm:gap-6">
            {Array.isArray(products) &&
              products.map((product: BestSellerProduct) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  badgeText="Best Seller"
                  onViewProduct={handleViewProduct}
                />
              ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        {products.length > 4 && (
          <>
            <Button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="absolute left-6 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <ChevronLeft size={24} className="text-gray-700" />
            </Button>

            <Button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="absolute right-4 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <ChevronRight size={24} className="text-gray-700" />
            </Button>
          </>
        )}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "../shared/product-card";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import AutoPlay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { BestSellerProduct } from "@/src/types/products";
import { fetchProductsByCategory } from "@/src/lib/api/products";

interface RelatedProductsProps {
  categoryUuid?: string;
  currentProductUuid?: string;
}

export function RelatedProducts({
  categoryUuid,
  currentProductUuid,
}: RelatedProductsProps) {
  const [products, setProducts] = useState<BestSellerProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  useEffect(() => {
    const loadRelatedProducts = async () => {
      if (!categoryUuid) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        console.log("CATEGORY UUID IN RELATED PRODUCTS:", categoryUuid);
        // Fetch products from the same category using category UUID
        const response = await fetchProductsByCategory(categoryUuid, {
          page: 1,
          availability: "in_stock", // Only show in-stock products
        });
        
        if (response && response.results) {
          // Filter out the current product if currentProductUuid is provided
          let relatedProducts = response.results.data;

          console.log("related products displayed :: ", relatedProducts);

          if (currentProductUuid) {
            relatedProducts = relatedProducts.filter(
              (product) => product.uuid !== currentProductUuid
            );
          }

          setProducts(relatedProducts);
        } else {
          setError("Failed to load related products");
        }
      } catch (err) {
        console.error("Error loading related products:", err);
        setError("An error occurred while loading related products");
      } finally {
        setLoading(false);
      }
    };

    loadRelatedProducts();
  }, [categoryUuid, currentProductUuid]);

  const scroll = (direction: "left" | "right") => {
    if (direction === "left") {
      emblaApi?.scrollPrev();
    } else {
      emblaApi?.scrollNext();
    }
  };

  console.log("PRODUCYTS IN RELATED ", products);

  const handleViewProduct = (product: BestSellerProduct) => {
    // Navigate to product details with product name
    window.location.href = `/products/${product.uuid}?name=${encodeURIComponent(product.name)}`;
  };

  // Don't render if there are no products or if loading failed
  if (!categoryUuid || error) {
    return null;
  }

  // Loading state
  if (loading) {
    return (
      <section className="py-8 px-8 sm:py-12 md:py-12">
        <div className="flex items-center justify-between mb-6 sm:mb-8 px-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            Related Products
          </h2>
        </div>
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 text-sm">
              Loading related products...
            </p>
          </div>
        </div>
      </section>
    );
  }

  // Don't render if no products found
  if (products.length === 0) {
    return null;
  }
  return (
    <section className="py-8 px-8 sm:py-12 md:py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 sm:mb-8 px-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
          Related Products
        </h2>
        <Link
          href="/products"
          className="text-teal-600 hover:text-teal-700 font-semibold text-sm sm:text-sm flex items-center gap-1"
        >
          View All <ChevronRight size={12} />
        </Link>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Embla Carousel */}
        <div className="overflow-hidden px-4" ref={emblaRef}>
          <div className="flex gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.uuid}
                product={product}
                onViewProduct={handleViewProduct}
              />
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <Button
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft size={24} className="text-gray-700" />
        </Button>

        <Button
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight size={24} className="text-gray-700" />
        </Button>
      </div>
    </section>
  );
}

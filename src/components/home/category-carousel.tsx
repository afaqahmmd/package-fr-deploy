"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { Category } from "@/src/types/category";

export function CategoryCarousel({ categories }: { categories: Category[] }) {
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isOverflowing, setIsOverflowing] = useState(false);

  const checkScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;

    const overflowing = scrollWidth > clientWidth;

    setIsOverflowing(overflowing);
    setCanScrollLeft(overflowing && scrollLeft > 0);
    setCanScrollRight(
      overflowing && scrollLeft < scrollWidth - clientWidth - 1
    );
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => {
      checkScroll();
    });

    observer.observe(el);

    // run once immediately
    checkScroll();

    return () => observer.disconnect();
  }, [checkScroll, categories]);

  const scroll = (direction: "left" | "right") => {
    const el = containerRef.current;
    if (!el) return;

    const amount = 300;

    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });

    setTimeout(checkScroll, 300);
  };

  const handleCategoryClick = (cat: Category) => {
    setSelectedCategory(cat.uuid);
    router.push(`/products?categoryId=${cat.uuid}`);
  };
  return (
    <div className="relative w-full">
      {/* Left Navigation Button */}
      {isOverflowing && canScrollLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white shadow-md hover:shadow-lg p-1 transition-all duration-200 border border-gray-200 cursor-pointer"
          aria-label="Scroll categories left"
        >
          <ChevronLeft className="w-5 h-5 text-teal-500" />
        </button>
      )}

      {/* Categories Container */}
      <div
        ref={containerRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide py-1"
        onScroll={checkScroll}
      >
        {Array.isArray(categories) && categories.map((category) => (
          <button
            key={category.uuid}
            onClick={() => handleCategoryClick(category)}
            className={`shrink-0 px-2 py-2 rounded-full whitespace-nowrap font-medium text-sm transition-all duration-200 cursor-pointer ${
              selectedCategory === category.uuid
                ? "bg-teal-500 text-white shadow-md"
                : " text-gray-800 hover:bg-white"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Right Navigation Button */}
      {isOverflowing && canScrollRight && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white shadow-md hover:shadow-lg p-1 transition-all duration-200 border border-gray-200 cursor-pointer"
          aria-label="Scroll categories right"
        >
          <ChevronRight className="w-5 h-5 text-teal-500" />
        </button>
      )}

      {/* Hide scrollbar with CSS */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

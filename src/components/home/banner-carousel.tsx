"use client";

import type React from "react";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface BannerSlide {
  id: number;
  image: string;
  title: string;
  description: string;
}

const BANNER_SLIDES: BannerSlide[] = [
  {
    id: 1,
    image: "/free-delivery-banner.webp",
    title: "Free Delivery",
    description: "On orders above 140 AED",
  },
  {
    id: 2,
    image: "/order-now-banner.webp",
    title: "Fresh Produce",
    description: "Quality fruits and vegetables",
  },
  {
    id: 3,
    image: "/vegetables-banner.png",
    title: "Best Deals",
    description: "Get 10% OFF your first order",
  },
];

export function BannerCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const router = useRouter();

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index % BANNER_SLIDES.length);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 5000);
  };

  const nextSlide = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(
      currentSlide - 1 < 0 ? BANNER_SLIDES.length - 1 : currentSlide - 1
    );
  }, [currentSlide]);

  // Handle swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchEnd(e.changedTouches[0].clientX);
    handleSwipe();
  };

  const handleSwipe = () => {
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  const handleBannerClick = () => {
    // Only make the 3rd slide (index 2) clickable
    if (currentSlide === 2) {
      router.push("/products?categoryId=ab50ff4e-c05a-4a68-a853-e95a5e2ace56");
    }
  };

  return (
    <div className="relative w-full bg-background rounded-lg overflow-hidden">
      {/* Carousel Container */}
      <div
        className="relative h-40 sm:h-70 md:h-80 lg:h-[400px] overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={handleBannerClick}
      >
        {/* Slides */}
        <div className="relative w-full h-full">
          {Array.isArray(BANNER_SLIDES) && BANNER_SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.image || "/logo.png"}
                alt={slide.title}
                fill
                priority={index === 0}
              />
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        {/* <button
          onClick={(e) => {
            e.stopPropagation();
            prevSlide();
          }}
          className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 hover:bg-white p-2 transition-all duration-200 shadow-lg"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-4 h-4 md:w-6 md:h-6 text-gray-800" />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            nextSlide();
          }}
          className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 hover:bg-white p-2 transition-all duration-200 shadow-lg"
          aria-label="Next slide"
        >
          <ChevronRight className="w-4 h-4 md:w-6 md:h-6 text-gray-800" />
        </button> */}

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {Array.isArray(BANNER_SLIDES) && BANNER_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                goToSlide(index);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-teal-500 w-8"
                  : "bg-white/50 hover:bg-white/75 w-2"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Slide Info */}
      {/* <div className="hidden md:block p-4 bg-background text-center">
        <h3 className="text-lg font-semibold text-gray-800">
          {BANNER_SLIDES[currentSlide].title}
        </h3>
        <p className="text-sm text-gray-600">
          {BANNER_SLIDES[currentSlide].description}
        </p>
      </div> */}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ReviewCard } from "../shared/review-card";
import useEmblaCarousel from "embla-carousel-react";
import AutoPlay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { Review } from "@/src/types/reviews";

interface CustomerReviewsProps {
  reviews?: Review[];
}

export function CustomerReviews({ reviews = [] }: CustomerReviewsProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      skipSnaps: false,
      loop: reviews.length > 3, // Only loop if we have more than 3 reviews
    },
    [AutoPlay({ delay: 5000, stopOnInteraction: true })]
  );

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setCanScrollLeft(emblaApi.canScrollPrev());
      setCanScrollRight(emblaApi.canScrollNext());
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const scroll = (direction: "left" | "right") => {
    if (direction === "left") {
      emblaApi?.scrollPrev();
    } else {
      emblaApi?.scrollNext();
    }
  };

  const scrollToSlide = (index: number) => {
    emblaApi?.scrollTo(index);
  };

  // Calculate average rating
  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, review) => sum + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  // If no reviews, show empty state
  if (reviews.length === 0) {
    return (
      <section className="py-8 sm:py-12 md:py-12">
        <div className="container mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Customer Reviews
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm">
              Be the first to review our products!
            </p>
          </div>
          <div className="text-center pb-6">
            <p className="text-gray-500">No reviews yet. Check back soon!</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 sm:py-16 md:py-12">
      <div className="">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Customer Reviews
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm">
            Based on {reviews.length} review{reviews.length !== 1 ? "s" : ""} ·{" "}
            {averageRating} ⭐ average rating
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Embla Carousel */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {Array.isArray(reviews) &&reviews.map((review) => (
                <ReviewCard
                  key={review.uuid}
                  review={review.reviews}
                  rating={review.rating}
                  customerName={`${review.first_name} ${review.last_name}`}
                  createdAt={review.created_at}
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

        {/* Dot Indicators */}
        {/* <div className="flex justify-center gap-2 mt-6"> */}
        {reviews.length > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {Array.isArray(reviews) && reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToSlide(index)}
                className={`transition-all rounded-full ${
                  index === selectedIndex
                    ? "bg-teal-500 w-4 h-4"
                    : "bg-gray-300 w-2 h-2 hover:bg-gray-400"
                }`}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
        )}
        {/* </div> */}
      </div>
    </section>
  );
}

"use client";

import { specialOffers } from "@/src/types/products";
import { CarouselContainer } from "../shared/carousel-container";
import { CarouselItem } from "../shared/carousel-item";

export function SpecialOffersCarousel({
  products,
}: {
  products: specialOffers[];
}) {
  return (
    <section className="relative w-full">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Special Offers</h2>

      {/* Optional navigation buttons */}
      {/* 
      <CarouselButton direction="left" onClick={scrollLeft} />
      <CarouselButton direction="right" onClick={scrollRight} />
      */}

      <CarouselContainer>
        {Array.isArray(products) && products.map((pkg) => (
          <CarouselItem key={pkg.uuid} {...(pkg as any)} />
        ))}
      </CarouselContainer>
    </section>
  );
}

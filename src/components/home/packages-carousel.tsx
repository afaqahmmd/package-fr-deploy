"use client";

import { PackageItem } from "@/src/types/packages";
import { CarouselContainer } from "../shared/carousel-container";
import { CarouselItem } from "../shared/carousel-item";

const PACKAGE_ITEMS = [
  { id: 1, image: "/Packages1.webp", href: "/fruits", bg: "bg-blue-50" },
  { id: 2, image: "/Packages2.webp", href: "/vegetables", bg: "bg-yellow-50" },
  {
    id: 3,
    image: "/Packages3.webp",
    href: "/vegetable-fruit",
    bg: "bg-blue-50",
  },
  { id: 4, image: "/Packages4.webp", href: "/customize", bg: "bg-green-50" },
];

export function PackagesCarousel({ products }: { products: PackageItem[] }) {
  return (
    <section className="relative w-full">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Packages</h2>

      {/* Optional navigation buttons */}
      {/* 
      <CarouselButton direction="left" onClick={scrollLeft} />
      <CarouselButton direction="right" onClick={scrollRight} />
      */}

      <CarouselContainer>
        {Array.isArray(products) && products.map((pkg) => (
          <CarouselItem key={pkg.uuid} {...pkg} />
        ))}
      </CarouselContainer>
    </section>
  );
}

"use client";

import { PackageItem } from "@/src/types/packages";
import { specialOffers } from "@/src/types/products";
import Image from "next/image";
import { useRouter } from "next/navigation";

export function CarouselItem(product: PackageItem) {
  const router = useRouter();

  return (
    <article
      onClick={() => router.push(product.uuid)}
      role="button"
      aria-label={`Open package ${product.uuid}`}
      className={`min-w-[230px] sm:min-w-60 md:min-w-[250px] lg:min-w-[270px] aspect-3/4 rounded-3xl overflow-hidden cursor-pointer snap-center transform transition-transform duration-200 hover:scale-[1.03] ${"bg-transparent"}`}
    >
      <div className="relative h-full w-full">
        <Image
          src={"/logo.png"}
          alt={`Package ${product.name}`}
          fill
          className="object-contain"
          priority
        />
      </div>
    </article>
  );
}

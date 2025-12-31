"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  mainImage: string;
  thumbnails: string[];
  productName: string;
}

export function ProductGallery({
  mainImage,
  thumbnails,
  productName,
}: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(mainImage);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative w-full aspect-square bg-gray-100 rounded-lg overflow-hidden">
        <Image
          src={selectedImage || "/logo.png"}
          alt={productName || "Product Image"}
          fill
          className="object-contain"
          priority
        />
      </div>

      {/* Thumbnail Gallery */}
      <div className="flex gap-3">
        {thumbnails.map((thumbnail, index) => (
          <button
            title="images-product"
            key={index}
            onClick={() => setSelectedImage(thumbnail)}
            className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
              selectedImage === thumbnail
                ? "border-teal-500"
                : "border-gray-200"
            }`}
          >
            <Image
              src={thumbnail || "/logo.png"}
              alt={`${productName} view ${index + 1}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import ProductListing from "@/src/components/products/product-listing";
import { CustomButton } from "../shared/gradient-button";
import { useCategoriesStore } from "@/src/store/useCategoriesStore";
import Image from "next/image";

export default function AddItemsPageClient({ packageId }: { packageId: string }) {
  const router = useRouter();
  const { categories, fetchCategories, loading } = useCategoriesStore();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Auto-select first category when categories are loaded and nothing is selected
  const activeCategoryId = useMemo(() => {
    if (selectedCategoryId) return selectedCategoryId;
    if (categories.length > 0) return categories[0].uuid;
    return null;
  }, [selectedCategoryId, categories]);

  const handleCategoryClick = (categoryUuid: string) => {
    setSelectedCategoryId(categoryUuid);
  };

  return (
    <div className="w-full bg-background min-h-screen">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h2 className="text-lg md:text-xl font-semibold">Add Items to Package</h2>
        <CustomButton className="w-32" onClick={() => router.push(`/packages/${packageId}/edit`)}>
          Done
        </CustomButton>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        {/* Categories Section */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[200px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
          </div>
        ) : (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Select Category</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
              {categories.map((category) => (
                <div
                  key={category.id}
                  onClick={() => handleCategoryClick(category.uuid)}
                  className={`flex flex-col items-center cursor-pointer transition-all hover:scale-105 ${
                    activeCategoryId === category.uuid ? 'ring-2 ring-teal-500 rounded-lg p-2' : ''
                  }`}
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#00C48A14] flex items-center justify-center mb-2 shadow-sm hover:shadow-md transition-shadow">
                    <Image
                      src={category.image_url || "/logo.png"}
                      alt={category.name}
                      className="w-[50px] h-[50px] sm:w-[65px] sm:h-[65px] object-contain"
                      width={70}
                      height={70}
                    />
                  </div>
                  <p className="text-center text-sm sm:text-[16px] font-medium text-[#01080E] line-clamp-2">
                    {category.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Product Listing */}
        <ProductListing mode="edit-package" packageId={packageId} key={activeCategoryId} categoryId={activeCategoryId} />
      </div>
    </div>
  );
}

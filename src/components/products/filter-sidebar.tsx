"use client";

import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";
import { CategorySidebar } from "./category-sidebar";
import { SizeFilter } from "./size-filter";
import { PriceRangeFilter } from "./price-range-filter";
import { RatingFilter } from "./rating-filter";
import { Separator } from "@/components/ui/separator";
import { ValueFilter } from "./value-filter";

interface Category {
  id: string;
  name: string;
  count?: number;
  subcategories?: Category[];
}

interface SizeOption {
  id: string;
  label: string;
  count: number;
}

interface Value {
  id: string;
  label: string;
  count: number;
}

interface FilterSidebarProps {
  categories: Category[];
  selectedCategories: string[];
  onCategoryChange: (categoryId: string) => void;
  sizes: SizeOption[];
  selectedSizes: string[];
  onSizeChange: (sizeId: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  minPrice: number;
  maxPrice: number;
  rating: number;
  onRatingChange: (rating: number) => void;
  onClearFilters: () => void;
  shelfLifeOptions?: Value[];
  offersOptions?: Value[];
  packageOptions?: Value[];
  availabilityOptions?: Value[];
  onShelfLifeChange: (value: string) => void;
  onOffersChange: (value: string) => void;
  onPackageChange: (value: string) => void;
  onAvailabilityChange: (value: string) => void;
  selectedShelfLife?: string[];
  selectedOffers?: string[];
  selectedPackages?: string[];
  selectedAvailability?: string[];
}

export function FilterSidebar({
  categories,
  selectedCategories,
  onCategoryChange,
  sizes,
  selectedSizes,
  onSizeChange,
  priceRange,
  onPriceRangeChange,
  minPrice,
  maxPrice,
  rating,
  onRatingChange,
  onClearFilters,
  shelfLifeOptions,
  offersOptions,
  packageOptions,
  availabilityOptions,
  onShelfLifeChange,
  onOffersChange,
  onPackageChange,
  onAvailabilityChange,
  selectedShelfLife,
  selectedOffers,
  selectedPackages,
  selectedAvailability,
}: FilterSidebarProps) {
  return (
    <div className="w-full bg-[#F4F8FB] rounded-xl border border-gray-200 p-3 sm:p-4 h-fit sticky top-4">
      <div className="space-y-4 sm:space-y-6">
        <CategorySidebar
          categories={categories}
          selectedCategories={selectedCategories}
          onCategoryChange={onCategoryChange}
        />
      </div>
      <Separator className="bg-gray-200 mb-2" />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-500">
          <SlidersHorizontal className="h-5 w-5" />
          <h2 className="font-semibold text-base sm:text-lg">Filter</h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          className="text-xs text-gray-500 hover:text-foreground"
        >
          Clear All
        </Button>
      </div>
      <div className="">
        <SizeFilter
          sizes={sizes}
          selectedSizes={selectedSizes}
          onSizeChange={onSizeChange}
          title="Weight"
        />

        <ValueFilter
          title="Shelf Life"
          options={shelfLifeOptions}
          selected={selectedShelfLife}
          onChange={(id) => onShelfLifeChange(id)}
        />

        <ValueFilter
          title="Offers"
          options={offersOptions}
          selected={selectedOffers}
          onChange={(id) => onOffersChange(id)}
        />

        <ValueFilter
          title="Package Type"
          options={packageOptions}
          selected={selectedPackages}
          onChange={(id) => onPackageChange(id)}
        />

        <ValueFilter
          title="Availability"
          options={availabilityOptions}
          selected={selectedAvailability}
          onChange={(id) => onAvailabilityChange(id)}
        />

        <PriceRangeFilter
          min={minPrice}
          max={maxPrice}
          value={priceRange}
          onChange={onPriceRangeChange}
        />

        <RatingFilter value={rating} onChange={onRatingChange} />
      </div>
    </div>
  );
}

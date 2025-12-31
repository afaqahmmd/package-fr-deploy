"use client";

import { useAuthStore } from "@/src/store/auth-store";
import { CategoryCarousel } from "./category-carousel";
import { BannerCarousel } from "./banner-carousel";
import { CategoriesList } from "./categories-list";
import { BestSellerProducts } from "./best-seller";
import { SpecialOffersCarousel } from "./special-offers-carousel";
import { PackagesCarousel } from "./packages-carousel";
import { PopularProducts } from "./popular-products";
import { OrganicProducts } from "./organic-products";
import { CustomerReviews } from "./customer-reviews";
import { Category } from "@/src/types/category";
import {
  BestSellerProduct,
  specialOffers,
  SpecialOffersApiResponse,
} from "@/src/types/products";
import { PackageItem } from "@/src/types/packages";
import { Review } from "@/src/types/reviews";

interface HomePageClientProps {
  categories: Category[];
  bestSellers: BestSellerProduct[];
  popular: BestSellerProduct[];
  organic: BestSellerProduct[];
  specialOffers: specialOffers[];
  packages: PackageItem[];
  reviews?: Review[];
}

export default function HomePageClient(props: HomePageClientProps) {
  const { user, isAuthenticated } = useAuthStore();

  const {
    categories,
    bestSellers,
    popular,
    organic,
    specialOffers,
    packages,
    // banners,
    reviews,
  } = props;

  console.log("HomePageClient props:", props);

  return (
    <>
      {/* Category Carousel */}
      <div className="w-full bg-[#F4F8FB]! backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="w-[85vw] mx-auto ">
          <CategoryCarousel categories={categories} />
        </div>
      </div>

      {/* Banners */}
      <div className="w-[85vw]  mx-auto mt-4">
        {/* <div className="container mx-auto "> */}
        <BannerCarousel />
        {/* </div> */}

        <CategoriesList categories={categories} />

        {/* Best Sellers */}
        <BestSellerProducts products={bestSellers} />
        <PopularProducts products={popular} />

        <div className="  py-6">
          {isAuthenticated && user ? (
            <SpecialOffersCarousel products={specialOffers} />
          ) : (
            <PackagesCarousel products={packages} />
          )}
        </div>

        <OrganicProducts products={organic} />
        <CustomerReviews reviews={reviews} />
      </div>
    </>
  );
}

import "server-only";
// import { fetchPackages } from "../api/packages";
import {
    fetchHomepageCategories,
} from "@/src/lib/api/home";
import { fetchBestSellerProducts, fetchOrganicProducts, fetchPopularProducts } from "../api/products";

import { fetchAllProductsReviews } from "../api/reviews";
export async function getHomepageData() {
    const [
        categories,
        bestSellers,
        popular,
        organic,
        reviews,
        // specialOffers,
        // packages,
        // banners,
    ] = await Promise.all([
        fetchHomepageCategories(60),
        fetchBestSellerProducts(),
        fetchPopularProducts(),
        fetchOrganicProducts(),
        fetchAllProductsReviews(), 
        // fetchSpecialOffers(),
        // fetchPackages(),
        // fetchBanners(),
    ]);

    return {
        categories: categories?.data || [],
        bestSellers: bestSellers?.results?.data || [],
        popular: popular?.results?.data || [],
        organic: organic?.results?.data || [],
        specialOffers: [],
        packages: [],
        reviews: reviews?.results?.data || [],
    };
}





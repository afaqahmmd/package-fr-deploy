import "server-only";
import {
    // fetchBestSellerProducts,
    // fetchPopularProducts,
    // fetchOrganicProducts,
    // fetchSpecialOffers,
    // fetchPackages,
    // fetchBanners,
    // fetchCustomerReviews,
    fetchHomepageCategories,
} from "@/src/lib/api/home";
import { fetchBestSellerProducts, fetchOrganicProducts, fetchPopularProducts } from "../api/products";
// import { fetchPackages } from "../api/packages";
// import { spec } from "node:test/reporters";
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
        fetchHomepageCategories(),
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
        // categories: categories?.data || [],
        // bestSellers: bestSellers?.results?.data || [],
        // popular: popular?.results?.data || [],
        // organic: organic?.results?.data || [],
        // specialOffers: specialOffers?.results?.data || [],
        // packages: packages || [],
        // banners: banners?.data || [],
        // reviews: reviews?.results?.data || [],
    };
}





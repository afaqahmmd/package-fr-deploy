import { CategoriesResponse, CategoryResponse } from "@/src/types/category";
import { fetchInstance } from "../api-client";

const categoriesEndpoint = "/categories/";

/**
 * Fetch all categories
 * @returns Promise with categories data
 */
export const fetchCategories = async (revalidate?: number): Promise<CategoriesResponse | null> => {
    try {
        const response = await fetchInstance<CategoriesResponse>(
            categoriesEndpoint,
            {
                method: "GET",
                headers: {
                    "accept": "application/json",
                },
                next: { revalidate: revalidate },
            },
        );

        if (response.status === 200 && response.data) {
            return response.data;
        }

        return null;
    } catch (error) {
        console.error("Error fetching categories:", error);
        throw error;
    }
};

/**
 * Fetch a single category by UUID
 * @param uuid - Category UUID
 * @returns Promise with category data
 * 
 * @example
 * const category = await fetchCategoryById("32692e32-3924-4cee-bc22-988c3dbd7d0b");
 * if (category) {
 *   console.log(category.data.name); // "Popular Products"
 * }
 */
export const fetchCategoryById = async (
    uuid: string
): Promise<CategoryResponse | null> => {
    try {
        const response = await fetchInstance<CategoryResponse>(
            `${categoriesEndpoint}/${uuid}`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        if (response.status === 200 && response.data) {
            return response.data;
        }

        return null;
    } catch (error) {
        console.error(`Error fetching category with UUID ${uuid}:`, error);
        throw error;
    }
};

/**
 * Fetch categories filtered for homepage display
 * @returns Promise with categories that have show_on_homepage = true
 */
export const fetchHomepageCategories = async (revalidate?: number): Promise<CategoriesResponse | null> => {
    try {
        const response = await fetchCategories(revalidate);

        if (response && response.data) {
            // Filter categories that should be shown on homepage
            const homepageCategories = response.data.filter(
                (category) => category.show_on_homepage && !category.is_deleted
            );

            return {
                status: response.status,
                data: homepageCategories,
            };
        }

        return null;
    } catch (error) {
        console.error("Error fetching homepage categories:", error);
        throw error;
    }
};


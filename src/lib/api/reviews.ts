import { ReviewsApiResponse } from "@/src/types/reviews";
import { fetchInstance } from "../api-client";

const reviewsEndpoint = "/reviews/order-reviews/";

// const buildQueryString = (params: Record<string, any>) => {
//     const query = new URLSearchParams();

//     Object.entries(params).forEach(([key, value]) => {
//         if (value !== undefined && value !== null && value !== "") {
//             query.append(key, String(value));
//         }
//     });

//     return query.toString();
// };

export const fetchAllProductsReviews = async (
): Promise<ReviewsApiResponse | null> => {
    try {

        const response = await fetchInstance<ReviewsApiResponse>(
            `${reviewsEndpoint}`,
            {
                method: "GET",
                headers: {
                    accept: "application/json",
                },
                next: { revalidate: 120 },
            }
        );

        if (response.status === 200 && response.data) {
            return response.data;
        }

        return null;
    } catch (error) {
        console.error("Error fetching best seller products:", error);
        throw error;
    }
};

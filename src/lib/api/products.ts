import {
  BestSellerApiResponse,
  BestSellerQueryParams,
  ProductDetailsApiResponse,
  SpecialOffersApiResponse,
  PublicListingApiResponse,
  PublicListingQueryParams,
} from "@/src/types/products";
import { fetchInstance } from "../api-client";

const productEndpoint = "/products/";

const buildQueryString = (params: Record<string, any>) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.append(key, String(value));
    }
  });

  return query.toString();
};

// Query parameters interface for general product fetching
export interface ProductQueryParams {
  availability?: "in_stock" | "out_of_stock";
  categories?: string; // comma-separated category UUIDs
  page?: number;
  price_max?: number;
  price_min?: number;
  sort?: "price" | "-price" | "name" | "-name" | "created" | "-created";
}

// Fetch products with flexible query parameters
export const fetchProducts = async (
  params: ProductQueryParams = {}
): Promise<BestSellerApiResponse | null> => {
  try {
    const queryString = buildQueryString(params);

    console.log("Fetching products with params:", queryString);

    const response = await fetchInstance<PublicListingApiResponse>(
      `${productEndpoint}public-listing/?${queryString}`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
        },
      }
    );

    if (response.status === 200 && response.data) {
      console.log("fetchProducts response :: ", response.data);
      return {
        count: response.data.count,
        next: response.data.next,
        previous: response.data.previous,
        results: {
          status: true,
          data: response.data.results,
        },
      };
    }

    return null;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

// Fetch products by category UUID
export const fetchProductsByCategory = async (
  categoryUuid: string,
  params: Omit<ProductQueryParams, "categories"> = {}
): Promise<BestSellerApiResponse | null> => {
  try {
    const queryParams = { ...params, categories: categoryUuid };
    const response = await fetchProducts(queryParams);
    return response;
    console.log("fetchProductsByCategory response :: ", response);
  } catch (error) {
    console.error("Error fetching products by category:", error);
    throw error;
  }
};

export const fetchBestSellerProducts = async (
  params: BestSellerQueryParams = {}
): Promise<BestSellerApiResponse | null> => {
  try {
    const queryString = buildQueryString(params);

    const response = await fetchInstance<PublicListingApiResponse>(
      `${productEndpoint}best-sellers/?${queryString}`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
        },
        next: { revalidate: 60 },
      }
    );

    if (response.status === 200 && response.data) {
      // Wrap the results in status/data structure for consistency
      return {
        count: response.data.count,
        next: response.data.next,
        previous: response.data.previous,
        results: {
          status: true,
          data: response.data.results,
        },
      };
    }

    return null;
  } catch (error) {
    console.error("Error fetching best seller products:", error);
    throw error;
  }
};

export const fetchOrganicProducts = async (
  params: BestSellerQueryParams = {}
): Promise<BestSellerApiResponse | null> => {
  try {
    const queryString = buildQueryString(params);

    const response = await fetchInstance<PublicListingApiResponse>(
      `${productEndpoint}organic-products/?${queryString}`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
        },
        next: { revalidate: 60 },
      }
    );

    if (response.status === 200 && response.data) {
      // Wrap the results in status/data structure for consistency
      return {
        count: response.data.count,
        next: response.data.next,
        previous: response.data.previous,
        results: {
          status: true,
          data: response.data.results,
        },
      };
    }

    return null;
  } catch (error) {
    console.error("Error fetching Organic products:", error);
    throw error;
  }
};

export const fetchPopularProducts = async (
  params: BestSellerQueryParams = {}
): Promise<BestSellerApiResponse | null> => {
  try {
    const queryString = buildQueryString(params);

    const response = await fetchInstance<PublicListingApiResponse>(
      `${productEndpoint}popular-products/?${queryString}`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
        },
        next: { revalidate: 60 },
      }
    );

    if (response.status === 200 && response.data) {
      // Wrap the results in status/data structure for consistency
      return {
        count: response.data.count,
        next: response.data.next,
        previous: response.data.previous,
        results: {
          status: true,
          data: response.data.results,
        },
      };
    }

    return null;
  } catch (error) {
    console.error("Error fetching Popular Products:", error);
    throw error;
  }
};

export const fetchSpecialOffers =
  async (): Promise<SpecialOffersApiResponse | null> => {
    try {
      const response = await fetchInstance<SpecialOffersApiResponse>(
        `${productEndpoint}special-offers/`,
        {
          method: "GET",
          headers: {
            accept: "application/json",
          },
        }
      );

      if (response.status === 200 && response.data) {
        return response.data;
      }

      return null;
    } catch (error) {
      console.error("Error fetching Popular Products:", error);
      throw error;
    }
  };

export const fetchProductByUUID = async (
  uuid: string
): Promise<ProductDetailsApiResponse | null> => {
  try {
    const response = await fetchInstance<ProductDetailsApiResponse>(
      `${productEndpoint}${uuid}/`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
        },
      }
    );

    if (response.status === 200 && response.data) {
      return response.data;
    }

    return null;
  } catch (error) {
    console.error("Error fetching product details:", error);
    throw error;
  }
};

// Fetch products from the new public-listing endpoint
export const fetchPublicListingProducts = async (
  params: PublicListingQueryParams = {}
): Promise<BestSellerApiResponse | null> => {
  try {
    const queryString = buildQueryString(params);

    console.log("Fetching public listing products with params:", queryString);

    const response = await fetchInstance<PublicListingApiResponse>(
      `${productEndpoint}public-listing/?${queryString}`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
        },
      }
    );

    if (response.status === 200 && response.data) {
      // Return the original response, just wrap results in status/data structure
      return {
        count: response.data.count,
        next: response.data.next,
        previous: response.data.previous,
        results: {
          status: true,
          data: response.data.results,
        },
      };
    }

    return null;
  } catch (error) {
    console.error("Error fetching public listing products:", error);
    throw error;
  }
};
